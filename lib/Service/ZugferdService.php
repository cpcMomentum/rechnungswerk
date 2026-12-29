<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service;

use Dompdf\Dompdf;
use Dompdf\Options;
use horstoeko\zugferd\codelists\ZugferdCountryCodes;
use horstoeko\zugferd\codelists\ZugferdCurrencyCodes;
use horstoeko\zugferd\codelists\ZugferdDocumentType;
use horstoeko\zugferd\codelists\ZugferdInvoiceType;
use horstoeko\zugferd\codelists\ZugferdPaymentMeans;
use horstoeko\zugferd\codelists\ZugferdVatCategoryCodes;
use horstoeko\zugferd\codelists\ZugferdVatTypeCodes;
use horstoeko\zugferd\ZugferdDocumentBuilder;
use horstoeko\zugferd\ZugferdDocumentPdfBuilder;
use horstoeko\zugferd\ZugferdDocumentPdfReader;
use horstoeko\zugferd\ZugferdProfiles;
use OCA\Rechnungswerk\Db\Invoice;
use OCA\Rechnungswerk\Db\InvoiceItem;
use OCA\Rechnungswerk\Db\Mandate;
use OCA\Rechnungswerk\Db\Settings;
use OCP\Files\File;
use OCP\Files\IRootFolder;
use OCP\ITempManager;
use Psr\Log\LoggerInterface;

/**
 * Builds EN16931-compliant ZUGFeRD documents from an invoice.
 *
 * The CII-XML mapping (buildXml) is pure and dependency-free so it can be unit
 * tested directly. generatePdf renders a branded HTML layout via dompdf and
 * embeds the XML to produce a PDF/A-3 (factur-x) e-invoice.
 *
 * Money is stored in integer cents and tax rates in basis points; horstoeko
 * expects decimal euro/percent values, so amounts are converted here exactly
 * once (cents/100, basis-points/100).
 */
class ZugferdService {
	/** Longer footer details may wrap instead of running off the page. */
	private const FOOTER_NOWRAP_MAX = 60;

	/** Sender parts up to this length fit on one line even in the widest letters. */
	private const SENDER_NOWRAP_MAX = 34;

	/** §19 UStG exemption reason placed on the VAT breakdown (category E). */
	private const SMALL_BUSINESS_REASON = 'Steuerbefreit gemäß § 19 UStG (Kleinunternehmer)';

	/** Default §19 UStG hint printed on the invoice; configurable per company (#141). */
	public const SMALL_BUSINESS_NOTE_DEFAULT = 'Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.';

	public function __construct(
		private readonly IRootFolder $rootFolder,
		private readonly GirocodeService $girocodeService,
		private readonly LoggerInterface $logger,
		private readonly ITempManager $tempManager,
		private readonly CompanyClock $clock,
	) {
	}

	/**
	 * Map an invoice to an EN16931 Cross-Industry-Invoice XML string.
	 *
	 * @param InvoiceItem[] $items
	 */
	public function buildXml(Invoice $invoice, array $items, Settings $settings, ?string $relatedNumber = null, ?\DateTimeInterface $relatedIssueDate = null): string {
		return $this->buildDocument($invoice, $items, $settings, $relatedNumber, $relatedIssueDate)->getContent();
	}

	/**
	 * Render the branded invoice PDF with the embedded CII-XML (PDF/A-3).
	 *
	 * @param InvoiceItem[] $items
	 */
	public function generatePdf(Invoice $invoice, array $items, Settings $settings, ?string $relatedNumber = null, ?\DateTimeInterface $relatedIssueDate = null): string {
		// Nextcloud's bootstrap installs a libxml external-entity loader that
		// returns null for every resolution (base.php), which makes the
		// simplexml_load_file() call inside horstoeko's PDF metadata builder —
		// loading the library's own bundled XMP schema — fail. Restore the
		// default loader for the duration of the (fully trusted: our own XML and
		// the library's shipped assets) PDF assembly, then re-apply the
		// hardening immediately afterwards.
		return $this->withDefaultEntityLoader(function () use ($invoice, $items, $settings, $relatedNumber, $relatedIssueDate): string {
			$document = $this->buildDocument($invoice, $items, $settings, $relatedNumber, $relatedIssueDate);
			$visiblePdf = $this->renderVisiblePdf($invoice, $items, $settings, $relatedNumber, $relatedIssueDate);

			$pdfBuilder = ZugferdDocumentPdfBuilder::fromPdfString($document, $visiblePdf);
			$pdfBuilder->setAdditionalCreatorTool('RechnungsWerk');
			// In Germany only the 'Alternative' relationship is permitted for the
			// embedded e-invoice XML.
			$pdfBuilder->setAttachmentRelationshipTypeToAlternative();
			$pdfBuilder->generateDocument();

			return $pdfBuilder->downloadString();
		});
	}

	/**
	 * Whether a stored PDF carries this invoice's number, issue date, total and buyer in its e-invoice XML.
	 */
	public function isDocumentOf(Invoice $invoice, string $pdf): bool {
		try {
			$reader = ZugferdDocumentPdfReader::readAndGuessFromContent($pdf);
			$reader->getDocumentInformation($number, $type, $date, $currency, $taxCurrency, $name, $language, $period);
			$reader->getDocumentSummation($grand, $due, $line, $charge, $allowance, $basis, $tax, $rounding, $prepaid);
			$reader->getDocumentBuyer($buyer, $buyerId, $buyerDescription);
		} catch (\Throwable) {
			return false;
		}
		$issueDate = $invoice->getIssueDate() ?? $invoice->getCommittedAt();
		return $invoice->getNumber() !== null
			&& $number === $invoice->getNumber()
			&& $date instanceof \DateTimeInterface
			&& $issueDate !== null
			&& $date->format('Y-m-d') === $issueDate->format('Y-m-d')
			&& (int)round(((float)$grand + (float)($rounding ?? 0.0)) * 100) === (int)$invoice->getTotalCents()
			&& (string)$buyer === (string)($invoice->getRecipientName() ?? '');
	}

	/**
	 * Render a DRAFT invoice as a plain preview PDF: the visible layout only,
	 * clearly watermarked as ENTWURF and WITHOUT the embedded EN16931 XML — a
	 * draft has no final number, so an e-invoice XML would be invalid and the
	 * file must not be mistakable for a real invoice.
	 *
	 * @param InvoiceItem[] $items
	 */
	public function generateDraftPreviewPdf(Invoice $invoice, array $items, Settings $settings): string {
		return $this->renderVisiblePdf($invoice, $items, $settings, preview: true);
	}

	/**
	 * Render a committed quote (#111) as a plain PDF: the visible layout only, no
	 * embedded EN16931 XML — a quote is not an e-invoice. The quote-specific
	 * wording (title "Angebot", "Gültig bis", Freibleibend note) comes from the
	 * document type inside renderHtml.
	 *
	 * @param InvoiceItem[] $items
	 */
	public function generateQuotePdf(Invoice $quote, array $items, Settings $settings): string {
		return $this->renderVisiblePdf($quote, $items, $settings);
	}

	/**
	 * Render a DRAFT quote (#111) as a watermarked preview PDF (visible layout
	 * only), the quote analogue of generateDraftPreviewPdf.
	 *
	 * @param InvoiceItem[] $items
	 */
	public function generateQuotePreviewPdf(Invoice $quote, array $items, Settings $settings): string {
		return $this->renderVisiblePdf($quote, $items, $settings, preview: true);
	}

	/**
	 * Run $fn with libxml's default external-entity loader, restoring
	 * Nextcloud's blocking loader afterwards (see base.php).
	 *
	 * @template T
	 * @param callable(): T $fn
	 * @return T
	 */
	private function withDefaultEntityLoader(callable $fn): mixed {
		libxml_set_external_entity_loader(null);
		try {
			return $fn();
		} finally {
			libxml_set_external_entity_loader(static fn () => null);
		}
	}

	// --- XML mapping -----------------------------------------------------

	/**
	 * Assemble the full EN16931 document from the invoice. Shared by buildXml
	 * (serialises to a string) and generatePdf (embeds the document).
	 *
	 * @param InvoiceItem[] $items
	 */
	private function buildDocument(Invoice $invoice, array $items, Settings $settings, ?string $relatedNumber = null, ?\DateTimeInterface $relatedIssueDate = null): ZugferdDocumentBuilder {
		// Der Steuerfall kommt aus der RECHNUNG, nicht aus den Einstellungen (#181).
		// Andernfalls bewertet jeder Zugriff den Beleg neu: nach einem Wechsel der
		// Besteuerungsform rendert eine festgeschriebene 19-%-Rechnung als
		// steuerfrei, waehrend sie weiter 19,00 EUR Steuer ausweist — ein XML,
		// das EN16931 verletzt.
		$smallBusiness = (int)$invoice->getSmallBusiness() === 1;
		$builder = ZugferdDocumentBuilder::createNew(ZugferdProfiles::PROFILE_EN16931);

		// Document type: 380 for invoices, 384 (EN16931 corrected invoice) for
		// storno documents. A storno reverses the original with NEGATIVE amounts,
		// expressed by a negative quantity per line (the net price stays positive,
		// BR-27). The mandatory BT-25 reference to the original invoice makes the
		// document identifiable as the correction of that specific invoice.
		$typeCode = $invoice->getInvoiceType() === Invoice::TYPE_INVOICE
			? ZugferdInvoiceType::INVOICE
			: ZugferdInvoiceType::CORRECTION;
		$issueDate = $invoice->getIssueDate() ?? $invoice->getCommittedAt() ?? $this->clock->today($invoice->getCompanyId());

		$builder->setDocumentInformation(
			$invoice->getNumber() ?? '',
			$typeCode,
			$issueDate,
			ZugferdCurrencyCodes::EURO,
		);

		// BG-3 / BT-25 (+ BT-26 issue date): reference to the preceding invoice
		// this storno corrects. Mandatory for a corrected invoice (384).
		if ($relatedNumber !== null && $relatedNumber !== '') {
			$builder->setDocumentInvoiceReferencedDocument($relatedNumber, null, $relatedIssueDate);
		}
		if ($invoice->isFinalInvoice()) {
			$advances = array_values($this->deductedAdvances($items));
			// The KoSIT schema allows a single reference; several advances are named in their lines.
			if (count($advances) === 1) {
				$builder->setDocumentInvoiceReferencedDocument($advances[0]['number'], null, $advances[0]['date']);
			}
		}

		// §19 small business and the special tax cases (reverse charge /
		// intra-community / export) are all VAT-exempt: one tax category, 0 %.
		$taxExempt = $invoice->isTaxExempt();
		[$exemptCategory, $exemptReason] = $taxExempt
			? $this->exemptCategoryAndReason($invoice, $smallBusiness)
			: [null, null];

		$this->applySeller($builder, $settings, $invoice);
		$this->applyBuyer($builder, $invoice);
		$this->applyReferences($builder, $invoice);
		$this->applyNotes($builder, $invoice, $settings);
		$this->applyPayment($builder, $invoice, $settings);
		$this->applyPositions($builder, $items, $exemptCategory);
		$this->applyTaxBreakdown($builder, $invoice, $exemptCategory, $exemptReason);
		$this->applySummation($builder, $invoice);

		return $builder;
	}

	/**
	 * Document-level references and dates: performance date (BT-72), billing
	 * period (BG-14), buyer order ref (BT-13) and seller/our reference (BT-14).
	 */
	private function applyReferences(ZugferdDocumentBuilder $builder, Invoice $invoice): void {
		$start = $invoice->getPerformancePeriodStart();
		$end = $invoice->getPerformancePeriodEnd();
		if ($start !== null && $end !== null) {
			$builder->setDocumentBillingPeriod($start, $end, null);
		} elseif ($invoice->getPerformanceDate() !== null
			&& (!$invoice->isAdvance() || $invoice->getSpecialTaxCase() === Invoice::SPECIAL_TAX_INTRA_COMMUNITY)) {
			// BT-72: actual delivery / performance date. An advance has none yet, only BR-IC-11 insists on it.
			$builder->setDocumentSupplyChainEvent($invoice->getPerformanceDate());
		}
		if (($invoice->getOrderNumber() ?? '') !== '') {
			// BT-13: purchase order reference (from the buyer).
			$builder->setDocumentBuyerOrderReferencedDocument($invoice->getOrderNumber());
		}
		if (($invoice->getReferenceNumber() ?? '') !== '') {
			// BT-14: sales order reference (our own reference).
			$builder->setDocumentSellerOrderReferencedDocument($invoice->getReferenceNumber());
		}
		if (($invoice->getContractNumber() ?? '') !== '') {
			// BT-12: contract reference.
			$builder->setDocumentContractReferencedDocument($invoice->getContractNumber());
		}
		if (($invoice->getProjectReference() ?? '') !== '') {
			// BT-18: invoiced object identifier, expressed as an additional
			// referenced document with type code 130. The optional scheme
			// identifier (BT-18-1) is deliberately not set.
			$builder->addDocumentAdditionalReferencedDocument(
				$invoice->getProjectReference(),
				ZugferdDocumentType::INVOICING_DATA_SHEET,
			);
		}
	}

	/**
	 * BT-22 document notes: the explicit per-invoice notes plus the free text
	 * that previously only lived in the PDF (greeting/intro and closing text),
	 * so no human-readable text is lost in the machine-readable XML (#41).
	 */
	private function applyNotes(ZugferdDocumentBuilder $builder, Invoice $invoice, Settings $settings): void {
		if ($invoice->isAdvance()) {
			$builder->addDocumentNote($this->advanceNote($invoice));
		}
		foreach ($invoice->getNotesArray() as $note) {
			$builder->addDocumentNote($note);
		}
		// Beschriftete Steuergruppen gehen als Belegtext (BT-22) in das XML.
		// Befreite Belege zeigen keine Ratesatz-Notiz, sonst widerspräche sie
		// dem Steuerfall auf dem Beleg.
		if ($invoice->getSmallBusiness() !== 1 && !$invoice->isTaxExemptCase()) {
			foreach ($invoice->getTaxBreakdownArray() as $group) {
				if (isset($group['label']) && is_string($group['label']) && $group['label'] !== '') {
					$builder->addDocumentNote($group['label'] . ': ' . $this->formatRatePercent((int)$group['rateBp']) . ' %');
				}
			}
		}
		if (($invoice->getGreeting() ?? '') !== '') {
			$builder->addDocumentNote($invoice->getGreeting());
		}
		$closing = $this->effectiveClosingText($invoice, $settings);
		if ($closing !== '') {
			$builder->addDocumentNote($closing);
		}
	}

	/** An advance must be recognisable as such and name the expected time of the service (UStAE 14.8 Abs. 4). */
	private function advanceNote(Invoice $invoice): string {
		$start = $invoice->getPerformancePeriodStart();
		$end = $invoice->getPerformancePeriodEnd();
		$when = match (true) {
			$start !== null && $end !== null => 'Voraussichtlicher Leistungszeitraum: ' . $start->format('d.m.Y') . ' bis ' . $end->format('d.m.Y') . '.',
			$invoice->getPerformanceDate() !== null => 'Voraussichtliches Leistungsdatum: ' . $invoice->getPerformanceDate()->format('d.m.Y') . '.',
			default => 'Der Zeitpunkt der Leistung steht noch nicht fest.',
		};
		return 'Abschlagsrechnung für eine noch nicht abgeschlossene Leistung. ' . $when;
	}

	/**
	 * @param InvoiceItem[] $items
	 * @return array<int, array{number: string, date: ?\DateTimeInterface, label: string, netCents: int}> by advance id
	 */
	private function deductedAdvances(array $items): array {
		$advances = [];
		foreach ($items as $item) {
			$id = $item->getAdvanceInvoiceId();
			if ($id === null) {
				continue;
			}
			$advances[$id] ??= [
				'number' => (string)$item->getAdvanceNumber(),
				'date' => $item->getAdvanceDate(),
				'label' => (string)$item->getName(),
				'netCents' => 0,
			];
			$advances[$id]['netCents'] += (int)$item->getLineTotalCents();
		}
		return $advances;
	}

	/** Percent string for a rate in basis points: 780 -> "7,8", 1900 -> "19". */
	private function formatRatePercent(int $rateBp): string {
		return rtrim(rtrim(number_format($rateBp / 100, 1, ',', '.'), '0'), ',');
	}

	/**
	 * Closing text shown at the bottom of the invoice: per-invoice extraText,
	 * falling back to the configured default. Shared by the XML notes (BT-22)
	 * and the PDF rendering so both sides can never diverge.
	 */
	private function effectiveClosingText(Invoice $invoice, Settings $settings): string {
		return ($invoice->getExtraText() ?? '') !== ''
			? (string)$invoice->getExtraText()
			: ($settings->getClosingDefault() ?? '');
	}

	private function applySeller(ZugferdDocumentBuilder $builder, Settings $settings, Invoice $invoice): void {
		// Zweite Sicherung hinter der Pruefung beim Festschreiben (#313): ohne
		// Verkaeufernamen laeuft die Bibliothek beim Bau der XMP-Metadaten in
		// einen TypeError ("Argument #2 ($default) must be of type string, null
		// given"), der nichts darueber sagt, was fehlt. Bewusst KEIN Platzhalter
		// als Ersatz: ein Beleg mit erfundenem Absender waere schlimmer als
		// keiner. Trifft in der Praxis nur Wege ohne die Pruefung davor, etwa
		// den Nachzieh-Auftrag fuer Altbestand.
		$seller = $settings->getCompanyName() ?? '';
		if ($seller === '') {
			throw new \RuntimeException('Cannot build an EN16931 document without a seller name (company name is empty, see #313)');
		}
		// BT-33: Pflichtangaben nach § 35a GmbHG / § 80 AktG, die keine eigene Kennung haben.
		$legal = array_filter([
			trim((string)$settings->getManagement()),
			($settings->getRegisteredOffice() ?? '') !== '' ? 'Sitz: ' . trim((string)$settings->getRegisteredOffice()) : '',
			trim((string)$settings->getRegisterCourt()),
		], static fn (string $p): bool => $p !== '');
		$builder->setDocumentSeller($seller, null, $legal !== [] ? implode('; ', $legal) : null);
		// BT-29 nur mit Wert: eine leere Nummer ergaebe ein leeres <ram:ID>.
		$supplierNumber = trim((string)$invoice->getSupplierNumber());
		if ($supplierNumber !== '') {
			$builder->addDocumentSellerId($supplierNumber);
		}
		if (($settings->getVatId() ?? '') !== '') {
			$builder->addDocumentSellerVATRegistrationNumber($settings->getVatId());
		}
		if (($settings->getTaxNumber() ?? '') !== '') {
			$builder->addDocumentSellerTaxNumber($settings->getTaxNumber());
		}
		if (($settings->getRegisterNumber() ?? '') !== '') {
			$builder->setDocumentSellerLegalOrganisation($settings->getRegisterNumber(), null, null);
		}
		$addr = $this->parseGermanAddress($settings->getCompanyAddress());
		$builder->setDocumentSellerAddress(
			$addr['street'],
			null,
			null,
			$addr['postCode'],
			$addr['city'],
			ZugferdCountryCodes::GERMANY,
		);
		// BG-6: seller contact (name BT-41, phone BT-42, email BT-43).
		// Cascade: per-invoice override → issuing user's NC account → company.
		[$person, $phone, $email] = $this->effectiveSellerContact($invoice, $settings);
		if ($person !== null || $phone !== null || $email !== null) {
			$builder->setDocumentSellerContact($person, null, $phone, null, $email);
		}
	}

	/**
	 * Effective seller contact for an invoice: per-invoice override wins, else
	 * the central company contact. (The per-user NC-account default is baked in
	 * at editor time, so it arrives as the invoice override.)
	 *
	 * @return array{0: ?string, 1: ?string, 2: ?string} [person, phone, email]
	 */
	private function effectiveSellerContact(Invoice $invoice, Settings $settings): array {
		$pick = static fn (?string $override, ?string $fallback): ?string
			=> ($override ?? '') !== '' ? $override : (($fallback ?? '') !== '' ? $fallback : null);
		return [
			$pick($invoice->getSellerContactPerson(), $settings->getContactPerson()),
			$pick($invoice->getSellerContactPhone(), $settings->getContactPhone()),
			$pick($invoice->getSellerContactEmail(), $settings->getContactEmail()),
		];
	}

	private function applyBuyer(ZugferdDocumentBuilder $builder, Invoice $invoice): void {
		$builder->setDocumentBuyer($invoice->getRecipientName() ?? '');
		$customerNumber = trim((string)$invoice->getRecipientCustomerNumber());
		if ($customerNumber !== '') {
			$builder->addDocumentBuyerId($customerNumber);
		}
		if (($invoice->getRecipientVatId() ?? '') !== '') {
			$builder->addDocumentBuyerVATRegistrationNumber($invoice->getRecipientVatId());
		}
		// EN16931 kennt drei freie Adresszeilen (BT-50/51/163). Damit die
		// Reihenfolge stimmt (Firmenname, Zusatz, Strasse) steht der Zusatz in
		// Zeile 1 und die Strasse rutscht auf Zeile 2. Ohne Zusatz bleibt alles
		// wie bisher, damit die Belege unveraendert aussehen (#304).
		$zusatz = trim((string)$invoice->getRecipientAddressAddition());
		$strasse = (string)($invoice->getRecipientAddress() ?? '');
		$address = [
			$zusatz !== '' ? $zusatz : $strasse,
			$zusatz !== '' ? $strasse : null,
			null,
			$invoice->getRecipientPostalCode() ?? '',
			$invoice->getRecipientCity() ?? '',
			$invoice->getRecipientCountry() ?: ZugferdCountryCodes::GERMANY,
		];
		$builder->setDocumentBuyerAddress(...$address);
		// BR-IC-12 requires a deliver-to country; the app has no separate delivery address, so it is the buyer's.
		if ($invoice->getSpecialTaxCase() === Invoice::SPECIAL_TAX_INTRA_COMMUNITY) {
			$builder->setDocumentShipTo($invoice->getRecipientName() ?? '');
			$builder->setDocumentShipToAddress(...$address);
		}
		// BT-10: Leitweg-ID / buyer reference (B2G).
		if (($invoice->getBuyerReference() ?? '') !== '') {
			$builder->setDocumentBuyerReference($invoice->getBuyerReference());
		}
		// BG-9: buyer contact (name BT-56, phone BT-57, email BT-58).
		$person = $invoice->getRecipientContactPerson();
		$phone = $invoice->getRecipientPhone();
		$email = $invoice->getRecipientEmail();
		if (($person ?? '') !== '' || ($phone ?? '') !== '' || ($email ?? '') !== '') {
			$builder->setDocumentBuyerContact(
				($person ?? '') !== '' ? $person : null,
				null,
				($phone ?? '') !== '' ? $phone : null,
				null,
				($email ?? '') !== '' ? $email : null,
			);
		}
	}

	private function applyPayment(ZugferdDocumentBuilder $builder, Invoice $invoice, Settings $settings): void {
		$method = $invoice->effectivePaymentMethod();
		$description = $this->paymentTermDescription($invoice);
		$mandateReference = null;
		if ($method === Invoice::PAYMENT_METHOD_DIRECT_DEBIT) {
			// BT-81 59 with BT-91 (shortened IBAN, allowed in ZUGFeRD) and BT-90; no seller account (BG-17).
			if (($invoice->getSepaDebtorIban() ?? '') !== '') {
				$creditorId = (string)$invoice->getSepaCreditorId();
				$builder->addDocumentPaymentMeanToDirectDebit((string)$invoice->getSepaDebtorIban(), $creditorId !== '' ? $creditorId : null);
			}
			$mandateReference = ($invoice->getSepaMandateRef() ?? '') !== '' ? $invoice->getSepaMandateRef() : null;
			$description = $invoice->getDueDate() !== null
				? 'Einzug per SEPA-Lastschrift am ' . $invoice->getDueDate()->format('d.m.Y')
				: 'Einzug per SEPA-Lastschrift';
		} elseif ($method === Invoice::PAYMENT_METHOD_CASH) {
			$builder->addDocumentPaymentMean(ZugferdPaymentMeans::UNTDID_4461_10, 'Barzahlung');
		} elseif (($settings->getIban() ?? '') !== '') {
			$builder->addDocumentPaymentMeanToCreditTransfer(
				$settings->getIban(),
				$settings->effectiveAccountHolder(),
				null,
				($settings->getBic() ?? '') !== '' ? $settings->getBic() : null,
			);
		}
		$dueDate = $invoice->getDueDate();
		if ($dueDate !== null || $description !== null || $mandateReference !== null) {
			$builder->addDocumentPaymentTerm($description, $dueDate, $mandateReference);
		}
	}

	/**
	 * @param InvoiceItem[] $items
	 * @param ?string $exemptCategory non-null = VAT-exempt case; this category at 0 % is used for every line
	 */
	private function applyPositions(ZugferdDocumentBuilder $builder, array $items, ?string $exemptCategory): void {
		$line = 0;
		foreach ($items as $item) {
			$line++;
			$builder->addNewPosition((string)$line);
			$builder->setDocumentPositionProductDetails(
				$item->getName() ?? '',
				$item->getDescription() !== null && $item->getDescription() !== '' ? $item->getDescription() : null,
			);
			// A free-text unit label (#153) has no valid UN/ECE code, so the XML
			// falls back to the generic C62 ("one/piece"); the label is only shown
			// on the visible PDF. A standard unit uses its own code.
			$unitCode = ($item->getUnitLabel() ?? '') !== ''
				? InvoiceItem::UNIT_PIECE
				: ($item->getUnitCode() ?? InvoiceItem::UNIT_PIECE);
			$this->applyNetPrice($builder, (int)$item->getUnitPriceE4(), $unitCode);
			$builder->setDocumentPositionQuantity(
				$this->quantityToFloat($item->getQuantity()),
				$unitCode,
			);
			if ($exemptCategory !== null) {
				$builder->addDocumentPositionTax($exemptCategory, ZugferdVatTypeCodes::VALUE_ADDED_TAX, 0.0);
			} else {
				[$category, $rate] = $this->vatCategory((int)$item->getTaxRateBp());
				$builder->addDocumentPositionTax($category, ZugferdVatTypeCodes::VALUE_ADDED_TAX, $rate);
			}
			$builder->setDocumentPositionLineSummation($this->toEuro($item->getLineTotalCents()));
		}
	}

	private function applyTaxBreakdown(ZugferdDocumentBuilder $builder, Invoice $invoice, ?string $exemptCategory, ?string $exemptReason): void {
		if ($exemptCategory !== null) {
			// VAT-exempt: a single tax group over the whole net amount at 0 %,
			// with the EN16931 exemption reason text.
			$builder->addDocumentTax(
				$exemptCategory,
				ZugferdVatTypeCodes::VALUE_ADDED_TAX,
				$this->toEuro((int)$invoice->getSubtotalCents()),
				0.0,
				0.0,
				$exemptReason,
			);
			return;
		}
		foreach ($invoice->getTaxBreakdownArray() as $group) {
			[$category, $rate] = $this->vatCategory((int)$group['rateBp']);
			$builder->addDocumentTax(
				$category,
				ZugferdVatTypeCodes::VALUE_ADDED_TAX,
				$this->toEuro((int)$group['netCents']),
				$this->toEuro((int)$group['taxCents']),
				$rate,
				null,
			);
		}
	}

	private function applySummation(ZugferdDocumentBuilder $builder, Invoice $invoice): void {
		$net = (int)$invoice->getSubtotalCents();
		$adjustment = (int)$invoice->getRoundingAdjustmentCents();
		$taxTotal = 0;
		foreach ($invoice->getTaxBreakdownArray() as $group) {
			$taxTotal += (int)$group['taxCents'];
		}
		$builder->setDocumentSummation(
			$this->toEuro($net + $taxTotal),                        // grandTotal BT-112 (BR-CO-15)
			$this->toEuro($net + $taxTotal + $adjustment),          // duePayable BT-115 (BR-CO-16)
			$this->toEuro($net),                                    // lineTotal
			0.0,                                                    // charges
			0.0,                                                    // allowances
			$this->toEuro($net),                                    // taxBasisTotal
			$this->toEuro($taxTotal),                               // taxTotal
			$adjustment !== 0 ? $this->toEuro($adjustment) : null,  // rounding BT-114
		);
	}

	/**
	 * Pick the EN16931 VAT category code and percentage for a normally-taxed
	 * group. VAT-exempt cases are handled separately via exemptCategoryAndReason.
	 *
	 * @return array{0: string, 1: float} [categoryCode, ratePercent]
	 */
	private function vatCategory(int $rateBp): array {
		if ($rateBp === 0) {
			return [ZugferdVatCategoryCodes::ZERO_RATE_GOOD, 0.0];
		}
		return [ZugferdVatCategoryCodes::STAN_RATE, $rateBp / 100.0];
	}

	/**
	 * EN16931 VAT category code + exemption reason for a VAT-exempt invoice:
	 * §19 small business, reverse charge, intra-community supply, export or
	 * domestic exemption (§ 4 UStG).
	 *
	 * @return array{0: string, 1: ?string} [categoryCode, exemptionReason]
	 */
	private function exemptCategoryAndReason(Invoice $invoice, bool $smallBusiness): array {
		if ($smallBusiness) {
			return [ZugferdVatCategoryCodes::EXEM_FROM_TAX, self::SMALL_BUSINESS_REASON];
		}
		return match ($invoice->getSpecialTaxCase()) {
			Invoice::SPECIAL_TAX_REVERSE_CHARGE => [ZugferdVatCategoryCodes::VAT_REVE_CHAR, 'Steuerschuldnerschaft des Leistungsempfängers (Reverse Charge)'],
			Invoice::SPECIAL_TAX_INTRA_COMMUNITY => [ZugferdVatCategoryCodes::VAT_EXEM_FOR_EEA_INTR_SUPP_OF_GOOD_AND_SERV, 'Steuerfreie innergemeinschaftliche Lieferung'],
			Invoice::SPECIAL_TAX_EXPORT => [ZugferdVatCategoryCodes::FREE_EXPO_ITEM_TAX_NOT_CHAR, 'Steuerfreie Ausfuhrlieferung'],
			Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC => [ZugferdVatCategoryCodes::EXEM_FROM_TAX, $invoice->getTaxExemptionReason()],
			default => [ZugferdVatCategoryCodes::EXEM_FROM_TAX, null],
		};
	}

	/** Short label for the special tax case used in the totals tax row, or null. */
	private function specialTaxCaseShort(Invoice $invoice): ?string {
		return match ($invoice->getSpecialTaxCase()) {
			Invoice::SPECIAL_TAX_REVERSE_CHARGE => 'Reverse Charge (0 %)',
			Invoice::SPECIAL_TAX_INTRA_COMMUNITY => 'Innergem. Lieferung (steuerfrei)',
			Invoice::SPECIAL_TAX_EXPORT => 'Ausfuhr (steuerfrei)',
			Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC => 'Steuerfrei',
			default => null,
		};
	}

	/** Human-readable label for the special tax case (PDF), or null if none/regular. */
	private function specialTaxCaseLabel(Invoice $invoice): ?string {
		return match ($invoice->getSpecialTaxCase()) {
			Invoice::SPECIAL_TAX_REVERSE_CHARGE => 'Steuerschuldnerschaft des Leistungsempfängers (Reverse Charge).',
			Invoice::SPECIAL_TAX_INTRA_COMMUNITY => 'Steuerfreie innergemeinschaftliche Lieferung.',
			Invoice::SPECIAL_TAX_EXPORT => 'Steuerfreie Ausfuhrlieferung.',
			Invoice::SPECIAL_TAX_EXEMPT_DOMESTIC => $this->exemptDomesticLabel($invoice),
			default => null,
		};
	}

	private function exemptDomesticLabel(Invoice $invoice): string {
		$reason = trim((string)$invoice->getTaxExemptionReason());
		if ($reason === '') {
			return 'Steuerfrei im Inland.';
		}
		return rtrim($reason, '.') . '.';
	}

	/** @param callable(string): string $e pre-notification, which the EPC SDD rulebook allows on the invoice */
	private function directDebitNotice(Invoice $invoice, string $amount, callable $e): string {
		$scheme = match ($invoice->getSepaScheme()) {
			Mandate::SCHEME_CORE => 'SEPA-Basislastschrift',
			Mandate::SCHEME_B2B => 'SEPA-Firmenlastschrift',
			default => 'SEPA-Lastschrift',
		};
		if ($invoice->getDueDate() !== null) {
			$when = ' am <b>' . $invoice->getDueDate()->format('d.m.Y') . '</b>';
		} elseif ($invoice->getPaymentTermDays() !== null) {
			$when = ' ' . (int)$invoice->getPaymentTermDays() . ' Tage nach dem Rechnungsdatum';
		} else {
			$when = '';
		}
		$account = ($invoice->getSepaDebtorIban() ?? '') !== ''
			// Non-breaking spaces keep the shortened IBAN on one line.
			? ' von Ihrem Konto ' . $e(str_replace(' ', "\u{00A0}", Iban::mask((string)$invoice->getSepaDebtorIban())))
			: '';
		$sentence = 'Der Betrag von ' . $amount . ' wird' . $when . ' per ' . $scheme . $account . ' eingezogen.';
		$details = [];
		if (($invoice->getSepaMandateRef() ?? '') !== '') {
			$details[] = 'Mandatsreferenz: ' . $e((string)$invoice->getSepaMandateRef());
		}
		if (($invoice->getSepaCreditorId() ?? '') !== '') {
			$details[] = 'Gläubiger-ID: ' . $e((string)$invoice->getSepaCreditorId());
		}
		return $details === [] ? $sentence : $sentence . '<br>' . implode(' · ', $details);
	}

	private function paymentTermDescription(Invoice $invoice): ?string {
		$parts = [];
		if ($invoice->getDueDate() !== null) {
			$parts[] = 'Zahlbar bis ' . $invoice->getDueDate()->format('d.m.Y');
		} elseif ($invoice->getPaymentTermDays() !== null) {
			$parts[] = 'Zahlbar innerhalb von ' . (int)$invoice->getPaymentTermDays() . ' Tagen';
		}
		if (($invoice->getDiscountTerms() ?? '') !== '') {
			$parts[] = (string)$invoice->getDiscountTerms();
		}
		return $parts === [] ? null : implode('. ', $parts);
	}

	/**
	 * Parse a free-text German address into street / postcode / city.
	 * The seller address is a single text field; a German address typically
	 * ends with a "PLZ City" line. Best effort — full validation is deferred.
	 *
	 * @return array{street: string, postCode: string, city: string}
	 */
	private function parseGermanAddress(?string $address): array {
		$result = ['street' => '', 'postCode' => '', 'city' => ''];
		if ($address === null || trim($address) === '') {
			return $result;
		}
		$lines = preg_split('/\r\n|\r|\n/', trim($address)) ?: [];
		$lines = array_values(array_filter(array_map('trim', $lines), static fn ($l) => $l !== ''));
		$streetLines = [];
		foreach ($lines as $lineText) {
			if ($result['postCode'] === '' && preg_match('/^(\d{4,5})\s+(.+)$/', $lineText, $m)) {
				$result['postCode'] = $m[1];
				$result['city'] = $m[2];
				continue;
			}
			$streetLines[] = $lineText;
		}
		$result['street'] = implode(', ', $streetLines);
		if ($result['street'] === '' && $result['city'] === '') {
			$result['street'] = trim($address);
		}
		return $result;
	}

	private function quantityToFloat(?string $quantity): float {
		if ($quantity === null) {
			return 0.0;
		}
		$normalized = str_replace(',', '.', trim($quantity));
		return is_numeric($normalized) ? (float)$normalized : 0.0;
	}

	private function toEuro(int $cents): float {
		return round($cents / 100, 2);
	}

	/**
	 * Write the item net price (BT-146) preserving the four-decimal precision of
	 * the stored e4 value (#147). horstoeko serialises amounts with two decimals,
	 * so a finer price (e4 not a whole cent) is expressed via a price base
	 * quantity of 100 (BT-149/150): e4/100 is an exact two-decimal amount and the
	 * per-unit price = (e4/100) / 100 keeps all four decimals. Whole-cent prices
	 * use the ordinary per-unit form.
	 */
	private function applyNetPrice(ZugferdDocumentBuilder $builder, int $e4, string $unitCode): void {
		if ($e4 % 100 === 0) {
			$builder->setDocumentPositionNetPrice(round($e4 / 10000, 2));
		} else {
			$builder->setDocumentPositionNetPrice(round($e4 / 100, 2), 100.0, $unitCode);
		}
	}

	// --- PDF rendering ---------------------------------------------------

	/**
	 * @param InvoiceItem[] $items
	 */
	private function renderVisiblePdf(Invoice $invoice, array $items, Settings $settings, ?string $relatedNumber = null, ?\DateTimeInterface $relatedIssueDate = null, bool $preview = false): string {
		return $this->renderHtmlToPdf($this->renderHtml($invoice, $items, $settings, $relatedNumber, $relatedIssueDate, $preview));
	}

	/**
	 * Fertiges HTML ueber dompdf zu einer PDF machen. Eigene Methode, damit der
	 * Umsatzbericht dieselbe Einstellung (Schrift, Font-Cache ausserhalb von
	 * vendor/, keine Fremdzugriffe) nutzt wie die Belege.
	 */
	public function renderHtmlToPdf(string $html): string {
		$options = new Options();
		$options->set('defaultFont', 'DejaVu Sans');
		$options->set('isRemoteEnabled', false);
		if (($fontCache = $this->fontCacheDir()) !== null) {
			$options->set('fontCache', $fontCache);
		}
		$dompdf = new Dompdf($options);
		$dompdf->loadHtml($html, 'UTF-8');
		$dompdf->setPaper('A4');
		$dompdf->render();
		return (string)$dompdf->output();
	}

	/**
	 * Verzeichnis fuer dompdfs Font-Cache.
	 *
	 * Ohne Vorgabe legt dompdf ihn neben die Schriften im eigenen Paket, also
	 * INNERHALB von vendor/ (Options::__construct: setFontCache(getFontDir())).
	 * Damit entstehen beim ersten erzeugten PDF unsignierte Dateien in der
	 * Auslieferung, und die Integritaetspruefung meldet sie fortan als
	 * EXTRA_FILE — bei einer Rechnungs-App die unangenehmste Meldung ueberhaupt
	 * (#241). Die App darf nicht in ihr eigenes Auslieferungsverzeichnis
	 * schreiben.
	 *
	 * Laesst sich kein beschreibbares Verzeichnis herstellen, bleibt es bei
	 * dompdfs Vorgabe: ein fehlender Cache darf die Rechnungserzeugung nicht
	 * verhindern, er kostet nur das erneute Parsen der Schriftmetriken.
	 */
	private function fontCacheDir(): ?string {
		$base = rtrim((string)$this->tempManager->getTempBaseDir(), '/');
		if ($base !== '') {
			$shared = $base . '/rechnungswerk-fonts';
			if (!is_dir($shared)) {
				@mkdir($shared, 0770, true);
			}
			if (is_dir($shared) && is_writable($shared)) {
				return $shared;
			}
		}

		// Der gemeinsame Ordner kann einem anderen Nutzer gehoeren: wer ihn
		// zuerst anlegt, besitzt ihn, und mit umask 022 bleibt Modus 750. Ein
		// CLI-Lauf als root sperrt damit den Webserver als www-data aus. Beim
		// Nachstellen von #241 ist genau das passiert, keine zehn Minuten nach
		// dem ersten Entwurf dieser Methode.
		//
		// Dann lieber ein frisches Verzeichnis je Aufruf als zurueck in die
		// Auslieferung: der Cache wird nicht wiederverwendet, was einmaliges
		// Parsen der Schriftmetriken kostet, aber vendor/ bleibt unberuehrt.
		$perCall = $this->tempManager->getTemporaryFolder();
		if (is_string($perCall) && $perCall !== '' && is_writable($perCall)) {
			return rtrim($perCall, '/');
		}

		// Letzter Ausweg: dompdfs Vorgabe. Sie schreibt in vendor/ und loest die
		// Integritaetswarnung aus, aber eine Rechnung nicht erzeugen zu koennen
		// waere schlimmer.
		$this->logger->warning('Rechnungswerk: kein beschreibbares Font-Cache-Verzeichnis, dompdf-Vorgabe bleibt');
		return null;
	}

	/**
	 * @param InvoiceItem[] $items
	 */
	private function renderHtml(Invoice $invoice, array $items, Settings $settings, ?string $relatedNumber = null, ?\DateTimeInterface $relatedIssueDate = null, bool $preview = false): string {
		$accent = $this->sanitizeColor($settings->getAccentColor()) ?? '#2c3e50';
		// Die Kopfzeile der Positionstabelle liegt auf der Akzentfarbe. Weisse
		// Schrift traegt dort nur auf dunklen Toenen, deshalb folgt die Schrift
		// der Farbe statt umgekehrt (#171). Die Akzentfarbe bleibt unangetastet.
		$accentText = ColorContrast::textColorOn($accent);
		$logo = $this->loadLogoDataUri($settings);
		$e = static fn (?string $s): string => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');

		$company = $e($settings->getCompanyName());
		$logoHtml = $logo !== null ? '<img src="' . $logo . '" class="logo" alt="">' : '<span class="name">' . $company . '</span>';
		$logoPosition = $settings->effectiveLogoPosition();

		$addressLines = array_values(array_filter(
			array_map('trim', preg_split('/\R/u', (string)$settings->getCompanyAddress()) ?: []),
			static fn (string $l): bool => $l !== '',
		));
		$senderParts = array_merge([(string)$settings->getCompanyName()], $addressLines);
		$senderHtml = [];
		foreach ($senderParts as $index => $part) {
			$separator = $index < count($senderParts) - 1 ? '&nbsp;&middot;' : '';
			$keep = mb_strlen($part) <= self::SENDER_NOWRAP_MAX ? ' class="keep"' : '';
			$senderHtml[] = '<span' . $keep . '>' . $e($part) . $separator . '</span>';
		}
		$senderLine = implode(' ', $senderHtml);

		[$scPerson, $scPhone, $scEmail] = $this->effectiveSellerContact($invoice, $settings);

		$country = (string)$invoice->getRecipientCountry();
		// Der Ansprechpartner steht bewusst NICHT im Adressblock; was in der
		// Anschrift steht, entscheidet allein der Adresszusatz.
		$recipientLines = array_filter([
			$invoice->getRecipientName(),
			$invoice->getRecipientAddressAddition(),
			$invoice->getRecipientAddress(),
			trim((string)$invoice->getRecipientPostalCode() . ' ' . (string)$invoice->getRecipientCity()),
			($country !== '' && $country !== 'DE') ? $country : null,
		], static fn ($l) => trim((string)$l) !== '');
		$recipient = implode('<br>', array_map($e, $recipientLines));

		$isQuote = $invoice->getInvoiceType() === Invoice::TYPE_QUOTE;
		$title = match (true) {
			$invoice->isAdvance() => 'Abschlagsrechnung',
			$invoice->isFinalInvoice() => 'Schlussrechnung',
			$invoice->getInvoiceType() === Invoice::TYPE_INVOICE => 'Rechnung',
			$isQuote => 'Angebot',
			default => 'Stornorechnung',
		};
		$hasNumber = ($invoice->getNumber() ?? '') !== '';
		$heading = $hasNumber ? $title . ' ' . $e($invoice->getNumber()) : $title;
		$issueDate = $invoice->getIssueDate() ?? $invoice->getCommittedAt();
		$hidden = $settings->infoHiddenList();
		$optional = static fn (string $key): bool => !in_array($key, $hidden, true);
		$meta = [];
		$number = $preview && !$hasNumber
			? 'wird beim Festschreiben vergeben'
			: '<b>' . $e($invoice->getNumber()) . '</b>';
		$meta[] = [$isQuote ? 'Angebotsnummer' : 'Rechnungsnummer', $number];
		if ($issueDate !== null) {
			$meta[] = [$isQuote ? 'Angebotsdatum' : 'Rechnungsdatum', $issueDate->format('d.m.Y')];
		}
		// BT-72 / BG-14: performance date or period.
		$ps = $invoice->getPerformancePeriodStart();
		$pe = $invoice->getPerformancePeriodEnd();
		if (trim((string)$invoice->getOrderTitle()) !== '') {
			$meta[] = ['Auftrag', $e($invoice->getOrderTitle())];
		}
		// An advance names the expected period in its own note.
		if ($ps !== null && $pe !== null && !$invoice->isAdvance()) {
			$meta[] = ['Leistungszeitraum', $ps->format('d.m.Y') . ' – ' . $pe->format('d.m.Y')];
		} elseif ($invoice->getPerformanceDate() !== null && !$invoice->isAdvance()) {
			$meta[] = ['Leistungsdatum', $invoice->getPerformanceDate()->format('d.m.Y')];
		}
		if ($isQuote) {
			if ($invoice->getValidUntil() !== null) {
				$meta[] = ['Gültig bis', $invoice->getValidUntil()->format('d.m.Y')];
			}
		} elseif ($invoice->getDueDate() !== null) {
			$meta[] = ['Fällig am', $invoice->getDueDate()->format('d.m.Y')];
		}
		if ($relatedNumber !== null && $relatedNumber !== '') {
			$reference = $relatedIssueDate !== null
				? $e($relatedNumber) . ' vom ' . $relatedIssueDate->format('d.m.Y')
				: $e($relatedNumber);
			$meta[] = ['Storno zu Rechnung', $reference];
		}
		$customerNumber = trim((string)$invoice->getRecipientCustomerNumber());
		if ($customerNumber !== '' && $optional('customerNumber')) {
			$meta[] = ['Kundennummer', $e($customerNumber)];
		}
		// Pflicht nur bei innergemeinschaftlicher Lieferung und Reverse Charge (§ 14a UStG), deshalb nicht abschaltbar.
		$vatIdRequired = in_array($invoice->getSpecialTaxCase(), [Invoice::SPECIAL_TAX_REVERSE_CHARGE, Invoice::SPECIAL_TAX_INTRA_COMMUNITY], true);
		if ($vatIdRequired && ($invoice->getRecipientVatId() ?? '') !== '') {
			$meta[] = ['USt-IdNr. Kunde', $e($invoice->getRecipientVatId())];
		}
		$optionalRows = [
			'orderNumber' => ['Bestellnummer', $invoice->getOrderNumber()],
			'referenceNumber' => ['Referenznummer', $invoice->getReferenceNumber()],
			'buyerReference' => ['Leitweg-ID', $invoice->getBuyerReference()],
			'contractNumber' => ['Vertragsnummer', $invoice->getContractNumber()],
			'projectReference' => ['Projekt', $invoice->getProjectReference()],
			'supplierNumber' => ['Lieferantennummer', $invoice->getSupplierNumber()],
			'contactPerson' => ['Ansprechpartner', $scPerson],
		];
		foreach ($optionalRows as $key => [$label, $value]) {
			$value = trim((string)$value);
			if ($value !== '' && $optional($key)) {
				$meta[] = [$label, $e($value)];
			}
		}
		$metaHtml = '';
		foreach ($meta as [$label, $value]) {
			$metaHtml .= '<tr><td class="l">' . $label . '</td><td>' . $value . '</td></tr>';
		}

		$text = static fn (?string $v): string => trim((string)$v);
		$withLabel = static fn (string $label, ?string $v): string => trim((string)$v) !== '' ? $label . trim((string)$v) : '';
		$footerLines = [
			array_merge([$text($settings->getCompanyName())], $addressLines, [
				$withLabel('Tel. ', $scPhone),
				$text($scEmail),
				$text($settings->getWebsite()),
			]),
			[
				$withLabel('Kontoinhaber ', $settings->getAccountHolder()),
				$text($settings->getBankName()),
				$withLabel('IBAN ', $settings->getIban()),
				$withLabel('BIC ', $settings->getBic()),
				$withLabel('USt-IdNr. ', $settings->getVatId()),
				$withLabel('Steuernr. ', $settings->getTaxNumber()),
			],
			[
				$text($settings->getManagement()),
				$withLabel('Sitz ', $settings->getRegisteredOffice()),
				trim($text($settings->getRegisterCourt()) . ' ' . $text($settings->getRegisterNumber())),
			],
			array_map($text, preg_split('/\R/u', (string)$settings->getFooterText()) ?: []),
		];
		$footerHtml = '';
		foreach ($footerLines as $index => $line) {
			$parts = [];
			foreach ($line as $position => $detail) {
				$detail = trim((string)$detail);
				if ($detail === '') {
					continue;
				}
				$detailHtml = $e($detail);
				if ($index === 0 && $position === 0) {
					$detailHtml = '<b>' . $detailHtml . '</b>';
				}
				$parts[] = '<span class="' . (mb_strlen($detail) <= self::FOOTER_NOWRAP_MAX ? 'fi' : 'fi fi--wrap') . '">' . $detailHtml . '</span>';
			}
			if ($parts !== []) {
				$footerHtml .= '<div class="fl">' . implode(' <span class="sep">|</span> ', $parts) . '</div>';
			}
		}
		$footer = '<div class="footer">' . $footerHtml . '</div>';

		// Der Steuerfall kommt aus der RECHNUNG, nicht aus den Einstellungen (#181).
		// Andernfalls bewertet jeder Zugriff den Beleg neu: nach einem Wechsel der
		// Besteuerungsform rendert eine festgeschriebene 19-%-Rechnung als
		// steuerfrei, waehrend sie weiter 19,00 EUR Steuer ausweist — ein XML,
		// das EN16931 verletzt.
		$smallBusiness = (int)$invoice->getSmallBusiness() === 1;
		$exempt = $invoice->isTaxExempt();
		// #144: A §19 small-business invoice must not show a VAT rate at all — a
		// "0 %" column reads like a tax rate, which contradicts the exemption
		// (0 % ≠ steuerbefreit). So for small business we drop the VAT column and
		// the tax summary line entirely; net equals gross and the §19 note below
		// the total carries the legal reason. Other VAT-exempt cases (reverse
		// charge etc.) keep their column and their exemption line as before. The
		// ZUGFeRD XML is unaffected — it still carries category "E" per position.
		$hideVat = $smallBusiness;

		$advances = $invoice->isFinalInvoice() ? $this->deductedAdvances($items) : [];
		$rows = '';
		foreach ($items as $item) {
			if ($advances !== [] && $item->getAdvanceInvoiceId() !== null) {
				continue;
			}
			$desc = ($item->getDescription() ?? '') !== ''
				? '<div class="item-desc">' . nl2br($e($item->getDescription())) . '</div>' : '';
			$ratePercent = $exempt ? 0 : (int)$item->getTaxRateBp() / 100;
			$vatCell = $hideVat
				? ''
				: '<td class="num">' . rtrim(rtrim(number_format($ratePercent, 1, ',', '.'), '0'), ',') . ' %</td>';
			$rows .= '<tr>'
				. '<td>' . $e($item->getName()) . $desc . '</td>'
				. '<td class="num">' . $e($this->formatQuantity($item->getQuantity())) . ' ' . $e(($item->getUnitLabel() ?? '') !== '' ? $item->getUnitLabel() : $this->unitLabel($item->getUnitCode())) . '</td>'
				. '<td class="num">' . $this->formatUnitPrice((int)$item->getUnitPriceE4()) . '</td>'
				. $vatCell
				. '<td class="num">' . $this->formatMoney((int)$item->getLineTotalCents()) . '</td>'
				. '</tr>';
		}

		// Column layout + header row: 5 columns normally, 4 when the VAT column is
		// hidden for §19 small business.
		//
		// Die Breiten stehen an den Spaltenkoepfen, NICHT in einem <colgroup>:
		// dompdf wertet <col style="width"> nicht aus. Zusammen mit dem
		// table-layout: fixed aus #145 blieben dadurch keine verwertbaren Breiten
		// uebrig und die Tabelle wurde gleichmaessig aufgeteilt, was die
		// Bezeichnung viel zu frueh umbrach (#157).
		if ($hideVat) {
			$itemsHead = '<th style="width: 52%;">Bezeichnung</th><th class="num" style="width: 16%;">Menge</th>'
				. '<th class="num" style="width: 16%;">Einzelpreis</th><th class="num" style="width: 16%;">Betrag</th>';
		} else {
			$itemsHead = '<th style="width: 46%;">Bezeichnung</th><th class="num" style="width: 14%;">Menge</th>'
				. '<th class="num" style="width: 14%;">Einzelpreis</th><th class="num" style="width: 10%;">USt</th>'
				. '<th class="num" style="width: 16%;">Betrag</th>';
		}

		$taxRows = '';
		if (!$hideVat && $exempt) {
			$label = $this->specialTaxCaseShort($invoice) ?? 'Steuerfrei';
			$taxRows = '<tr><td>' . $e($label) . '</td><td class="num">' . $this->formatMoney(0) . '</td></tr>';
		} elseif (!$hideVat) {
			foreach ($invoice->getTaxBreakdownArray() as $group) {
				$prefix = (isset($group['label']) && $group['label'] !== '') ? $e($group['label']) . ': ' : 'USt ';
				$label = $prefix . $this->formatRatePercent((int)$group['rateBp']) . ' % auf ' . $this->formatMoney((int)$group['netCents']);
				$taxRows .= '<tr><td>' . $label . '</td><td class="num">' . $this->formatMoney((int)$group['taxCents']) . '</td></tr>';
			}
		}
		// §19: net equals total, so a Zwischensumme line would just repeat the amount.
		$subtotalRow = $hideVat
			? ''
			: '<tr><td>Zwischensumme</td><td class="num">' . $this->formatMoney((int)$invoice->getSubtotalCents()) . '</td></tr>';
		if ($advances !== []) {
			$net = $hideVat ? '' : ' (netto)';
			$remainder = (int)$invoice->getSubtotalCents();
			$row = fn (string $label, int $cents): string => '<tr><td>' . $e($label . $net) . '</td><td class="num">' . $this->formatMoney($cents) . '</td></tr>';
			$subtotalRow = $row('Leistung insgesamt', $remainder - array_sum(array_column($advances, 'netCents')));
			foreach ($advances as $advance) {
				$subtotalRow .= $row($advance['label'], $advance['netCents']);
			}
			if (!$hideVat) {
				$subtotalRow .= $row('Restbetrag', $remainder);
			}
		}
		$roundingAdjustmentCents = (int)$invoice->getRoundingAdjustmentCents();
		// Non-zero adjustment: mirror the XML three-line split (BT-112, BT-114, BT-115).
		$grandRow = '<tr class="grand"><td>' . ($advances !== [] ? 'Noch zu zahlen' : 'Gesamtbetrag') . '</td><td class="num">' . $this->formatMoney((int)$invoice->getTotalCents()) . '</td></tr>';
		if ($roundingAdjustmentCents !== 0) {
			$taxTotal = 0;
			foreach ($invoice->getTaxBreakdownArray() as $group) {
				$taxTotal += (int)$group['taxCents'];
			}
			$grandRow = '<tr><td>Gesamtbetrag</td><td class="num">' . $this->formatMoney((int)$invoice->getSubtotalCents() + $taxTotal) . '</td></tr>'
				. '<tr><td>Rundungsausgleich</td><td class="num">' . $this->formatMoney($roundingAdjustmentCents) . '</td></tr>'
				. '<tr class="grand"><td>' . ($advances !== [] ? 'Noch zu zahlen' : 'Zahlbetrag') . '</td><td class="num">' . $this->formatMoney((int)$invoice->getTotalCents()) . '</td></tr>';
		}

		$paymentHtml = '';
		if (!$isQuote && (int)$invoice->getTotalCents() > 0) {
			$amount = '<b>' . $this->formatMoney((int)$invoice->getTotalCents()) . '</b>';
			$method = $invoice->effectivePaymentMethod();
			if ($method === Invoice::PAYMENT_METHOD_DIRECT_DEBIT) {
				$paymentHtml = '<p class="pay">' . $this->directDebitNotice($invoice, $amount, $e) . '</p>';
			} elseif ($method === Invoice::PAYMENT_METHOD_CASH) {
				$paymentHtml = '<p class="pay">Zahlungsart: bar. Betrag: ' . $amount . '.</p>';
			} else {
				if ($invoice->getDueDate() !== null) {
					$sentence = 'Bitte überweisen Sie ' . $amount . ' bis zum <b>' . $invoice->getDueDate()->format('d.m.Y') . '</b>';
				} elseif ($invoice->getPaymentTermDays() !== null) {
					$sentence = 'Bitte überweisen Sie ' . $amount . ' innerhalb von ' . (int)$invoice->getPaymentTermDays() . ' Tagen';
				} else {
					$sentence = 'Bitte überweisen Sie ' . $amount;
				}
				$sentence .= ($settings->getIban() ?? '') !== '' ? ' auf das unten genannte Konto.' : '.';
				if (($invoice->getDiscountTerms() ?? '') !== '') {
					$sentence .= ' ' . $e($invoice->getDiscountTerms());
				}
				if ($hasNumber) {
					$sentence .= '<br>Verwendungszweck: ' . $e($invoice->getNumber());
				}
				$paymentHtml = '<p class="pay">' . $sentence . '</p>';
			}
		}

		// Girocode: only on final documents; the builder itself excludes
		// storno documents via the amount guard.
		$girocodeHtml = '';
		if (!$preview && !$isQuote) {
			$payload = $this->girocodeService->buildPayload($invoice, $settings);
			$qrUri = $payload !== null ? $this->girocodeService->renderDataUri($payload) : null;
			if ($qrUri !== null) {
				$girocodeHtml = '<td class="qr"><img src="' . $qrUri . '" alt=""><div class="qr-label">Zahlen mit Girocode</div></td>';
			}
		}

		// Quote-only notes: validity date and, if flagged, the
		// freibleibend/unverbindlich hint (§145 BGB).
		$quoteNoteHtml = '';
		if ($isQuote) {
			$quoteParts = [];
			if ($invoice->getValidUntil() !== null) {
				$quoteParts[] = 'Dieses Angebot ist gültig bis ' . $invoice->getValidUntil()->format('d.m.Y') . '.';
			}
			if ($invoice->getOfferFreeform() === 1) {
				$quoteParts[] = 'Freibleibendes Angebot – alle Angaben sind freibleibend und unverbindlich (§ 145 BGB).';
			}
			if ($quoteParts !== []) {
				$quoteNoteHtml = '<p class="quote-note">' . $e(implode(' ', $quoteParts)) . '</p>';
			}
		}

		$advanceNoteHtml = $invoice->isAdvance() ? '<p class="quote-note">' . $e($this->advanceNote($invoice)) . '</p>' : '';
		$totalsClass = $advances !== [] ? 'totals totals--final' : 'totals';

		$exemptNote = (!$smallBusiness && $invoice->isTaxExemptCase()) ? $this->specialTaxCaseLabel($invoice) : null;
		$exemptNoteHtml = $exemptNote !== null ? '<p class="exempt-note">' . $e($exemptNote) . '</p>' : '';

		$smallBusinessNoteHtml = '';
		if ($smallBusiness && !$isQuote) {
			$note = trim((string)($settings->getSmallBusinessNote() ?? ''));
			if ($note === '') {
				$note = self::SMALL_BUSINESS_NOTE_DEFAULT;
			}
			$smallBusinessNoteHtml = '<p class="exempt-note">' . $e($note) . '</p>';
		}

		$greeting = ($invoice->getGreeting() ?? '') !== '' ? '<p>' . nl2br($e($invoice->getGreeting())) . '</p>' : '';
		$introHtml = $greeting !== '' ? '<div class="intro">' . $greeting . '</div>' : '';
		$closingText = $this->effectiveClosingText($invoice, $settings);
		$closing = $closingText !== '' ? nl2br($e($closingText)) : '';
		$closingHtml = ($closing !== '' || $girocodeHtml !== '')
			? '<table class="closing"><tr><td class="closing-text">' . $closing . '</td>' . $girocodeHtml . '</tr></table>'
			: '';

		// Plain-text invoice notes (BT-22), visible so the PDF matches the XML.
		$notes = $invoice->getNotesArray();
		$notesHtml = '';
		if ($notes !== []) {
			$noteParas = implode('', array_map(static fn (string $n): string => '<p>' . nl2br($e($n)) . '</p>', $notes));
			$notesHtml = '<div class="notes"><strong>Hinweise</strong>' . $noteParas . '</div>';
		}

		// The preview must never be mistakable for a real document.
		$draftBannerText = $isQuote
			? 'Entwurf &ndash; Vorschau, kein g&uuml;ltiges Angebot'
			: 'Entwurf &ndash; Vorschau, keine g&uuml;ltige Rechnung';
		$watermarkHtml = $preview
			? '<div class="draft-watermark">ENTWURF</div>'
			. '<div class="draft-banner">' . $draftBannerText . '</div>'
			: '';

		return <<<HTML
<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8"><style>
@page { margin: 12mm 20mm 38mm 25mm; }
* { font-family: "DejaVu Sans", sans-serif; }
body { font-size: 9.5pt; color: #1a1a1a; margin: 0; }
.fold { position: fixed; left: -21mm; width: 4mm; border-top: 0.6pt solid #999; }
.footer { position: fixed; bottom: -30mm; left: 0; right: 0; border-top: 0.5pt solid #bbb; padding-top: 1.5mm; text-align: center; font-size: 6pt; color: #666; line-height: 1.45; }
.footer .fi { white-space: nowrap; }
.footer .fi--wrap { white-space: normal; }
.footer .sep { color: #bbb; }
.head { height: 33mm; }
.head table { width: 100%; border-collapse: collapse; }
.head td { vertical-align: top; }
.head--left td { text-align: left; }
.head--center td { text-align: center; }
.head--right td { text-align: right; }
.head .logo { max-height: 22mm; max-width: 70mm; }
.head .name { font-size: 15pt; font-weight: bold; color: {$accent}; }
table.addr-row { width: 100%; border-collapse: collapse; }
td.addr { width: 85mm; height: 45mm; vertical-align: top; padding: 0; }
.sender { font-size: 6.3pt; line-height: 1.25; word-wrap: break-word; color: #777; border-bottom: 0.6pt solid #ccc; padding-bottom: 1mm; margin-bottom: 3mm; width: 80mm; }
.sender .keep { white-space: nowrap; }
.recipient { font-size: 10pt; line-height: 1.35; width: 80mm; }
td.gap { width: 3mm; }
td.info-cell { vertical-align: top; padding-top: 5mm; }
table.info { border-collapse: collapse; width: 100%; }
table.info td { font-size: 8pt; padding: 0.4mm 0; vertical-align: top; }
table.info td.l { color: #666; width: 29mm; padding-right: 2mm; white-space: nowrap; }
h1 { font-size: 15pt; color: {$accent}; margin: 6mm 0 4mm; }
.intro { margin: 0 0 4mm; }
.intro p { margin: 0; }
table.items { width: 100%; border-collapse: collapse; table-layout: fixed; }
table.items th { background: {$accent}; color: {$accentText}; text-align: left; padding: 2mm; font-size: 8.5pt; }
table.items td { padding: 2mm; border-bottom: 0.6pt solid #e0e0e0; vertical-align: top; word-wrap: break-word; }
table.items td.num, table.items th.num { text-align: right; white-space: nowrap; }
.item-desc { color: #666; font-size: 8pt; margin-top: 0.5mm; }
table.totals { width: 75mm; margin-left: auto; border-collapse: collapse; margin-top: 2mm; page-break-inside: avoid; }
table.totals--final { width: 125mm; }
table.totals--final td.num { white-space: nowrap; }
table.totals td { padding: 1mm 2mm; }
table.totals td.num { text-align: right; }
table.totals tr.grand td { border-top: 1.5pt solid {$accent}; font-weight: bold; font-size: 10.5pt; color: {$accent}; }
.exempt-note { background: #f3f3f3; padding: 2mm; font-weight: bold; margin: 5mm 0 0; }
.quote-note { background: #f3f3f3; padding: 2mm; margin: 5mm 0 0; }
p.pay { margin: 5mm 0 0; }
.notes { margin-top: 4mm; }
.notes p { margin: 1mm 0; }
table.closing { width: 100%; border-collapse: collapse; margin-top: 6mm; page-break-inside: avoid; }
td.closing-text { vertical-align: bottom; }
td.qr { width: 32mm; text-align: center; vertical-align: bottom; }
td.qr img { width: 24mm; height: 24mm; }
.qr-label { font-size: 7.5pt; color: #666; padding-top: 1mm; white-space: nowrap; }
.draft-watermark { position: fixed; top: 38%; left: -10%; width: 120%; text-align: center; font-size: 84pt; font-weight: bold; letter-spacing: 14pt; color: #f0d5d5; transform: rotate(-30deg); }
.draft-banner { position: fixed; top: -9mm; left: 0; right: 0; background: #fdecec; color: #b93a3a; border: 1px solid #e8b4b4; padding: 1mm 2mm; font-weight: bold; font-size: 9pt; text-align: center; }
</style></head><body>
<div class="fold" style="top: 93mm;"></div>
<div class="fold" style="top: 136.5mm; width: 6mm;"></div>
<div class="fold" style="top: 198mm;"></div>
{$footer}
{$watermarkHtml}
<div class="head head--{$logoPosition}"><table><tr><td>{$logoHtml}</td></tr></table></div>
<table class="addr-row"><tr>
<td class="addr"><div class="sender">{$senderLine}</div><div class="recipient">{$recipient}</div></td>
<td class="gap"></td>
<td class="info-cell"><table class="info">{$metaHtml}</table></td>
</tr></table>
<h1>{$heading}</h1>
{$introHtml}
<table class="items">
  <thead><tr>{$itemsHead}</tr></thead>
  <tbody>{$rows}</tbody>
</table>
<table class="{$totalsClass}">
  {$subtotalRow}
  {$taxRows}
  {$grandRow}
</table>
{$exemptNoteHtml}
{$smallBusinessNoteHtml}
{$quoteNoteHtml}
{$advanceNoteHtml}
{$paymentHtml}
{$notesHtml}
{$closingHtml}
</body></html>
HTML;
	}

	private function loadLogoDataUri(Settings $settings): ?string {
		$fileId = $settings->getLogoFileId();
		if ($fileId === null) {
			return null;
		}
		try {
			// Resolve globally, not via getUserFolder(): the central company
			// settings are owned by the COMPANY_KEY sentinel (not a real user),
			// and the logo is picked from the admin's files. getById() on the
			// root folder finds the node regardless of owner.
			$nodes = $this->rootFolder->getById($fileId);
			$node = $nodes[0] ?? null;
			if (!$node instanceof File) {
				return null;
			}
			$mime = $node->getMimeType();
			// Match the formats the picker allows and dompdf can embed reliably.
			if (!in_array($mime, ['image/png', 'image/jpeg', 'image/gif'], true)) {
				return null;
			}
			$content = $node->getContent();
			return 'data:' . $mime . ';base64,' . base64_encode($content);
		} catch (\Throwable $e) {
			$this->logger->warning('Rechnungswerk: could not load invoice logo', ['exception' => $e]);
			return null;
		}
	}

	private function sanitizeColor(?string $color): ?string {
		if ($color !== null && preg_match('/^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/', $color)) {
			// dompdf does not understand 8-digit hex; drop the alpha channel.
			return substr($color, 0, 7);
		}
		return null;
	}

	private function formatMoney(int $cents): string {
		return number_format($cents / 100, 2, ',', '.') . ' €';
	}

	/**
	 * Unit price (1/10000 €, #147) formatted with 2–4 decimals: always at least
	 * two, up to four, trailing zeros beyond the second decimal trimmed. So 2,00 €
	 * stays "2,00 €", 0,3456 € shows "0,3456 €", 0,3500 € shows "0,35 €".
	 */
	private function formatUnitPrice(int $e4): string {
		$s = number_format($e4 / 10000, 4, ',', '.');
		// Trim trailing zeros beyond the second decimal, keeping at least two.
		$s = preg_replace('/(,\d\d)(\d*?)0+$/', '$1$2', $s) ?? $s;
		return $s . ' €';
	}

	private function formatQuantity(?string $quantity): string {
		$value = $this->quantityToFloat($quantity);
		$formatted = number_format($value, 3, ',', '.');
		// Trim trailing zero decimals for a cleaner look (2,500 -> 2,5; 3,000 -> 3).
		return rtrim(rtrim($formatted, '0'), ',');
	}

	private function unitLabel(?string $unitCode): string {
		return match ($unitCode) {
			InvoiceItem::UNIT_HOUR => 'Std.',
			InvoiceItem::UNIT_DAY => 'Tag(e)',
			InvoiceItem::UNIT_MONTH => 'Monat(e)',
			InvoiceItem::UNIT_KILOGRAM => 'kg',
			InvoiceItem::UNIT_LUMP_SUM => 'Pausch.',
			InvoiceItem::UNIT_KWH => 'kWh',
			InvoiceItem::UNIT_LITRE => 'Ltr.',
			InvoiceItem::UNIT_METRE => 'm',
			InvoiceItem::UNIT_KILOMETRE => 'km',
			InvoiceItem::UNIT_SQUARE_METRE => 'm²',
			InvoiceItem::UNIT_GRAM => 'g',
			InvoiceItem::UNIT_TONNE => 't',
			default => 'Stk.',
		};
	}
}

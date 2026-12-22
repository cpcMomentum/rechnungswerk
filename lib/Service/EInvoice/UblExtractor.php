<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

use DOMElement;
use DOMXPath;

/** OASIS UBL 2.1 Invoice and CreditNote (XRechnung UBL, Peppol BIS). */
class UblExtractor extends AbstractExtractor {
	public const NS_INVOICE = 'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2';
	public const NS_CREDIT_NOTE = 'urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2';
	public const NS_CAC = 'urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2';
	public const NS_CBC = 'urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2';

	public static function registerNamespaces(DOMXPath $xpath): void {
		$xpath->registerNamespace('cac', self::NS_CAC);
		$xpath->registerNamespace('cbc', self::NS_CBC);
	}

	public function specificationId(DOMElement $root): ?string {
		return $this->text('cbc:CustomizationID', $root);
	}

	public function counts(DOMXPath $xpath, DOMElement $root): array {
		return [
			'lines' => (int)$xpath->evaluate('count(cac:InvoiceLine) + count(cac:CreditNoteLine)', $root),
			'allowancesCharges' => (int)$xpath->evaluate('count(cac:AllowanceCharge)', $root),
			'vatBreakdown' => (int)$xpath->evaluate('count(cac:TaxTotal/cac:TaxSubtotal)', $root),
		];
	}

	protected function read(DOMElement $root): array {
		$creditNote = $root->namespaceURI === self::NS_CREDIT_NOTE;
		$currency = $this->text('cbc:DocumentCurrencyCode', $root);
		$means = $this->elements('cac:PaymentMeans', $root)[0] ?? null;
		$seller = $this->elements('cac:AccountingSupplierParty/cac:Party', $root)[0] ?? null;

		return [
			'document' => [
				'specificationId' => $this->specificationId($root),
				'number' => $this->text('cbc:ID', $root),
				'typeCode' => $this->text($creditNote ? 'cbc:CreditNoteTypeCode' : 'cbc:InvoiceTypeCode', $root),
				'issueDate' => $this->text('cbc:IssueDate', $root),
				'dueDate' => $this->text('cbc:DueDate', $root) ?? ($means === null ? null : $this->text('cbc:PaymentDueDate', $means)),
				'currency' => $currency,
				'buyerReference' => $this->text('cbc:BuyerReference', $root),
				'orderReference' => $this->text('cac:OrderReference/cbc:ID', $root),
				'contractReference' => $this->text('cac:ContractDocumentReference/cbc:ID', $root),
				'precedingInvoice' => $this->text('cac:BillingReference/cac:InvoiceDocumentReference/cbc:ID', $root),
				'notes' => $this->texts('cbc:Note', $root),
				'paymentTerms' => $this->text('cac:PaymentTerms/cbc:Note', $root),
				'deliveryDate' => $this->text('cac:Delivery/cbc:ActualDeliveryDate', $root),
				'periodStart' => $this->text('cac:InvoicePeriod/cbc:StartDate', $root),
				'periodEnd' => $this->text('cac:InvoicePeriod/cbc:EndDate', $root),
			],
			'seller' => $this->party($seller),
			'buyer' => $this->party($this->elements('cac:AccountingCustomerParty/cac:Party', $root)[0] ?? null),
			'_deliveryCountry' => $this->text('cac:Delivery/cac:DeliveryLocation/cac:Address/cac:Country/cbc:IdentificationCode', $root),
			'_hasTaxRepresentative' => $this->elements('cac:TaxRepresentativeParty', $root) !== [],
			'_taxRepresentativeVatId' => $this->text("cac:TaxRepresentativeParty/cac:PartyTaxScheme[cac:TaxScheme/cbc:ID='VAT']/cbc:CompanyID", $root),
			'payment' => [
				'meansCode' => $means === null ? null : $this->text('cbc:PaymentMeansCode', $means),
				'remittanceInformation' => $means === null ? null : $this->text('cbc:PaymentID', $means),
				'iban' => $means === null ? null : $this->text('cac:PayeeFinancialAccount/cbc:ID', $means),
				'accountName' => $means === null ? null : $this->text('cac:PayeeFinancialAccount/cbc:Name', $means),
				'bic' => $means === null ? null : $this->text('cac:PayeeFinancialAccount/cac:FinancialInstitutionBranch/cbc:ID', $means),
				'mandateReference' => $means === null ? null : $this->text('cac:PaymentMandate/cbc:ID', $means),
				'creditorId' => $seller === null ? null : $this->text("cac:PartyIdentification/cbc:ID[@schemeID='SEPA']", $seller)
					?? $this->text("cac:PayeeParty/cac:PartyIdentification/cbc:ID[@schemeID='SEPA']", $root),
				'debitedAccount' => $means === null ? null : $this->text('cac:PaymentMandate/cac:PayerFinancialAccount/cbc:ID', $means),
			],
			'totals' => $this->totals($root, $currency),
			'vatBreakdown' => array_map(fn (DOMElement $sub) => [
				'category' => $this->text('cac:TaxCategory/cbc:ID', $sub),
				'rateBp' => $this->rate('BT-119', $this->text('cac:TaxCategory/cbc:Percent', $sub)),
				'basisCents' => $this->amount('BT-116', $this->text('cbc:TaxableAmount', $sub)),
				'taxCents' => $this->amount('BT-117', $this->text('cbc:TaxAmount', $sub)),
				'exemptionReason' => $this->text('cac:TaxCategory/cbc:TaxExemptionReason', $sub),
				'exemptionCode' => $this->text('cac:TaxCategory/cbc:TaxExemptionReasonCode', $sub),
			], $this->elements('cac:TaxTotal/cac:TaxSubtotal', $root)),
			'allowancesCharges' => array_map(fn (DOMElement $ac) => [
				'charge' => $this->isTrue($this->text('cbc:ChargeIndicator', $ac)),
				'amountCents' => $this->amount('BT-92', $this->text('cbc:Amount', $ac)),
				'reason' => $this->text('cbc:AllowanceChargeReason', $ac),
				'vatCategory' => $this->text('cac:TaxCategory/cbc:ID', $ac),
				'vatRateBp' => $this->rate('BT-96', $this->text('cac:TaxCategory/cbc:Percent', $ac)),
			], $this->elements('cac:AllowanceCharge', $root)),
			'lines' => array_map(fn (DOMElement $line) => [
				'id' => $this->text('cbc:ID', $line),
				'note' => $this->text('cbc:Note', $line),
				'lineStatus' => null,
				'name' => $this->text('cac:Item/cbc:Name', $line),
				'quantity' => $this->quantity('BT-129', $this->text($creditNote ? 'cbc:CreditedQuantity' : 'cbc:InvoicedQuantity', $line)),
				'unitCode' => $this->attribute($creditNote ? 'cbc:CreditedQuantity' : 'cbc:InvoicedQuantity', 'unitCode', $line),
				'netPrice' => $this->quantity('BT-146', $this->text('cac:Price/cbc:PriceAmount', $line)),
				'netAmountCents' => $this->amount('BT-131', $this->text('cbc:LineExtensionAmount', $line)),
				'vatCategory' => $this->text('cac:Item/cac:ClassifiedTaxCategory/cbc:ID', $line),
				'vatRateBp' => $this->rate('BT-152', $this->text('cac:Item/cac:ClassifiedTaxCategory/cbc:Percent', $line)),
			], $this->elements($creditNote ? 'cac:CreditNoteLine' : 'cac:InvoiceLine', $root)),
		];
	}

	/** @return array<string, string|bool|null> */
	private function party(?DOMElement $party): array {
		$get = fn (string $query): ?string => $party === null ? null : $this->text($query, $party);
		return [
			'name' => $get('cac:PartyLegalEntity/cbc:RegistrationName') ?? $get('cac:PartyName/cbc:Name'),
			'tradingName' => $get('cac:PartyName/cbc:Name'),
			'id' => $get("cac:PartyIdentification/cbc:ID[not(@schemeID='SEPA')]"),
			'legalId' => $get('cac:PartyLegalEntity/cbc:CompanyID'),
			'vatId' => $get("cac:PartyTaxScheme[cac:TaxScheme/cbc:ID='VAT']/cbc:CompanyID"),
			'taxNumber' => $get("cac:PartyTaxScheme[not(cac:TaxScheme/cbc:ID='VAT')]/cbc:CompanyID"),
			'electronicAddress' => $get('cbc:EndpointID'),
			'street' => $get('cac:PostalAddress/cbc:StreetName'),
			'addressLine2' => $get('cac:PostalAddress/cbc:AdditionalStreetName'),
			'postalCode' => $get('cac:PostalAddress/cbc:PostalZone'),
			'city' => $get('cac:PostalAddress/cbc:CityName'),
			'country' => $get('cac:PostalAddress/cac:Country/cbc:IdentificationCode'),
			'contactName' => $get('cac:Contact/cbc:Name'),
			'contactPhone' => $get('cac:Contact/cbc:Telephone'),
			'contactEmail' => $get('cac:Contact/cbc:ElectronicMail'),
			'hasAddress' => $party !== null && $this->elements('cac:PostalAddress', $party) !== [],
		];
	}

	/** @return array<string, ?int> */
	private function totals(DOMElement $root, ?string $currency): array {
		$sum = $this->elements('cac:LegalMonetaryTotal', $root)[0] ?? null;
		$get = fn (string $term, string $query): ?int => $sum === null ? null : $this->amount($term, $this->text($query, $sum));
		$taxTotal = null;
		foreach ($this->elements('cac:TaxTotal/cbc:TaxAmount', $root) as $candidate) {
			if ($currency === null || !$candidate->hasAttribute('currencyID') || $candidate->getAttribute('currencyID') === $currency) {
				$taxTotal = $candidate;
				break;
			}
		}
		return [
			'lineTotalCents' => $get('BT-106', 'cbc:LineExtensionAmount'),
			'allowanceTotalCents' => $get('BT-107', 'cbc:AllowanceTotalAmount'),
			'chargeTotalCents' => $get('BT-108', 'cbc:ChargeTotalAmount'),
			'taxBasisTotalCents' => $get('BT-109', 'cbc:TaxExclusiveAmount'),
			'taxTotalCents' => $taxTotal === null ? null : $this->amount('BT-110', trim($taxTotal->textContent)),
			'grandTotalCents' => $get('BT-112', 'cbc:TaxInclusiveAmount'),
			'prepaidCents' => $get('BT-113', 'cbc:PrepaidAmount'),
			'roundingCents' => $get('BT-114', 'cbc:PayableRoundingAmount'),
			'duePayableCents' => $get('BT-115', 'cbc:PayableAmount'),
		];
	}
}

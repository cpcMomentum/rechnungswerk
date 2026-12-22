<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Service\EInvoice;

use DOMElement;
use DOMXPath;

/** UN/CEFACT Cross Industry Invoice (ZUGFeRD, Factur-X, XRechnung CII). */
class CiiExtractor extends AbstractExtractor {
	public const NS_RSM = 'urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100';
	public const NS_RAM = 'urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100';
	public const NS_UDT = 'urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100';

	public static function registerNamespaces(DOMXPath $xpath): void {
		$xpath->registerNamespace('rsm', self::NS_RSM);
		$xpath->registerNamespace('ram', self::NS_RAM);
		$xpath->registerNamespace('udt', self::NS_UDT);
	}

	public function specificationId(DOMElement $root): ?string {
		return $this->text('rsm:ExchangedDocumentContext/ram:GuidelineSpecifiedDocumentContextParameter/ram:ID', $root);
	}

	public function counts(DOMXPath $xpath, DOMElement $root): array {
		$settlement = 'rsm:SupplyChainTradeTransaction/ram:ApplicableHeaderTradeSettlement/';
		return [
			'lines' => (int)$xpath->evaluate('count(rsm:SupplyChainTradeTransaction/ram:IncludedSupplyChainTradeLineItem)', $root),
			'allowancesCharges' => (int)$xpath->evaluate("count({$settlement}ram:SpecifiedTradeAllowanceCharge) + count({$settlement}ram:SpecifiedLogisticsServiceCharge)", $root),
			'vatBreakdown' => (int)$xpath->evaluate("count({$settlement}ram:ApplicableTradeTax)", $root),
		];
	}

	protected function read(DOMElement $root): array {
		$doc = $this->elements('rsm:ExchangedDocument', $root)[0] ?? null;
		$tx = $this->elements('rsm:SupplyChainTradeTransaction', $root)[0] ?? null;
		$agreement = $tx === null ? null : ($this->elements('ram:ApplicableHeaderTradeAgreement', $tx)[0] ?? null);
		$delivery = $tx === null ? null : ($this->elements('ram:ApplicableHeaderTradeDelivery', $tx)[0] ?? null);
		$settlement = $tx === null ? null : ($this->elements('ram:ApplicableHeaderTradeSettlement', $tx)[0] ?? null);
		$terms = $settlement === null ? null : ($this->elements('ram:SpecifiedTradePaymentTerms', $settlement)[0] ?? null);
		$currency = $settlement === null ? null : $this->text('ram:InvoiceCurrencyCode', $settlement);

		return [
			'document' => [
				'specificationId' => $this->specificationId($root),
				'number' => $doc === null ? null : $this->text('ram:ID', $doc),
				'typeCode' => $doc === null ? null : $this->text('ram:TypeCode', $doc),
				'issueDate' => $doc === null ? null : $this->date('ram:IssueDateTime', $doc),
				'dueDate' => $terms === null ? null : $this->date('ram:DueDateDateTime', $terms),
				'currency' => $currency,
				'buyerReference' => $agreement === null ? null : $this->text('ram:BuyerReference', $agreement),
				'orderReference' => $agreement === null ? null : $this->text('ram:BuyerOrderReferencedDocument/ram:IssuerAssignedID', $agreement),
				'contractReference' => $agreement === null ? null : $this->text('ram:ContractReferencedDocument/ram:IssuerAssignedID', $agreement),
				'precedingInvoice' => $settlement === null ? null : $this->text('ram:InvoiceReferencedDocument/ram:IssuerAssignedID', $settlement),
				'notes' => $doc === null ? [] : $this->texts('ram:IncludedNote/ram:Content', $doc),
				'paymentTerms' => $terms === null ? null : $this->text('ram:Description', $terms),
				'deliveryDate' => $delivery === null ? null : $this->date('ram:ActualDeliverySupplyChainEvent/ram:OccurrenceDateTime', $delivery),
				'periodStart' => $settlement === null ? null : $this->date('ram:BillingSpecifiedPeriod/ram:StartDateTime', $settlement),
				'periodEnd' => $settlement === null ? null : $this->date('ram:BillingSpecifiedPeriod/ram:EndDateTime', $settlement),
			],
			'seller' => $this->party($agreement === null ? null : ($this->elements('ram:SellerTradeParty', $agreement)[0] ?? null)),
			'buyer' => $this->party($agreement === null ? null : ($this->elements('ram:BuyerTradeParty', $agreement)[0] ?? null)),
			'_deliveryCountry' => $delivery === null ? null : $this->text('ram:ShipToTradeParty/ram:PostalTradeAddress/ram:CountryID', $delivery),
			'_hasTaxRepresentative' => $agreement !== null && $this->elements('ram:SellerTaxRepresentativeTradeParty', $agreement) !== [],
			'_taxRepresentativeVatId' => $agreement === null ? null : $this->text("ram:SellerTaxRepresentativeTradeParty/ram:SpecifiedTaxRegistration/ram:ID[@schemeID='VA']", $agreement),
			'payment' => $this->payment($settlement, $terms),
			'totals' => $this->totals($settlement, $currency),
			'vatBreakdown' => $settlement === null ? [] : array_map(fn (DOMElement $tax) => [
				'category' => $this->text('ram:CategoryCode', $tax),
				'rateBp' => $this->rate('BT-119', $this->text('ram:RateApplicablePercent', $tax)),
				'basisCents' => $this->amount('BT-116', $this->text('ram:BasisAmount', $tax)),
				'taxCents' => $this->amount('BT-117', $this->text('ram:CalculatedAmount', $tax)),
				'exemptionReason' => $this->text('ram:ExemptionReason', $tax),
				'exemptionCode' => $this->text('ram:ExemptionReasonCode', $tax),
			], $this->elements('ram:ApplicableTradeTax', $settlement)),
			'allowancesCharges' => $settlement === null ? [] : $this->allowancesCharges($settlement),
			'lines' => $tx === null ? [] : array_map(fn (DOMElement $line) => [
				'id' => $this->text('ram:AssociatedDocumentLineDocument/ram:LineID', $line),
				'note' => $this->text('ram:AssociatedDocumentLineDocument/ram:IncludedNote/ram:Content', $line),
				'lineStatus' => $this->text('ram:AssociatedDocumentLineDocument/ram:LineStatusReasonCode', $line),
				'name' => $this->text('ram:SpecifiedTradeProduct/ram:Name', $line),
				'quantity' => $this->quantity('BT-129', $this->text('ram:SpecifiedLineTradeDelivery/ram:BilledQuantity', $line)),
				'unitCode' => $this->attribute('ram:SpecifiedLineTradeDelivery/ram:BilledQuantity', 'unitCode', $line),
				'netPrice' => $this->quantity('BT-146', $this->text('ram:SpecifiedLineTradeAgreement/ram:NetPriceProductTradePrice/ram:ChargeAmount', $line)),
				'netAmountCents' => $this->amount('BT-131', $this->text('ram:SpecifiedLineTradeSettlement/ram:SpecifiedTradeSettlementLineMonetarySummation/ram:LineTotalAmount', $line)),
				'vatCategory' => $this->text('ram:SpecifiedLineTradeSettlement/ram:ApplicableTradeTax/ram:CategoryCode', $line),
				'vatRateBp' => $this->rate('BT-152', $this->text('ram:SpecifiedLineTradeSettlement/ram:ApplicableTradeTax/ram:RateApplicablePercent', $line)),
			], $this->elements('ram:IncludedSupplyChainTradeLineItem', $tx)),
		];
	}

	/** @return list<array{charge: bool, amountCents: ?int, reason: ?string, vatCategory: ?string, vatRateBp: ?int}> */
	private function allowancesCharges(DOMElement $settlement): array {
		$result = array_map(fn (DOMElement $ac) => [
			'charge' => $this->isTrue($this->text('ram:ChargeIndicator/udt:Indicator', $ac)),
			'amountCents' => $this->amount('BT-92', $this->text('ram:ActualAmount', $ac)),
			'reason' => $this->text('ram:Reason', $ac),
			'vatCategory' => $this->text('ram:CategoryTradeTax/ram:CategoryCode', $ac),
			'vatRateBp' => $this->rate('BT-96', $this->text('ram:CategoryTradeTax/ram:RateApplicablePercent', $ac)),
		], $this->elements('ram:SpecifiedTradeAllowanceCharge', $settlement));
		foreach ($this->elements('ram:SpecifiedLogisticsServiceCharge', $settlement) as $freight) {
			$result[] = [
				'charge' => true,
				'amountCents' => $this->amount('BT-99', $this->text('ram:AppliedAmount', $freight)),
				'reason' => $this->text('ram:Description', $freight),
				'vatCategory' => $this->text('ram:AppliedTradeTax/ram:CategoryCode', $freight),
				'vatRateBp' => $this->rate('BT-103', $this->text('ram:AppliedTradeTax/ram:RateApplicablePercent', $freight)),
			];
		}
		return $result;
	}

	/** @return array<string, string|bool|null> */
	private function party(?DOMElement $party): array {
		$get = fn (string $query): ?string => $party === null ? null : $this->text($query, $party);
		return [
			'name' => $get('ram:Name'),
			'tradingName' => $get('ram:SpecifiedLegalOrganization/ram:TradingBusinessName'),
			'id' => $get('ram:ID') ?? $get('ram:GlobalID'),
			'legalId' => $get('ram:SpecifiedLegalOrganization/ram:ID'),
			'vatId' => $get("ram:SpecifiedTaxRegistration/ram:ID[@schemeID='VA']"),
			'taxNumber' => $get("ram:SpecifiedTaxRegistration/ram:ID[@schemeID='FC']"),
			'electronicAddress' => $get('ram:URIUniversalCommunication/ram:URIID'),
			'street' => $get('ram:PostalTradeAddress/ram:LineOne'),
			'addressLine2' => $get('ram:PostalTradeAddress/ram:LineTwo'),
			'postalCode' => $get('ram:PostalTradeAddress/ram:PostcodeCode'),
			'city' => $get('ram:PostalTradeAddress/ram:CityName'),
			'country' => $get('ram:PostalTradeAddress/ram:CountryID'),
			'contactName' => $get('ram:DefinedTradeContact/ram:PersonName') ?? $get('ram:DefinedTradeContact/ram:DepartmentName'),
			'contactPhone' => $get('ram:DefinedTradeContact/ram:TelephoneUniversalCommunication/ram:CompleteNumber'),
			'contactEmail' => $get('ram:DefinedTradeContact/ram:EmailURIUniversalCommunication/ram:URIID'),
			'hasAddress' => $party !== null && $this->elements('ram:PostalTradeAddress', $party) !== [],
		];
	}

	/** @return array<string, ?string> */
	private function payment(?DOMElement $settlement, ?DOMElement $terms): array {
		$means = $settlement === null ? null : ($this->elements('ram:SpecifiedTradeSettlementPaymentMeans', $settlement)[0] ?? null);
		$get = fn (string $query): ?string => $means === null ? null : $this->text($query, $means);
		return [
			'meansCode' => $get('ram:TypeCode'),
			'remittanceInformation' => $settlement === null ? null : $this->text('ram:PaymentReference', $settlement),
			'iban' => $get('ram:PayeePartyCreditorFinancialAccount/ram:IBANID') ?? $get('ram:PayeePartyCreditorFinancialAccount/ram:ProprietaryID'),
			'accountName' => $get('ram:PayeePartyCreditorFinancialAccount/ram:AccountName'),
			'bic' => $get('ram:PayeeSpecifiedCreditorFinancialInstitution/ram:BICID'),
			'mandateReference' => $terms === null ? null : $this->text('ram:DirectDebitMandateID', $terms),
			'creditorId' => $settlement === null ? null : $this->text('ram:CreditorReferenceID', $settlement),
			'debitedAccount' => $get('ram:PayerPartyDebtorFinancialAccount/ram:IBANID'),
		];
	}

	/** @return array<string, ?int> */
	private function totals(?DOMElement $settlement, ?string $currency): array {
		$sum = $settlement === null ? null : ($this->elements('ram:SpecifiedTradeSettlementHeaderMonetarySummation', $settlement)[0] ?? null);
		$get = fn (string $term, string $query): ?int => $sum === null ? null : $this->amount($term, $this->text($query, $sum));
		// BT-110 is the tax total in invoice currency; a second element may carry the accounting currency (BT-111).
		$taxTotal = null;
		if ($sum !== null) {
			$candidates = $this->elements('ram:TaxTotalAmount', $sum);
			foreach ($candidates as $candidate) {
				if ($currency === null || !$candidate->hasAttribute('currencyID') || $candidate->getAttribute('currencyID') === $currency) {
					$taxTotal = $candidate;
					break;
				}
			}
		}
		return [
			'lineTotalCents' => $get('BT-106', 'ram:LineTotalAmount'),
			'allowanceTotalCents' => $get('BT-107', 'ram:AllowanceTotalAmount'),
			'chargeTotalCents' => $get('BT-108', 'ram:ChargeTotalAmount'),
			'taxBasisTotalCents' => $get('BT-109', 'ram:TaxBasisTotalAmount'),
			'taxTotalCents' => $taxTotal === null ? null : $this->amount('BT-110', trim($taxTotal->textContent)),
			'grandTotalCents' => $get('BT-112', 'ram:GrandTotalAmount'),
			'prepaidCents' => $get('BT-113', 'ram:TotalPrepaidAmount'),
			'roundingCents' => $get('BT-114', 'ram:RoundingAmount'),
			'duePayableCents' => $get('BT-115', 'ram:DuePayableAmount'),
		];
	}

	private function date(string $query, DOMElement $context): ?string {
		$element = $this->elements($query . '/udt:DateTimeString', $context)[0] ?? null;
		if ($element === null) {
			return null;
		}
		$raw = trim($element->textContent);
		if ($raw === '') {
			return null;
		}
		$format = $element->getAttribute('format');
		if (($format === '' || $format === '102') && preg_match('/^(\d{4})(\d{2})(\d{2})$/', $raw, $m) === 1) {
			return $m[1] . '-' . $m[2] . '-' . $m[3];
		}
		return $raw;
	}
}

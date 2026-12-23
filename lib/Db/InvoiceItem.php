<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use JsonSerializable;
use OCP\AppFramework\Db\Entity;
use OCP\DB\Types;

/**
 * @method int getInvoiceId()
 * @method void setInvoiceId(int $invoiceId)
 * @method ?int getProductId()
 * @method void setProductId(?int $productId)
 * @method string getName()
 * @method void setName(string $name)
 * @method ?string getDescription()
 * @method void setDescription(?string $description)
 * @method string getQuantity()
 * @method void setQuantity(string $quantity)
 * @method string getUnitCode()
 * @method void setUnitCode(string $unitCode)
 * @method ?string getUnitLabel()
 * @method void setUnitLabel(?string $unitLabel)
 * @method int getUnitPriceE4()
 * @method void setUnitPriceE4(int $unitPriceE4)
 * @method int getTaxRateBp()
 * @method void setTaxRateBp(int $taxRateBp)
 * @method int getLineTotalCents()
 * @method void setLineTotalCents(int $lineTotalCents)
 * @method int getSortOrder()
 * @method void setSortOrder(int $sortOrder)
 * @method ?int getAdvanceInvoiceId()
 * @method void setAdvanceInvoiceId(?int $advanceInvoiceId)
 * @method ?string getAdvanceNumber()
 * @method void setAdvanceNumber(?string $advanceNumber)
 * @method ?\DateTime getAdvanceDate()
 * @method void setAdvanceDate(?\DateTime $advanceDate)
 */
class InvoiceItem extends Entity implements JsonSerializable {
	// UN/ECE Recommendation 20 unit codes used in EN16931.
	public const UNIT_PIECE = 'C62';  // Stück / one
	public const UNIT_HOUR = 'HUR';   // Stunde
	public const UNIT_DAY = 'DAY';    // Tag
	public const UNIT_MONTH = 'MON';  // Monat
	public const UNIT_KILOGRAM = 'KGM'; // kg
	public const UNIT_LUMP_SUM = 'LS'; // Pauschal
	// Further UN/ECE Rec. 20 codes (EN16931-valid) for common consumption units (#146).
	public const UNIT_KWH = 'KWH';    // Kilowattstunde
	public const UNIT_LITRE = 'LTR';  // Liter
	public const UNIT_METRE = 'MTR';  // Meter
	public const UNIT_KILOMETRE = 'KMT'; // Kilometer
	public const UNIT_SQUARE_METRE = 'MTK'; // Quadratmeter
	public const UNIT_GRAM = 'GRM';   // Gramm
	public const UNIT_TONNE = 'TNE';  // Tonne

	public const UNIT_CODES = [
		self::UNIT_PIECE,
		self::UNIT_HOUR,
		self::UNIT_DAY,
		self::UNIT_MONTH,
		self::UNIT_KILOGRAM,
		self::UNIT_LUMP_SUM,
		self::UNIT_KWH,
		self::UNIT_LITRE,
		self::UNIT_METRE,
		self::UNIT_KILOMETRE,
		self::UNIT_SQUARE_METRE,
		self::UNIT_GRAM,
		self::UNIT_TONNE,
	];

	protected ?int $invoiceId = null;
	protected ?int $productId = null;
	protected ?string $name = null;
	protected ?string $description = null;
	/** Decimal string (e.g. "2.500") — line_total_cents stays the authoritative money value. */
	protected ?string $quantity = null;
	protected ?string $unitCode = null;
	/** Optional free-text unit name for display (PDF/editor); XML uses C62 when set (#153). */
	protected ?string $unitLabel = null;
	/** Unit net price in ten-thousandths of a euro (1/10000 €, 4 decimals, #147). */
	protected ?int $unitPriceE4 = null;
	/**
	 * Deprecated legacy unit price in cents (#147). The DB column still exists
	 * (backfilled into unit_price_e4), so the mapper must be able to hydrate it;
	 * unused otherwise and dropped together with the column in a later release.
	 */
	protected ?int $unitPriceCents = null;
	protected ?int $taxRateBp = null;
	protected ?int $lineTotalCents = null;
	protected ?int $sortOrder = null;
	/** Set on lines of a final invoice that deduct an advance, with its number and date for BG-3. */
	protected ?int $advanceInvoiceId = null;
	protected ?string $advanceNumber = null;
	protected ?\DateTime $advanceDate = null;

	public function __construct() {
		$this->addType('invoiceId', Types::INTEGER);
		$this->addType('productId', Types::INTEGER);
		$this->addType('name', Types::STRING);
		$this->addType('description', Types::TEXT);
		$this->addType('quantity', Types::DECIMAL);
		$this->addType('unitCode', Types::STRING);
		$this->addType('unitLabel', Types::STRING);
		$this->addType('unitPriceE4', Types::INTEGER);
		$this->addType('unitPriceCents', Types::INTEGER);
		$this->addType('taxRateBp', Types::INTEGER);
		$this->addType('lineTotalCents', Types::INTEGER);
		$this->addType('sortOrder', Types::INTEGER);
		$this->addType('advanceInvoiceId', Types::INTEGER);
		$this->addType('advanceNumber', Types::STRING);
		$this->addType('advanceDate', Types::DATE);
	}

	public function jsonSerialize(): array {
		return [
			'id' => $this->getId(),
			'invoiceId' => $this->getInvoiceId(),
			'productId' => $this->getProductId(),
			'name' => $this->getName(),
			'description' => $this->getDescription(),
			'quantity' => $this->getQuantity(),
			'unitCode' => $this->getUnitCode(),
			'unitLabel' => $this->getUnitLabel(),
			'unitPriceE4' => $this->getUnitPriceE4(),
			'taxRateBp' => $this->getTaxRateBp(),
			'lineTotalCents' => $this->getLineTotalCents(),
			'sortOrder' => $this->getSortOrder(),
			'advanceInvoiceId' => $this->getAdvanceInvoiceId(),
		];
	}
}

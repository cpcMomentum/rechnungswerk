<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Mcp;

use OCA\Rechnungswerk\Mcp\Core\ToolProvider;
use OCA\Rechnungswerk\Mcp\Tools\AttachInvoiceAttachmentFromFiles;
use OCA\Rechnungswerk\Mcp\Tools\CancelInvoice;
use OCA\Rechnungswerk\Mcp\Tools\CommitInvoice;
use OCA\Rechnungswerk\Mcp\Tools\CreateCustomer;
use OCA\Rechnungswerk\Mcp\Tools\CreateInvoiceDraft;
use OCA\Rechnungswerk\Mcp\Tools\GetCustomer;
use OCA\Rechnungswerk\Mcp\Tools\GetInvoice;
use OCA\Rechnungswerk\Mcp\Tools\ListInvoiceAttachments;
use OCA\Rechnungswerk\Mcp\Tools\ListCustomers;
use OCA\Rechnungswerk\Mcp\Tools\ListInvoices;
use OCA\Rechnungswerk\Mcp\Tools\ListOpenItems;
use OCA\Rechnungswerk\Mcp\Tools\ListProducts;
use OCA\Rechnungswerk\Mcp\Tools\MarkInvoicePaid;
use OCA\Rechnungswerk\Mcp\Tools\RemoveInvoiceAttachment;
use OCA\Rechnungswerk\Mcp\Tools\SendInvoice;
use OCA\Rechnungswerk\Mcp\Tools\UpdateInvoiceDraft;
use OCA\Rechnungswerk\Mcp\Tools\UploadInvoiceAttachment;

/** Bewusst ohne Löschen von Belegen und Angeboten, ohne Kundenänderung/-löschung und Produktpflege, Einstellungen und Berechtigungen. */
class RechnungsWerkTools implements ToolProvider {

	public function __construct(
		private ListInvoices $listInvoices,
		private GetInvoice $getInvoice,
		private ListOpenItems $listOpenItems,
		private ListCustomers $listCustomers,
		private GetCustomer $getCustomer,
		private CreateCustomer $createCustomer,
		private ListProducts $listProducts,
		private CreateInvoiceDraft $createInvoiceDraft,
		private UpdateInvoiceDraft $updateInvoiceDraft,
		private CommitInvoice $commitInvoice,
		private CancelInvoice $cancelInvoice,
		private SendInvoice $sendInvoice,
		private MarkInvoicePaid $markInvoicePaid,
		private ListInvoiceAttachments $listInvoiceAttachments,
		private UploadInvoiceAttachment $uploadInvoiceAttachment,
		private RemoveInvoiceAttachment $removeInvoiceAttachment,
		private AttachInvoiceAttachmentFromFiles $attachInvoiceAttachmentFromFiles,
	) {
	}

	public function tools(): iterable {
		return [
			$this->listInvoices,
			$this->getInvoice,
			$this->listOpenItems,
			$this->listCustomers,
			$this->getCustomer,
			$this->createCustomer,
			$this->listProducts,
			$this->createInvoiceDraft,
			$this->updateInvoiceDraft,
			$this->commitInvoice,
			$this->cancelInvoice,
			$this->sendInvoice,
			$this->markInvoicePaid,
			$this->listInvoiceAttachments,
			$this->uploadInvoiceAttachment,
			$this->removeInvoiceAttachment,
			$this->attachInvoiceAttachmentFromFiles,
		];
	}
}

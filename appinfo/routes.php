<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

return [
	'routes' => [
		['name' => 'page#index', 'url' => '/', 'verb' => 'GET'],

		// Invoices
		['name' => 'invoice#index',   'url' => '/api/v1/invoices',             'verb' => 'GET'],
		// Muss vor {id} stehen, sonst frisst {id} den Pfad.
		['name' => 'invoice#openSummary', 'url' => '/api/v1/invoices/open-summary', 'verb' => 'GET'],
		['name' => 'invoice#show',    'url' => '/api/v1/invoices/{id}',        'verb' => 'GET'],
		['name' => 'invoice#create',  'url' => '/api/v1/invoices',             'verb' => 'POST'],
		['name' => 'invoice#update',  'url' => '/api/v1/invoices/{id}',        'verb' => 'PATCH'],
		['name' => 'invoice#destroy', 'url' => '/api/v1/invoices/{id}',        'verb' => 'DELETE'],
		['name' => 'invoice#commit',  'url' => '/api/v1/invoices/{id}/commit', 'verb' => 'POST'],
		['name' => 'invoice#cancel',  'url' => '/api/v1/invoices/{id}/cancel', 'verb' => 'POST'],
		['name' => 'invoice#duplicate', 'url' => '/api/v1/invoices/{id}/duplicate', 'verb' => 'POST'],
		['name' => 'invoice#markPaid',   'url' => '/api/v1/invoices/{id}/pay',   'verb' => 'POST'],
		['name' => 'invoice#markUnpaid', 'url' => '/api/v1/invoices/{id}/unpay', 'verb' => 'POST'],
		['name' => 'invoice#download', 'url' => '/api/v1/invoices/{id}/pdf',   'verb' => 'GET'],
		['name' => 'invoice#preview', 'url' => '/api/v1/invoices/{id}/preview', 'verb' => 'GET'],
		['name' => 'invoice#send',    'url' => '/api/v1/invoices/{id}/send',  'verb' => 'POST'],
		['name' => 'invoice#sendToDatev', 'url' => '/api/v1/invoices/{id}/datev', 'verb' => 'POST'],

		// Quotes (#111) — third document type on the invoice table, own list
		['name' => 'quote#index',     'url' => '/api/v1/quotes',                'verb' => 'GET'],
		['name' => 'quote#show',      'url' => '/api/v1/quotes/{id}',           'verb' => 'GET'],
		['name' => 'quote#create',    'url' => '/api/v1/quotes',                'verb' => 'POST'],
		['name' => 'quote#update',    'url' => '/api/v1/quotes/{id}',           'verb' => 'PATCH'],
		['name' => 'quote#destroy',   'url' => '/api/v1/quotes/{id}',           'verb' => 'DELETE'],
		['name' => 'quote#commit',    'url' => '/api/v1/quotes/{id}/commit',    'verb' => 'POST'],
		['name' => 'quote#accept',    'url' => '/api/v1/quotes/{id}/accept',    'verb' => 'POST'],
		['name' => 'quote#reject',    'url' => '/api/v1/quotes/{id}/reject',    'verb' => 'POST'],
		['name' => 'quote#convert',   'url' => '/api/v1/quotes/{id}/convert',   'verb' => 'POST'],
		['name' => 'quote#revise',    'url' => '/api/v1/quotes/{id}/revise',    'verb' => 'POST'],
		['name' => 'quote#download',  'url' => '/api/v1/quotes/{id}/pdf',       'verb' => 'GET'],
		['name' => 'quote#preview',   'url' => '/api/v1/quotes/{id}/preview',   'verb' => 'GET'],
		['name' => 'quote#send',      'url' => '/api/v1/quotes/{id}/send',      'verb' => 'POST'],

		// Aufträge mit Abschlagsrechnungen, nur Sitzung
		['name' => 'order#index',         'url' => '/api/v1/orders',               'verb' => 'GET'],
		['name' => 'order#create',        'url' => '/api/v1/orders',               'verb' => 'POST'],
		['name' => 'order#show',          'url' => '/api/v1/orders/{id}',          'verb' => 'GET'],
		['name' => 'order#update',        'url' => '/api/v1/orders/{id}',          'verb' => 'PATCH'],
		['name' => 'order#destroy',       'url' => '/api/v1/orders/{id}',          'verb' => 'DELETE'],
		['name' => 'order#createAdvance', 'url' => '/api/v1/orders/{id}/advances', 'verb' => 'POST'],
		['name' => 'order#createFinal',   'url' => '/api/v1/orders/{id}/final',    'verb' => 'POST'],

		// Serienrechnungen (Sitzung oder API-Schlüssel mit recurring:*)
		['name' => 'recurring#index',    'url' => '/api/v1/recurring',              'verb' => 'GET'],
		['name' => 'recurring#create',   'url' => '/api/v1/recurring',              'verb' => 'POST'],
		['name' => 'recurring#show',     'url' => '/api/v1/recurring/{id}',         'verb' => 'GET'],
		['name' => 'recurring#update',   'url' => '/api/v1/recurring/{id}',         'verb' => 'PATCH'],
		['name' => 'recurring#destroy',  'url' => '/api/v1/recurring/{id}',         'verb' => 'DELETE'],
		['name' => 'recurring#pause',    'url' => '/api/v1/recurring/{id}/pause',   'verb' => 'POST'],
		['name' => 'recurring#resume',   'url' => '/api/v1/recurring/{id}/resume',  'verb' => 'POST'],
		['name' => 'recurring#end',      'url' => '/api/v1/recurring/{id}/end',     'verb' => 'POST'],
		['name' => 'recurring#preview',  'url' => '/api/v1/recurring/{id}/preview', 'verb' => 'GET'],
		['name' => 'recurring#runs',     'url' => '/api/v1/recurring/{id}/runs',    'verb' => 'GET'],

		// Anhänge für den Kundenversand — nur mit Sitzung, kein Maschinenzugang.
		// Löschen per ?name=: Endungen wie .png würden sonst von statische-Datei-Regeln abgefangen.
		['name' => 'attachment#indexInvoice',   'url' => '/api/v1/invoices/{id}/attachments', 'verb' => 'GET'],
		['name' => 'attachment#uploadInvoice',  'url' => '/api/v1/invoices/{id}/attachments', 'verb' => 'POST'],
		['name' => 'attachment#destroyInvoice', 'url' => '/api/v1/invoices/{id}/attachments', 'verb' => 'DELETE'],
		['name' => 'attachment#indexQuote',     'url' => '/api/v1/quotes/{id}/attachments',   'verb' => 'GET'],
		['name' => 'attachment#uploadQuote',    'url' => '/api/v1/quotes/{id}/attachments',   'verb' => 'POST'],
		['name' => 'attachment#destroyQuote',   'url' => '/api/v1/quotes/{id}/attachments',   'verb' => 'DELETE'],
		['name' => 'attachment#indexRecurring',   'url' => '/api/v1/recurring/{id}/attachments', 'verb' => 'GET'],
		['name' => 'attachment#uploadRecurring',  'url' => '/api/v1/recurring/{id}/attachments', 'verb' => 'POST'],
		['name' => 'attachment#destroyRecurring', 'url' => '/api/v1/recurring/{id}/attachments', 'verb' => 'DELETE'],

		// E-Rechnungen prüfen: eigene festgeschriebene Rechnung oder hochgeladene fremde E-Rechnung, nur Sitzung
		['name' => 'e_invoice_check#check',        'url' => '/api/v1/einvoice-check',            'verb' => 'POST'],
		['name' => 'e_invoice_check#checkInvoice', 'url' => '/api/v1/invoices/{id}/einvoice-check', 'verb' => 'GET'],

		// Umsatzbericht (Jahr/Quartal/Monat/Woche), Anzeige und Export
		['name' => 'report#show', 'url' => '/api/v1/reports',     'verb' => 'GET'],
		['name' => 'report#csv',  'url' => '/api/v1/reports/csv', 'verb' => 'GET'],
		['name' => 'report#pdf',  'url' => '/api/v1/reports/pdf', 'verb' => 'GET'],

		// Products
		['name' => 'product#index',   'url' => '/api/v1/products',      'verb' => 'GET'],
		['name' => 'product#show',    'url' => '/api/v1/products/{id}', 'verb' => 'GET'],
		['name' => 'product#create',  'url' => '/api/v1/products',      'verb' => 'POST'],
		['name' => 'product#update',  'url' => '/api/v1/products/{id}', 'verb' => 'PATCH'],
		['name' => 'product#destroy', 'url' => '/api/v1/products/{id}', 'verb' => 'DELETE'],

		// Text snippets (#126/#141)
		['name' => 'text_snippet#index',   'url' => '/api/v1/text-snippets',      'verb' => 'GET'],
		['name' => 'text_snippet#show',    'url' => '/api/v1/text-snippets/{id}', 'verb' => 'GET'],
		['name' => 'text_snippet#create',  'url' => '/api/v1/text-snippets',      'verb' => 'POST'],
		['name' => 'text_snippet#update',  'url' => '/api/v1/text-snippets/{id}', 'verb' => 'PATCH'],
		['name' => 'text_snippet#destroy', 'url' => '/api/v1/text-snippets/{id}', 'verb' => 'DELETE'],

		// Customers
		['name' => 'customer#index',    'url' => '/api/v1/customers',               'verb' => 'GET'],
		['name' => 'customer#show',     'url' => '/api/v1/customers/{id}',          'verb' => 'GET'],
		['name' => 'customer#invoices', 'url' => '/api/v1/customers/{id}/invoices', 'verb' => 'GET'],
		['name' => 'customer#create',   'url' => '/api/v1/customers',               'verb' => 'POST'],
		['name' => 'customer#update',   'url' => '/api/v1/customers/{id}',          'verb' => 'PATCH'],
		['name' => 'customer#destroy',  'url' => '/api/v1/customers/{id}',          'verb' => 'DELETE'],

		// SEPA-Mandate (Sitzung oder API-Schlüssel mit mandates:*)
		['name' => 'mandate#index',  'url' => '/api/v1/mandates',              'verb' => 'GET'],
		['name' => 'mandate#show',   'url' => '/api/v1/mandates/{id}',         'verb' => 'GET'],
		['name' => 'mandate#create', 'url' => '/api/v1/mandates',              'verb' => 'POST'],
		['name' => 'mandate#revoke', 'url' => '/api/v1/mandates/{id}/revoke',  'verb' => 'POST'],
		['name' => 'sepa_batch#due',     'url' => '/api/v1/direct-debits/due',          'verb' => 'GET'],
		['name' => 'sepa_batch#index',   'url' => '/api/v1/sepa-batches',               'verb' => 'GET'],
		['name' => 'sepa_batch#create',  'url' => '/api/v1/sepa-batches',               'verb' => 'POST'],
		['name' => 'sepa_batch#show',    'url' => '/api/v1/sepa-batches/{id}',          'verb' => 'GET'],
		['name' => 'sepa_batch#xml',     'url' => '/api/v1/sepa-batches/{id}/xml',      'verb' => 'GET'],
		['name' => 'sepa_batch#submit',  'url' => '/api/v1/sepa-batches/{id}/submit',   'verb' => 'POST'],
		['name' => 'sepa_batch#discard', 'url' => '/api/v1/sepa-batches/{id}/discard',  'verb' => 'POST'],
		['name' => 'sepa_batch#returnDebit', 'url' => '/api/v1/invoices/{id}/debit-return', 'verb' => 'POST'],

		// KI-Zugriff über MCP (WerkPlus rw_mcp). Bearer-Token statt Sitzung.
		['name' => 'mcp#handle', 'url' => '/mcp', 'verb' => 'POST'],
		['name' => 'mcp#methodNotAllowed', 'url' => '/mcp', 'verb' => 'GET'],
		['name' => 'mcp#methodNotAllowed', 'url' => '/mcp', 'verb' => 'DELETE', 'postfix' => 'delete'],
		['name' => 'mcpMetadata#protectedResource', 'url' => '/mcp/oauth-protected-resource', 'verb' => 'GET'],
		['name' => 'mcpSettings#show', 'url' => '/api/v1/settings/mcp', 'verb' => 'GET'],
		['name' => 'mcpSettings#update', 'url' => '/api/v1/settings/mcp', 'verb' => 'PUT'],
		['name' => 'mcpSettings#block', 'url' => '/api/v1/settings/mcp/accesses/{id}/block', 'verb' => 'POST'],
		['name' => 'mcpSettings#unblock', 'url' => '/api/v1/settings/mcp/accesses/{id}/unblock', 'verb' => 'POST'],
		['name' => 'mcpKey#index', 'url' => '/api/v1/mcp/keys', 'verb' => 'GET'],
		['name' => 'mcpKey#create', 'url' => '/api/v1/mcp/keys', 'verb' => 'POST'],
		['name' => 'mcpKey#destroy', 'url' => '/api/v1/mcp/keys/{id}', 'verb' => 'DELETE'],

		['name' => 'company#index', 'url' => '/api/v1/companies', 'verb' => 'GET'],
		['name' => 'company#create', 'url' => '/api/v1/companies', 'verb' => 'POST'],
		['name' => 'company#archive', 'url' => '/api/v1/companies/{id}/archive', 'verb' => 'PUT'],

		// Settings (central company config)
		['name' => 'settings#show', 'url' => '/api/v1/settings', 'verb' => 'GET'],
		['name' => 'settings#save', 'url' => '/api/v1/settings', 'verb' => 'PUT'],
		['name' => 'settings#getLogo',    'url' => '/api/v1/settings/logo', 'verb' => 'GET'],
		['name' => 'settings#setLogo',    'url' => '/api/v1/settings/logo', 'verb' => 'PUT'],
		['name' => 'settings#deleteLogo', 'url' => '/api/v1/settings/logo', 'verb' => 'DELETE'],
		['name' => 'settings#setArchiveFolder',    'url' => '/api/v1/settings/archive-folder', 'verb' => 'PUT'],
		['name' => 'settings#deleteArchiveFolder', 'url' => '/api/v1/settings/archive-folder', 'verb' => 'DELETE'],

		// Contacts (recipient picker)
		['name' => 'contact#search', 'url' => '/api/v1/contacts/search', 'verb' => 'GET'],
		// Current user's seller-contact defaults (from NC account)
		['name' => 'contact#me', 'url' => '/api/v1/me', 'verb' => 'GET'],
		// Current user's personal seller-contact default (#47)
		['name' => 'contact#getMyContact', 'url' => '/api/v1/me/contact', 'verb' => 'GET'],
		['name' => 'contact#saveMyContact', 'url' => '/api/v1/me/contact', 'verb' => 'PUT'],

		// Laenderliste fuer die Auswahlfelder (#167)
		['name' => 'country#index', 'url' => '/api/v1/countries', 'verb' => 'GET'],

		['name' => 'audit#index',    'url' => '/api/v1/audit',                'verb' => 'GET'],
		['name' => 'audit#document', 'url' => '/api/v1/audit/documents/{id}', 'verb' => 'GET'],

		// „Was ist neu?"-Fenster (#308)
		['name' => 'whatsNew#index', 'url' => '/api/v1/whatsnew',      'verb' => 'GET'],
		['name' => 'whatsNew#all',   'url' => '/api/v1/whatsnew/all',  'verb' => 'GET'],
		['name' => 'whatsNew#seen',  'url' => '/api/v1/whatsnew/seen', 'verb' => 'POST'],

		// Access control / app admin
		['name' => 'admin#permissionInfo',     'url' => '/api/v1/permission-info',     'verb' => 'GET'],
		['name' => 'admin#getPermissions',     'url' => '/api/v1/permissions',         'verb' => 'GET'],
		['name' => 'admin#updatePermissions',  'url' => '/api/v1/permissions',         'verb' => 'PUT'],
		['name' => 'admin#searchPrincipals',   'url' => '/api/v1/principals/search',   'verb' => 'GET'],
		['name' => 'admin#testSmtp',           'url' => '/api/v1/smtp/test',           'verb' => 'POST'],

		// API-Schluessel fuer Maschinenzugang
		['name' => 'api_key#index',   'url' => '/api/v1/api-keys',      'verb' => 'GET'],
		['name' => 'api_key#create',  'url' => '/api/v1/api-keys',      'verb' => 'POST'],
		['name' => 'api_key#destroy', 'url' => '/api/v1/api-keys/{id}', 'verb' => 'DELETE'],

		// WerkPlus-Lizenz (entitlement-v1)
		['name' => 'license#show',     'url' => '/api/v1/license',         'verb' => 'GET'],
		['name' => 'license#activate', 'url' => '/api/v1/license',         'verb' => 'PUT'],
		['name' => 'license#trial',    'url' => '/api/v1/license/trial',   'verb' => 'POST'],
		['name' => 'license#refresh',  'url' => '/api/v1/license/refresh', 'verb' => 'POST'],
		['name' => 'license#destroy',  'url' => '/api/v1/license',         'verb' => 'DELETE'],
	],
];

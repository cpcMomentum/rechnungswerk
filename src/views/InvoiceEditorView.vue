<template>
	<div class="rw-view rw-view--narrow">
		<div class="rw-editor-head">
			<NcBreadcrumbs>
				<NcBreadcrumb :name="isOrder ? t('rechnungswerk', 'Aufträge') : isRecurring ? t('rechnungswerk', 'Serienrechnungen') : isQuote ? t('rechnungswerk', 'Angebote') : t('rechnungswerk', 'Rechnungen')" :to="{ name: listRoute }" />
				<NcBreadcrumb :name="headerTitle" />
			</NcBreadcrumbs>
			<span v-if="invoice && !isOrder" class="rw-status-group">
				<span class="rw-status-tag">
					<component :is="statusIcon(invoice.status)" :size="18" :class="['rw-sicon', `rw-sicon--${invoice.status}`]" />
					{{ statusLabel }}
				</span>
				<span v-if="!isQuote && invoice.invoiceType !== 'invoice'" v-tooltip="typeTooltip" class="rw-pill">{{ typeLabel }}</span>
				<span v-if="invoice.billingKind" class="rw-pill">{{ invoice.billingKind === 'final' ? t('rechnungswerk', 'Schlussrechnung') : t('rechnungswerk', 'Abschlag') }}</span>
				<span v-if="isQuote && invoice.relatedQuoteNumber" class="rw-pill">{{ t('rechnungswerk', 'Revision von {number}', { number: invoice.relatedQuoteNumber }) }}</span>
				<span v-if="invoice.datevStatus && datevStatusLabel" class="rw-status-tag" :title="t('rechnungswerk', 'DATEV-Übergabe')">
					<component :is="datevIcon(invoice.datevStatus)" :size="18" :class="['rw-sicon', `rw-sicon--datev-${invoice.datevStatus}`]" />
					{{ datevStatusLabel }}
				</span>
			</span>
		</div>

		<NcNoteCard v-if="error" type="error" :text="error" />
		<NcNoteCard v-if="notice" type="success" :text="notice" />
		<NcNoteCard v-if="orderLocked" type="info"
			:text="t('rechnungswerk', 'Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<NcNoteCard v-if="advanceLocked" type="info"
			:text="t('rechnungswerk', 'Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<NcNoteCard v-if="openAdvances.length > 0" type="warning" data-test="open-advances">
			{{ t('rechnungswerk', 'Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.', { list: openAdvances.join(', ') }, undefined, { escape: false }) }}
		</NcNoteCard>
		<NcNoteCard v-else-if="overpaid" type="warning"
			:text="roundingExceedsRest
				? t('rechnungswerk', 'Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.')
				: t('rechnungswerk', 'Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.')" />
		<NcNoteCard v-if="readonly && !recurringLocked && !orderLocked" type="info"
			:text="isOrder
				? t('rechnungswerk', 'Du hast keine Berechtigung, diesen Auftrag zu ändern.')
				: isRecurring
				? recurring?.status === 'ended'
					? t('rechnungswerk', 'Diese Serie ist beendet und kann nicht mehr geändert werden.')
					: t('rechnungswerk', 'Du hast keine Berechtigung, diese Serie zu ändern.')
				: isQuote
					? t('rechnungswerk', 'Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.')
					: t('rechnungswerk', 'Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.')" />
		<NcNoteCard v-if="companyLock === 'archived'" type="warning"
			:text="t('rechnungswerk', 'Diese Firma ist archiviert. Neue Belege sind nicht möglich.')" />
		<NcNoteCard v-else-if="companyLock === 'werkplus'" type="info"
			:text="t('rechnungswerk', 'Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<NcNoteCard v-if="recurringLocked" type="info"
			:text="t('rechnungswerk', 'Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.')">
			<template #actions>
				<WerkPlusUnlockLink />
			</template>
		</NcNoteCard>
		<!-- Nachgezogener Beleg (#181, Schritt 3). Das gehört sichtbar an die Rechnung:
		     der Beleg stimmt inhaltlich, ist im Aussehen aber der heutige Stand und
		     nicht das, was der Kunde damals bekommen hat. Ohne den Hinweis
		     verspräche die Ablage für den Bestand mehr, als sie halten kann. -->
		<NcNoteCard v-if="!isQuote && invoice?.documentBackfilled" type="info"
			:text="t('rechnungswerk', 'Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.')" />
		<NcNoteCard v-if="!isRecurring && invoice?.recurringId != null" type="info">
			{{ t('rechnungswerk', 'Diese Rechnung wurde aus einer Serie erzeugt.') }}
			<router-link class="rw-doc-link" :to="{ name: 'recurring-detail', params: { id: String(invoice.recurringId) } }">
				{{ t('rechnungswerk', 'Serie öffnen') }}
			</router-link>
		</NcNoteCard>
		<NcNoteCard v-if="!isOrder && invoice?.orderId != null" type="info">
			{{ isAdvance && !readonly
				? t('rechnungswerk', 'Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.', { title: invoice.orderTitle ?? '' }, undefined, { escape: false })
				: isFinal && !readonly
				? t('rechnungswerk', 'Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.', { title: invoice.orderTitle ?? '' }, undefined, { escape: false })
				: t('rechnungswerk', 'Diese Rechnung gehört zum Auftrag „{title}“.', { title: invoice.orderTitle ?? '' }, undefined, { escape: false }) }}
			<router-link class="rw-doc-link" :to="{ name: 'order-detail', params: { id: String(invoice.orderId) } }">
				{{ t('rechnungswerk', 'Auftrag öffnen') }}
			</router-link>
		</NcNoteCard>
		<NcNoteCard v-if="automationFailure" type="warning" data-test="automation-failure" :text="automationFailureText" />

		<section v-if="sender" class="rw-section" data-test="sender">
			<h3>{{ t('rechnungswerk', 'Absender') }}</h3>
			<CompanyBadge :company="sender" :detail="senderDetail" />
			<p v-if="isNewDocument && recurringFromInvoiceId === null" class="rw-hint">{{ t('rechnungswerk', 'Die Firma wechselst du oben in der Navigation.') }}</p>
		</section>

		<!-- Kopfdaten -->
		<section v-if="!isRecurring" class="rw-section">
			<h3>{{ isOrder ? t('rechnungswerk', 'Auftragsdaten') : isQuote ? t('rechnungswerk', 'Angebotsdaten') : t('rechnungswerk', 'Rechnungsdaten') }}</h3>
			<div v-if="isOrder" class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Bezeichnung des Auftrags') }}</span>
					<input v-model="orderTitle" class="rw-input" type="text" maxlength="255" data-test="order-title" :readonly="readonly"
						:placeholder="t('rechnungswerk', 'z. B. Dachausbau Einfamilienhaus')" /></label>
			</div>
			<div class="rw-form-row">
				<label v-if="!isOrder" class="rw-field invoice-no"><span>{{ isQuote ? t('rechnungswerk', 'Angebotsnummer') : t('rechnungswerk', 'Rechnungsnummer') }}</span>
					<input class="rw-input" type="text" readonly :value="invoice?.number ?? t('rechnungswerk', '(wird vergeben)')" /></label>
				<label class="rw-field"><span>{{ expectsPeriod ? t('rechnungswerk', 'Voraussichtlich ab (optional)') : isQuote ? t('rechnungswerk', 'Geplanter Leistungszeitraum (optional)') : t('rechnungswerk', 'Leistungsdatum /-zeitraum') }}</span>
					<input v-model="form.performancePeriodStart" class="rw-input" type="date" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'bis (optional)') }}</span>
					<input v-model="form.performancePeriodEnd" class="rw-input" type="date" :readonly="readonly" /></label>
			</div>
			<p class="rw-hint">{{ expectsPeriod
				? t('rechnungswerk', 'Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.')
				: isQuote
				? t('rechnungswerk', 'Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.')
				: t('rechnungswerk', 'Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.') }}</p>
			<!-- Open on load when any field has a value (#365); toggling stays manual. -->
			<details class="more" :open="moreOpen" @toggle="moreOpen = ($event.target as HTMLDetailsElement).open">
				<summary>{{ isQuote
					? t('rechnungswerk', 'Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)')
					: t('rechnungswerk', 'Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)') }}</summary>
				<div class="rw-form-row">
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Referenznummer') }}</span>
						<input v-model="form.referenceNumber" class="rw-input" type="text" :readonly="readonly" /></label>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Bestellnummer') }}</span>
						<input v-model="form.orderNumber" class="rw-input" type="text" :readonly="readonly" /></label>
					<!-- Leitweg-ID (BT-10) is an e-invoice field for public buyers; a quote has none. -->
					<label v-if="!isQuote" class="rw-field"><span>{{ t('rechnungswerk', 'Käuferreferenz / Leitweg-ID (BT-10)') }}</span>
						<input v-model="form.buyerReference" class="rw-input" type="text" :readonly="readonly"
							:placeholder="t('rechnungswerk', 'nur für öffentliche Auftraggeber')" /></label>
					<span v-else class="rw-field" aria-hidden="true" />
				</div>
				<div class="rw-form-row">
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Vertragsnummer (BT-12)') }}</span>
						<input v-model="form.contractNumber" class="rw-input" type="text" :readonly="readonly" /></label>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Objekt-/Projektkennung (BT-18)') }}</span>
						<input v-model="form.projectReference" class="rw-input" type="text" :readonly="readonly" /></label>
					<span class="rw-field" aria-hidden="true" />
				</div>
			</details>
		</section>

		<section v-else class="rw-section rw-recurring-schedule">
			<h3>{{ t('rechnungswerk', 'Zeitplan') }}</h3>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Name der Serie') }}</span>
					<input v-model="seriesName" class="rw-input" type="text" maxlength="255" data-test="recurring-name" :readonly="readonly" /></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Intervall') }}</span>
					<select v-model.number="schedule.intervalMonths" class="rw-input" data-test="recurring-interval" :disabled="readonly || hasRuns">
						<option :value="1">{{ t('rechnungswerk', 'monatlich') }}</option>
						<option :value="3">{{ t('rechnungswerk', 'vierteljährlich') }}</option>
						<option :value="6">{{ t('rechnungswerk', 'halbjährlich') }}</option>
						<option :value="12">{{ t('rechnungswerk', 'jährlich') }}</option>
					</select></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Termin am Tag des Monats') }}</span>
					<input v-model.number="schedule.anchorDay" class="rw-input" type="number" min="1" max="31" step="1" data-test="recurring-anchor" :readonly="readonly" :disabled="hasRuns" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Erster Termin') }}</span>
					<input v-model="schedule.startDate" class="rw-input" type="date" data-test="recurring-start" :readonly="readonly" :disabled="hasRuns" @change="syncRecurringAnchorDay" /></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Abrechnung') }}</span>
					<select v-model="schedule.billingMode" class="rw-input" data-test="recurring-billing" :disabled="readonly">
						<option value="advance">{{ t('rechnungswerk', 'im Voraus') }}</option>
						<option value="arrears">{{ t('rechnungswerk', 'im Nachhinein') }}</option>
					</select></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Leistungszeitraum') }}</span>
					<select v-model="schedule.periodType" class="rw-input" data-test="recurring-period-type" :disabled="readonly">
						<option value="calendar">{{ t('rechnungswerk', 'volle Kalendermonate') }}</option>
						<option value="from_run">{{ t('rechnungswerk', 'von Termin zu Termin') }}</option>
					</select></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Ende der Serie') }}</span>
					<select v-model="schedule.endType" class="rw-input" data-test="recurring-end-type" :disabled="readonly">
						<option value="none">{{ t('rechnungswerk', 'nicht beendet') }}</option>
						<option value="count">{{ t('rechnungswerk', 'nach Anzahl') }}</option>
						<option value="date">{{ t('rechnungswerk', 'zu einem Datum') }}</option>
					</select></label>
			</div>
			<div v-if="schedule.endType === 'count'" class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Anzahl der Rechnungen') }}</span>
					<input v-model.number="schedule.endCount" class="rw-input" type="number" min="1" step="1" :readonly="readonly" /></label>
			</div>
			<div v-if="schedule.endType === 'date'" class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Enddatum') }}</span>
					<input v-model="schedule.endDate" class="rw-input" type="date" :readonly="readonly" /></label>
			</div>
			<p class="rw-hint">{{ t('rechnungswerk', 'Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.',
				{ placeholders: '{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}' }) }}</p>
			<NcNoteCard v-if="unknownPlaceholders.length > 0" type="warning"
				:text="t('rechnungswerk', 'Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.',
					{ names: unknownPlaceholders.join(', ') })" />
			<div v-if="recurringPreviewPeriods.length > 0" class="rw-recurring-preview">
				<span>{{ t('rechnungswerk', 'Nächste drei Termine') }}:</span>
				<ol>
					<li v-for="period in recurringPreviewPeriods" :key="period.date">
						{{ t('rechnungswerk', '{date}: Leistungszeitraum {start} bis {end}', {
							date: formatIsoDate(period.date), start: formatIsoDate(period.start), end: formatIsoDate(period.end),
						}) }}
					</li>
				</ol>
			</div>
			<p v-else-if="!recurring" class="rw-hint">{{ t('rechnungswerk', 'Die nächsten drei Termine werden nach dem Speichern gezeigt.') }}</p>
		</section>

		<section v-if="isRecurring" class="rw-section">
			<h3>{{ t('rechnungswerk', 'Festschreiben und Versand') }}</h3>
			<RecurringModeFields
				v-model:mode="schedule.mode"
				v-model:mailSubject="schedule.mailSubject"
				v-model:mailBody="schedule.mailBody"
				:defaultSubject="RECURRING_MAIL_SUBJECT"
				:defaultBody="mailBodyFrom(form.greeting, form.extraText)"
				:recipientEmail="form.recipientEmail"
				:datev="handsOverToDatev"
				:readonly="readonly" />
		</section>

		<section v-if="isRecurring && recurring" class="rw-section">
			<h3>{{ t('rechnungswerk', 'Erzeugte Rechnungen') }}</h3>
			<NcNoteCard v-if="runsFailed" type="warning" :text="t('rechnungswerk', 'Die erzeugten Rechnungen konnten nicht geladen werden.')" />
			<p v-else-if="recurringRuns.length === 0" class="rw-hint">{{ t('rechnungswerk', 'Für diese Serie wurde noch keine Rechnung erzeugt.') }}</p>
			<div v-else class="rw-table-wrap">
				<table class="rw-table">
					<thead>
						<tr>
							<th>{{ t('rechnungswerk', 'Termin') }}</th>
							<th>{{ t('rechnungswerk', 'Status') }}</th>
							<th>{{ t('rechnungswerk', 'Rechnung') }}</th>
							<th class="num">{{ t('rechnungswerk', 'Betrag') }}</th>
							<th></th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="run in recurringRuns" :key="run.id">
							<td>{{ formatIsoDate(run.runDate) }}</td>
							<td data-test="recurring-run-status">{{ runStatusLabel(run) }}</td>
							<td>
								<router-link v-if="run.invoice" class="rw-doc-link" :to="{ name: 'invoice-detail', params: { id: String(run.invoice.id) } }">
									{{ run.invoice.number ?? t('rechnungswerk', 'Entwurf') }}
								</router-link>
								<span v-else>{{ t('rechnungswerk', 'gelöscht') }}</span>
							</td>
							<td class="num">{{ run.invoice ? formatCents(run.invoice.totalCents) : '—' }}</td>
							<td>{{ run.catchUp ? t('rechnungswerk', 'nachgeholt') : run.status === 'sent' ? t('rechnungswerk', 'an den Kunden gesendet') : '' }}</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<!-- Empfänger -->
		<section class="rw-section">
			<h3>{{ t('rechnungswerk', 'Empfänger') }}</h3>
			<div v-if="!readonly && !orderBound" class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Kunde übernehmen') }}</span>
					<CustomerPicker @select="onCustomerSelect" />
					<span class="rw-hint">{{ t('rechnungswerk', 'Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.') }}</span></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Name') }}</span>
					<ContactPicker v-if="!readonly && !orderBound" v-model="form.recipientName" @select="onContactSelect" />
					<input v-else-if="!readonly" v-model="form.recipientName" class="rw-input" type="text" :readonly="orderBound && !!invoice?.recipientName" />
					<input v-else class="rw-input" type="text" readonly :value="form.recipientName" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'E-Mail') }}</span>
					<input v-model="form.recipientEmail" class="rw-input" type="email" :readonly="readonly" /></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Adresszusatz') }}</span>
					<input v-model="form.recipientAddressAddition" class="rw-input" type="text" :readonly="readonly" />
					<span class="rw-hint">{{ t('rechnungswerk', 'Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.') }}</span></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Straße') }}</span>
					<input v-model="form.recipientAddress" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field rw-field--narrow"><span>{{ t('rechnungswerk', 'PLZ') }}</span>
					<input v-model="form.recipientPostalCode" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Ort') }}</span>
					<input v-model="form.recipientCity" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field rw-field--country"><span>{{ t('rechnungswerk', 'Land') }}</span>
					<CountrySelect v-model="form.recipientCountry" :disabled="readonly || (orderBound && !!invoice?.recipientCountry)" /></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'USt-IdNr. (optional)') }}</span>
					<input v-model="form.recipientVatId" class="rw-input" type="text" :readonly="readonly || (orderBound && !!invoice?.recipientVatId)" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Ansprechpartner (optional)') }}</span>
					<input v-model="form.recipientContactPerson" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Telefon (optional)') }}</span>
					<input v-model="form.recipientPhone" class="rw-input" type="text" :readonly="readonly" /></label>
			</div>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Kundennummer (optional)') }}</span>
					<input v-model="form.recipientCustomerNumber" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Lieferantennummer (optional)') }}</span>
					<input v-model="form.supplierNumber" class="rw-input" type="text" :readonly="readonly" /></label>
			</div>
		</section>

		<!-- Rechnungssteller / Ansprechpartner (Verkäuferseite) -->
		<section class="rw-section">
			<h3>{{ isOrder ? t('rechnungswerk', 'Ansprechpartner (für diesen Auftrag)') : isQuote ? t('rechnungswerk', 'Ansprechpartner (für dieses Angebot)') : t('rechnungswerk', 'Ansprechpartner (für diese Rechnung)') }}</h3>
			<div class="rw-form-row">
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Name') }}</span>
					<input v-model="form.sellerContactPerson" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'Telefon') }}</span>
					<input v-model="form.sellerContactPhone" class="rw-input" type="text" :readonly="readonly" /></label>
				<label class="rw-field"><span>{{ t('rechnungswerk', 'E-Mail') }}</span>
					<input v-model="form.sellerContactEmail" class="rw-input" type="email" :readonly="readonly" /></label>
			</div>
			<p class="rw-hint">{{ isOrder
				? t('rechnungswerk', 'Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.')
				: isQuote
				? t('rechnungswerk', 'Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.')
				: t('rechnungswerk', 'Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.') }}</p>
		</section>

		<!-- Anrede & Einleitung (vor den Positionen) -->
		<section class="rw-section">
			<div class="rw-section-head">
				<h3>{{ t('rechnungswerk', 'Anrede & Einleitung') }}</h3>
				<NcActions v-if="!readonly && openingSnippets.length > 0"
					forceMenu
					:menuName="t('rechnungswerk', 'Vorlage einfügen')">
					<template #icon><TextBoxIcon :size="18" /></template>
					<NcActionButton v-for="s in openingSnippets" :key="s.id" @click="applyOpening(s)">
						{{ s.label }}
					</NcActionButton>
				</NcActions>
			</div>
			<label class="rw-field"><span>{{ t('rechnungswerk', 'Anrede & Einleitung') }}</span>
				<textarea v-model="form.greeting" class="rw-input" rows="3" :readonly="readonly"
					:placeholder="t('rechnungswerk', 'Anrede und Einleitung – Vorgabe aus den Textbausteinen')" /></label>
		</section>

		<!-- Positionen -->
		<section class="rw-section">
			<h3>{{ t('rechnungswerk', 'Positionen') }}</h3>
			<InvoiceItemsTable
				v-model:items="items"
				:products="productStore.products"
				:readonly="readonly || isAdvance"
				:smallBusiness="smallBusiness"
				:specialTaxCase="form.specialTaxCase"
				:defaultTaxRateBp="settingsStore.settings?.defaultTaxRateBp ?? 1900" />
		</section>

		<section v-if="isFinal" class="rw-section" data-test="deductions">
			<h3>{{ t('rechnungswerk', 'Erhaltene Abschläge') }}</h3>
			<p class="rw-hint">
				{{ deductions.length > 0
					? t('rechnungswerk', 'Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.')
					: t('rechnungswerk', 'Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.') }}
			</p>
			<div v-if="deductions.length > 0" class="rw-table-wrap">
				<table class="rw-table">
					<thead>
						<tr>
							<th>{{ t('rechnungswerk', 'Bezeichnung') }}</th>
							<th v-if="!smallBusiness" class="num">{{ t('rechnungswerk', 'USt') }}</th>
							<th class="num">{{ t('rechnungswerk', 'Summe netto') }}</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="item in deductions" :key="item.id">
							<td>{{ item.name }}</td>
							<td v-if="!smallBusiness" class="num">{{ formatTaxRate(taxExempt ? 0 : item.taxRateBp) }}</td>
							<td class="num">{{ formatCents(item.lineTotalCents) }}</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<!-- Steuer & Summen -->
		<section class="rw-section">
			<h3>{{ t('rechnungswerk', 'Steuer & Summen') }}</h3>
			<div class="rw-taxsums">
				<div class="rw-taxsums__fields">
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Steuerfall') }}</span>
							<select v-model="form.specialTaxCase" class="rw-input" :disabled="readonly || orderBound">
								<option value="">{{ t('rechnungswerk', 'Regelbesteuerung') }}</option>
								<option value="reverse_charge">{{ t('rechnungswerk', 'Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)') }}</option>
								<option value="intra_community">{{ t('rechnungswerk', 'Innergemeinschaftliche Lieferung (steuerfrei)') }}</option>
								<option value="export">{{ t('rechnungswerk', 'Ausfuhrlieferung Drittland (steuerfrei)') }}</option>
								<option value="exempt_domestic">{{ t('rechnungswerk', 'Steuerfrei im Inland (z. B. § 4 UStG)') }}</option>
							</select></label>
					</div>
					<div v-if="form.specialTaxCase === 'exempt_domestic'" class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Befreiungsgrund') }}</span>
							<input v-model="form.taxExemptionReason" class="rw-input" type="text" maxlength="255" :disabled="readonly || orderBound" /></label>
					</div>
					<NcNoteCard v-if="form.specialTaxCase !== ''" type="info"
						:text="t('rechnungswerk', 'Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.')" />
					<div v-if="!isOrder && !isAdvance" class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Rundungsausgleich') }}</span>
							<input v-model="form.roundingAdjustmentCents" class="rw-input" type="number" step="0.01" :readonly="readonly"
								:placeholder="t('rechnungswerk', 'z. B. 0,01 für einen festen Endbetrag')" /></label>
					</div>
					<NcNoteCard v-if="roundingAdjustmentInvalid" type="error"
						:text="t('rechnungswerk', 'Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.')" />
				</div>
				<div class="rw-totals">
					<div class="rw-kpi-card">
						<div class="rw-kpi-row">
							<span>{{ t('rechnungswerk', 'Zwischensumme (netto)') }}</span>
							<strong>{{ formatCents(totals.subtotalCents) }}</strong>
						</div>
						<div v-for="row in totals.taxBreakdown" :key="row.rateBp" class="rw-kpi-row rw-kpi-row--muted">
							<span>{{ t('rechnungswerk', 'USt {rate}', { rate: formatTaxRate(row.rateBp) }) }} ({{ formatCents(row.netCents) }})</span>
							<span>{{ formatCents(row.taxCents) }}</span>
						</div>
						<div v-if="totals.roundingAdjustmentCents !== 0" class="rw-kpi-row">
							<span>{{ t('rechnungswerk', 'Gesamtbetrag') }}</span>
							<strong>{{ formatCents(totals.subtotalCents + totalsTaxCents) }}</strong>
						</div>
						<div v-if="totals.roundingAdjustmentCents !== 0" class="rw-kpi-row rw-kpi-row--muted">
							<span>{{ t('rechnungswerk', 'Rundungsausgleich') }}</span>
							<span>{{ formatCents(totals.roundingAdjustmentCents) }}</span>
						</div>
						<div class="rw-kpi-row rw-kpi-row--grand">
							<span>{{ totals.roundingAdjustmentCents !== 0 ? t('rechnungswerk', 'Zahlbetrag') : t('rechnungswerk', 'Gesamt (brutto)') }}</span>
							<strong>{{ formatCents(totals.totalCents) }}</strong>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Zahlungsbedingungen (Rechnung) -->
		<section v-if="!isQuote" class="rw-section">
			<h3>{{ t('rechnungswerk', 'Zahlungsbedingungen') }}</h3>
			<PaymentMethodField
				v-if="formReady"
				v-model:method="form.paymentMethod"
				v-model:mandateId="form.mandateId"
				v-model:paymentTermDays="form.paymentTermDays"
				v-model:discountTerms="form.discountTerms"
				:customerId="form.customerId"
				:prenoticeDays="settingsStore.settings?.sepaPrenoticeDays ?? 14"
				:readonly="readonly"
				:directDebit="invoice?.directDebit ?? null"
				:canRecordReturn="permissionStore.info?.canEdit === true"
				@recordReturn="openDebitReturn" />
			<div class="rw-form-row">
				<label class="rw-field payterm-days"><span>{{ t('rechnungswerk', 'Zahlungsziel (Tage)') }}</span>
					<input v-model="form.paymentTermDays" class="rw-input" type="number" min="0" step="1" :readonly="readonly" /></label>
				<label v-if="!isOrder" class="rw-field"><span>{{ t('rechnungswerk', 'Fällig am') }}</span>
					<input class="rw-input" type="text" readonly :value="dueDatePreview || '—'" /></label>
				<label v-if="form.paymentMethod !== 'sepa_dd' && !isOrder && !isAdvance" class="rw-field"><span>{{ t('rechnungswerk', 'Skonto') }}</span>
					<input v-model="form.discountTerms" class="rw-input" type="text" :readonly="readonly"
						:placeholder="t('rechnungswerk', 'z. B. 2 % bei Zahlung bis …')" /></label>
			</div>
			<NcNoteCard v-if="termBelowPrenotice" type="warning"
				:text="t('rechnungswerk', 'Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.', { days: settingsStore.settings?.sepaPrenoticeDays ?? 14 })" />
		</section>

		<!-- Gültigkeit (Angebot, #111) -->
		<section v-else class="rw-section">
			<h3>{{ t('rechnungswerk', 'Gültigkeit') }}</h3>
			<div class="rw-form-row">
				<label class="rw-field payterm-days"><span>{{ t('rechnungswerk', 'Gültig bis') }}</span>
					<input v-model="form.validUntil" class="rw-input" type="date" :readonly="readonly" /></label>
				<label class="rw-field rw-checkbox-field">
					<span class="rw-checkbox-row">
						<input v-model="form.offerFreeform" type="checkbox" :disabled="readonly" />
						{{ t('rechnungswerk', 'Freibleibendes Angebot (unverbindlich)') }}
					</span>
				</label>
			</div>
			<p class="rw-hint">{{ t('rechnungswerk', '„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.') }}</p>
		</section>

		<!-- Schlusstext -->
		<section class="rw-section">
			<div class="rw-section-head">
				<h3>{{ t('rechnungswerk', 'Schlusstext') }}</h3>
				<NcActions v-if="!readonly && closingSnippets.length > 0"
					forceMenu
					:menuName="t('rechnungswerk', 'Vorlage einfügen')">
					<template #icon><TextBoxIcon :size="18" /></template>
					<NcActionButton v-for="s in closingSnippets" :key="s.id" @click="applyClosing(s)">
						{{ s.label }}
					</NcActionButton>
				</NcActions>
			</div>
			<label class="rw-field"><span>{{ t('rechnungswerk', 'Schlusstext / Anmerkungen') }}</span>
				<textarea v-model="form.extraText" class="rw-input" rows="3" :readonly="readonly"
					:placeholder="t('rechnungswerk', 'Schlusstext – Vorgabe aus den Textbausteinen')" /></label>
		</section>

		<!-- Notizen / Hinweise (BT-22) -->
		<section v-if="!readonly || notes.length > 0" class="rw-section">
			<h3>{{ isQuote ? t('rechnungswerk', 'Notizen / Hinweise auf dem Angebot') : t('rechnungswerk', 'Notizen / Hinweise auf der Rechnung') }}</h3>
			<div v-for="(note, i) in notes" :key="i" class="rw-note-row">
				<input v-model="notes[i]" class="rw-input" type="text" :readonly="readonly"
					:aria-label="t('rechnungswerk', 'Notiz {index}', { index: i + 1 })" />
				<NcButton v-if="!readonly" variant="tertiary"
					:aria-label="t('rechnungswerk', 'Notiz entfernen')" @click="removeNote(i)">
					<template #icon><DeleteIcon :size="20" /></template>
				</NcButton>
			</div>
			<NcButton v-if="!readonly" variant="tertiary" @click="addNote">
				<template #icon><PlusIcon :size="20" /></template>
				{{ t('rechnungswerk', 'Notiz hinzufügen') }}
			</NcButton>
			<p class="rw-hint">{{ isQuote
				? t('rechnungswerk', 'Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.')
				: t('rechnungswerk', 'Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.') }}</p>
		</section>

		<!-- Anhänge für den Kundenversand -->
		<section v-if="!isOrder" class="rw-section">
			<h3>{{ t('rechnungswerk', 'Anhänge für den Kundenversand') }}</h3>
			<template v-if="isRecurring && recurring">
				<p class="rw-hint">{{ t('rechnungswerk', 'Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.') }}</p>
				<DocumentAttachments kind="recurring" :documentId="recurring.id" :readonly="readonly" />
			</template>
			<DocumentAttachments v-else-if="!isRecurring && invoice" :kind="isQuote ? 'quote' : 'invoice'" :documentId="invoice.id" />
			<p v-else class="rw-hint">{{ t('rechnungswerk', 'Anhänge lassen sich nach dem ersten Speichern hinzufügen.') }}</p>
		</section>

		<section v-if="invoice && !isOrder && (!isRecurring || recurring)" class="rw-section">
			<h3>{{ t('rechnungswerk', 'Verlauf') }}</h3>
			<AuditTrail
				:documentId="isRecurring && recurring ? recurring.id : invoice.id"
				:documentType="isRecurring ? 'recurring' : invoice.invoiceType"
				:refreshKey="auditRefresh" />
		</section>

		<!-- Sticky actions -->
		<div class="rw-action-bar">
			<NcButton v-if="isOrder && !readonly" variant="primary" :disabled="saving || saveBlocked" @click="save()">{{ t('rechnungswerk', 'Speichern') }}</NcButton>
			<template v-else-if="isRecurring">
				<NcButton v-if="!readonly" :disabled="saving || saveBlocked" @click="save()">{{ t('rechnungswerk', 'Speichern') }}</NcButton>
				<NcButton v-if="recurring && canEdit" variant="error" :disabled="saving" @click="askDelete">
					{{ t('rechnungswerk', 'Löschen') }}
				</NcButton>
			</template>
			<template v-else-if="!readonly">
				<NcButton :disabled="saving || saveBlocked" @click="save()">{{ t('rechnungswerk', 'Speichern') }}</NcButton>
				<NcButton :disabled="saving || saveBlocked" @click="openPreview">
					<template #icon><EyeOutlineIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Vorschau') }}
				</NcButton>
				<NcButton variant="primary" :disabled="saving || saveBlocked || advanceLocked || openAdvances.length > 0 || overpaid" @click="askFinalize">
					<template #icon><LockIcon :size="20" /></template>
					{{ t('rechnungswerk', 'Festschreiben') }}
				</NcButton>
				<NcButton v-if="invoice" variant="error" :disabled="saving" @click="askDelete">
					{{ t('rechnungswerk', 'Löschen') }}
				</NcButton>
			</template>
			<template v-else-if="invoice && !isOrder">
				<NcButton v-if="canEdit && recurringEnabled() && !isQuote && invoice.invoiceType === 'invoice' && invoice.status === 'committed'" @click="createSeries">
					{{ t('rechnungswerk', 'Als Serie anlegen') }}
				</NcButton>
				<NcButton @click="downloadPdf">
					<template #icon><DownloadIcon :size="20" /></template>
					{{ t('rechnungswerk', 'PDF herunterladen') }}
				</NcButton>
				<NcButton :variant="isQuote ? 'secondary' : 'primary'" :disabled="sending" @click="sendDialogOpen = true">
					<template #icon><SendIcon :size="20" /></template>
					{{ t('rechnungswerk', 'An Kunde senden') }}
				</NcButton>
				<NcButton v-if="!isQuote" @click="checkEInvoice">
					<template #icon><FileCheckOutlineIcon :size="20" /></template>
					{{ t('rechnungswerk', 'E-Rechnung prüfen') }}
				</NcButton>
				<NcButton v-if="datevSendAvailable" :disabled="datevSending" @click="doSendToDatev">
					<template #icon><UploadIcon :size="20" /></template>
					{{ t('rechnungswerk', 'An DATEV senden') }}
				</NcButton>
				<!-- Invoice: correction via storno -->
				<NcButton v-if="invoice.invoiceType === 'invoice' && invoice.status === 'committed'" variant="error" :disabled="saving" @click="askCancel">
					{{ t('rechnungswerk', 'Stornieren') }}
				</NcButton>
				<!-- Quote lifecycle (#111): decide (open/expired), revise and/or convert -->
				<template v-if="isQuote">
					<NcButton v-if="canDecideQuote" :disabled="saving" @click="doAccept">
						<template #icon><CheckIcon :size="20" /></template>
						{{ t('rechnungswerk', 'Annehmen') }}
					</NcButton>
					<NcButton v-if="canDecideQuote" :disabled="saving" @click="doReject">
						<template #icon><CloseIcon :size="20" /></template>
						{{ t('rechnungswerk', 'Ablehnen') }}
					</NcButton>
					<NcButton v-if="canReviseQuote" :disabled="saving" @click="askRevise">
						<template #icon><FileEditOutlineIcon :size="20" /></template>
						{{ t('rechnungswerk', 'Revidieren') }}
					</NcButton>
					<NcButton v-if="canConvertQuote && canEdit && progressInvoicesEnabled()" :disabled="saving" data-test="quote-order" @click="askOrder">
						<template #icon><ClipboardTextOutlineIcon :size="20" /></template>
						{{ t('rechnungswerk', 'Auftrag anlegen') }}
					</NcButton>
					<NcButton v-if="canConvertQuote" variant="primary" :disabled="saving" @click="askConvert">
						<template #icon><FileMoveOutlineIcon :size="20" /></template>
						{{ t('rechnungswerk', 'In Rechnung übernehmen') }}
					</NcButton>
				</template>
			</template>
		</div>

		<ConfirmDialog :open="dialog === 'finalize'"
			:name="isQuote ? t('rechnungswerk', 'Angebot festschreiben') : t('rechnungswerk', 'Rechnung festschreiben')"
			:message="finalizeMessage"
			:confirmLabel="t('rechnungswerk', 'Festschreiben')"
			@close="dialog = null" @confirm="doFinalize">
			<CompanyBadge v-if="sender" class="rw-finalize-sender" :company="sender" :detail="t('rechnungswerk', 'Absender')" data-test="finalize-sender" />
			<NcNoteCard v-if="missingSellerIdentifier" type="warning"
				:heading="t('rechnungswerk', 'Hinweis zur E-Rechnung')"
				:text="t('rechnungswerk', 'Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.')" />
		</ConfirmDialog>
		<ConfirmDialog :open="dialog === 'delete'"
			:name="isRecurring ? t('rechnungswerk', 'Serie löschen') : isQuote ? t('rechnungswerk', 'Angebot löschen') : t('rechnungswerk', 'Entwurf löschen')"
			:message="isRecurring ? t('rechnungswerk', 'Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.') : isQuote ? t('rechnungswerk', 'Diesen Angebots-Entwurf wirklich löschen?') : t('rechnungswerk', 'Diesen Entwurf wirklich löschen?')"
			:confirmLabel="t('rechnungswerk', 'Löschen')" destructive
			@close="dialog = null" @confirm="doDelete" />
		<ConfirmDialog :open="dialog === 'cancel'"
			:name="t('rechnungswerk', 'Rechnung stornieren')"
			:message="t('rechnungswerk', 'Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Stornorechnung erstellen')" destructive
			@close="dialog = null" @confirm="doCancel" />
		<DebitReturnDialog :open="dialog === 'debitReturn'"
			:number="invoice?.number ?? null"
			:sequenceType="null"
			@close="dialog = null" @confirm="doDebitReturn" />
		<ConfirmDialog :open="dialog === 'convert'"
			:name="t('rechnungswerk', 'In Rechnung übernehmen')"
			:message="t('rechnungswerk', 'Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Rechnung erstellen')"
			@close="dialog = null" @confirm="doConvert" />
		<ConfirmDialog :open="dialog === 'order'"
			:name="t('rechnungswerk', 'Auftrag anlegen')"
			:message="t('rechnungswerk', 'Aus diesem Angebot wird ein Auftrag, den du in Abschlägen abrechnen kannst. Das Angebot wird als „übernommen“ markiert.')"
			:confirmLabel="t('rechnungswerk', 'Auftrag anlegen')"
			@close="dialog = null" @confirm="doCreateOrder">
			<label class="rw-field rw-order-title">
				<span>{{ t('rechnungswerk', 'Bezeichnung des Auftrags') }}</span>
				<input v-model="orderTitle" class="rw-input" type="text" maxlength="255" data-test="quote-order-title">
			</label>
		</ConfirmDialog>
		<ConfirmDialog :open="dialog === 'revise'"
			:name="t('rechnungswerk', 'Angebot revidieren')"
			:message="t('rechnungswerk', 'Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Revision erstellen')"
			@close="dialog = null" @confirm="doRevise" />
		<ConfirmDialog :open="dialog === 'catchUp'"
			:name="t('rechnungswerk', 'Verpasste Termine nachholen')"
			:message="t('rechnungswerk', 'Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?')"
			:confirmLabel="t('rechnungswerk', 'Speichern')"
			@close="closeCatchUp" @confirm="confirmCatchUp">
			<label class="rw-resume-choice">
				<input v-model="catchUp" type="checkbox" data-test="recurring-catch-up" />
				{{ t('rechnungswerk', 'Verpasste Termine als Entwürfe nachholen') }}
			</label>
		</ConfirmDialog>
		<ConfirmDialog :open="dialog === 'leave'"
			:name="t('rechnungswerk', 'Ungespeicherte Änderungen')"
			:message="t('rechnungswerk', 'Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren.')"
			:cancelLabel="t('rechnungswerk', 'Weiter bearbeiten')"
			:confirmLabel="t('rechnungswerk', 'Verwerfen')" destructive
			@close="answerLeave(false)" @confirm="answerLeave(true)" />

		<SendInvoiceDialog
			v-if="!isRecurring"
			:open="sendDialogOpen"
			:invoice="invoice"
			:defaultBody="defaultMailBody"
			:snippets="mailSnippets"
			:saving="sending"
			:kind="isQuote ? 'quote' : 'invoice'"
			@close="sendDialogOpen = false"
			@send="doSend" />

		<NcDialog v-if="!isRecurring" :open="previewOpen"
			:name="t('rechnungswerk', 'Vorschau (Entwurf)')"
			size="large"
			@update:open="onPreviewUpdateOpen">
			<iframe v-if="previewUrl"
				:src="previewUrl"
				class="preview-frame"
				:title="t('rechnungswerk', 'Vorschau (Entwurf)')" />
		</NcDialog>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter, type RouteLocationNormalized } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcDialog from '@nextcloud/vue/components/NcDialog'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcBreadcrumbs from '@nextcloud/vue/components/NcBreadcrumbs'
import NcBreadcrumb from '@nextcloud/vue/components/NcBreadcrumb'
import LockIcon from 'vue-material-design-icons/Lock.vue'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import DeleteIcon from 'vue-material-design-icons/Delete.vue'
import DownloadIcon from 'vue-material-design-icons/Download.vue'
import SendIcon from 'vue-material-design-icons/Send.vue'
import UploadIcon from 'vue-material-design-icons/Upload.vue'
import FileCheckOutlineIcon from 'vue-material-design-icons/FileCheckOutline.vue'
import AlertCircleOutlineIcon from 'vue-material-design-icons/AlertCircleOutline.vue'
import PencilOutlineIcon from 'vue-material-design-icons/PencilOutline.vue'
import EyeOutlineIcon from 'vue-material-design-icons/EyeOutline.vue'
import CheckIcon from 'vue-material-design-icons/Check.vue'
import CloseIcon from 'vue-material-design-icons/Close.vue'
import FileMoveOutlineIcon from 'vue-material-design-icons/FileMoveOutline.vue'
import FileEditOutlineIcon from 'vue-material-design-icons/FileEditOutline.vue'
import ClipboardTextOutlineIcon from 'vue-material-design-icons/ClipboardTextOutline.vue'
import CloseCircleIcon from 'vue-material-design-icons/CloseCircle.vue'
import CheckCircleIcon from 'vue-material-design-icons/CheckCircle.vue'
import ClockOutlineIcon from 'vue-material-design-icons/ClockOutline.vue'
import HelpCircleOutlineIcon from 'vue-material-design-icons/HelpCircleOutline.vue'
import ContactPicker from '@/components/ContactPicker.vue'
import CountrySelect from '@/components/CountrySelect.vue'
import CustomerPicker from '@/components/CustomerPicker.vue'
import InvoiceItemsTable from '@/components/InvoiceItemsTable.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import SendInvoiceDialog from '@/components/SendInvoiceDialog.vue'
import DocumentAttachments from '@/components/DocumentAttachments.vue'
import RecurringModeFields from '@/components/RecurringModeFields.vue'
import PaymentMethodField from '@/components/PaymentMethodField.vue'
import DebitReturnDialog from '@/components/DebitReturnDialog.vue'
import WerkPlusUnlockLink from '@/components/WerkPlusUnlockLink.vue'
import { companiesEnabled, progressInvoicesEnabled, recurringEnabled } from '@/werkplusFeatures'
import { submitDebitReturn } from '@/utils/debitReturn'
import { usePermissionStore } from '@/stores/permissionStore'
import { customerMailFallbackBody, RECURRING_MAIL_SUBJECT } from '@/utils/customerMail'
import { sendNotice } from '@/utils/sendNotice'
import { canSendToDatev } from '@/utils/datev'
import AuditTrail from '@/components/AuditTrail.vue'
import NcActions from '@nextcloud/vue/components/NcActions'
import NcActionButton from '@nextcloud/vue/components/NcActionButton'
import TextBoxIcon from 'vue-material-design-icons/TextBox.vue'
import { useInvoiceStore } from '@/stores/invoiceStore'
import { useQuoteStore } from '@/stores/quoteStore'
import { useRecurringStore } from '@/stores/recurringStore'
import { useProductStore } from '@/stores/productStore'
import { useSettingsStore } from '@/stores/settingsStore'
import { useTextSnippetStore } from '@/stores/textSnippetStore'
import { INVOICE_STATUS_LABELS, INVOICE_TYPE_LABELS, QUOTE_STATUS_LABELS, type ContactMatch, type Customer, type InvoiceDetail, type OrderDetail, type PaymentMethod, type Settings, type SnippetDocType, type TextSnippet } from '@/types/api'
import { emptyItem, itemFromInvoiceItem, type EditorItem } from '@/types/editor'
import { formatCents, formatTaxRate, euroInputToE4 } from '@/utils/money'
import { computeTotals, lineTotalCents } from '@/utils/invoiceCalc'
import { downloadInvoicePdf, invoicePreviewUrl, sendInvoice, sendInvoiceToDatev, type InvoiceInput } from '@/api/invoices'
import { downloadQuotePdf, quotePreviewUrl, sendQuote } from '@/api/quotes'
import { createOrder, getOrder, updateOrder } from '@/api/orders'
import { getMyContact } from '@/api/me'
import CompanyBadge from '@/components/CompanyBadge.vue'
import { adoptCompany, clearDraftCheck, companies, companyId, currentCompany, multipleCompanies, setDraftCheck } from '@/company'
import { previewInvoiceNumber } from '@/utils/invoiceNumber'
import type { RecurringPreviewPeriod, RecurringRun, RecurringSchedule, RecurringSeries } from '@/types/recurring'
import { makeRecurringInput, scheduleFromSeries } from '@/utils/recurring'
import { formatIsoDate } from '@/utils/dateFormat'
import type { RecurringInput } from '@/api/recurring'

const props = defineProps<{ id?: string }>()
const route = useRoute()
const router = useRouter()
const invoiceStore = useInvoiceStore()
const quoteStore = useQuoteStore()
const recurringStore = useRecurringStore()
const productStore = useProductStore()
const settingsStore = useSettingsStore()
const textSnippetStore = useTextSnippetStore()

// The invoice editor doubles as the quote editor (#111): the mode is derived
// from the route name ('quote-new'/'quote-detail' → quote). Everything below
// keeps the invoice path unchanged and only diverges when isQuote is true.
const isQuote = computed(() => typeof route.name === 'string' && route.name.startsWith('quote'))
const isRecurring = computed(() => typeof route.name === 'string' && route.name.startsWith('recurring'))
const isOrder = computed(() => typeof route.name === 'string' && route.name.startsWith('order'))
// Facade over whichever store owns this document type. Both expose the same
// get/create/update/remove/commit surface; quote-only actions (accept/reject/
// convert) and invoice-only ones (cancel) are called on their store directly.
const docStore = computed(() => (isQuote.value ? quoteStore : invoiceStore))
// Text snippets (#126/#141): the insertable templates and the auto-fill default
// are scoped to this document's type so quotes carry their own wording.
const snippetDocType = computed<SnippetDocType>(() => (isQuote.value ? 'quote' : 'invoice'))
const openingSnippets = computed(() => textSnippetStore.forSlot(snippetDocType.value, 'opening'))
const closingSnippets = computed(() => textSnippetStore.forSlot(snippetDocType.value, 'closing'))
const mailSnippets = computed(() => [...openingSnippets.value, ...closingSnippets.value])
// Die beiden Einfüge-Funktionen stehen bei den Textbausteinen, `form` entsteht
// erst weiter unten (Zeile ~454). Zur Laufzeit unkritisch, weil sie erst auf
// Klick laufen — der Hinweis ist trotzdem berechtigt, deshalb hier benannt
// statt die Regel projektweit aufzuweichen.
/* eslint-disable @typescript-eslint/no-use-before-define -- form wird erst nach diesem Block angelegt */
function applyOpening(snippet: TextSnippet) {
	form.greeting = snippet.content ?? ''
}
function applyClosing(snippet: TextSnippet) {
	form.extraText = snippet.content ?? ''
}
/* eslint-enable @typescript-eslint/no-use-before-define */
const listRoute = computed(() => (isOrder.value ? 'orders' : isRecurring.value ? 'recurring' : isQuote.value ? 'quotes' : 'invoices'))
const detailRoute = computed(() => (isRecurring.value ? 'recurring-detail' : isQuote.value ? 'quote-detail' : 'invoice-detail'))

const invoice = ref<InvoiceDetail | null>(null)
const recurring = ref<RecurringSeries | null>(null)
const recurringPreviewPeriods = ref<RecurringPreviewPeriod[]>([])
const recurringRuns = ref<RecurringRun[]>([])
const runsFailed = ref(false)
const unknownPlaceholders = ref<string[]>([])
const recurringFromInvoiceId = ref<number | null>(null)
const seriesName = ref('')
const emptySchedule = (): RecurringSchedule => ({
	intervalMonths: 1,
	anchorDay: 1,
	startDate: '',
	billingMode: 'advance',
	periodType: 'calendar',
	endType: 'none',
	endCount: null,
	endDate: null,
	mode: 'draft',
	mailSubject: null,
	mailBody: null,
})
const schedule = reactive<RecurringSchedule>(emptySchedule())
const catchUp = ref(false)
// Bumped whenever the server returns a new state, and after sending (which returns none).
const auditRefresh = ref(0)
watch(invoice, () => { auditRefresh.value++ })
const isAdvance = computed(() => invoice.value?.billingKind === 'partial')
const isFinal = computed(() => !isRecurring.value && invoice.value?.billingKind === 'final')
const orderBound = computed(() => isAdvance.value || isFinal.value)
const deductions = computed(() => isFinal.value ? invoice.value?.items.filter(item => item.advanceInvoiceId != null) ?? [] : [])
const openAdvances = ref<string[]>([])
const expectsPeriod = computed(() => isOrder.value || isAdvance.value)
// Committed documents, advances and billed orders keep their taxation, whatever the settings say today.
const smallBusiness = computed(() => {
	const doc = isRecurring.value ? null : invoice.value as InvoiceDetail & Partial<Pick<OrderDetail, 'invoices'>> | null
	const fixed = doc !== null && (doc.status !== 'draft' || orderBound.value
		|| (isOrder.value && doc.invoices?.some(inv => inv.status !== 'cancelled') === true))
	return fixed ? doc.smallBusiness === true : settingsStore.settings?.smallBusiness ?? false
})
const orderTitle = ref('')
const items = ref<EditorItem[]>([emptyItem()])
const notes = ref<string[]>([])
const error = ref('')
const notice = ref('')
const saving = ref(false)
const sending = ref(false)
const datevSending = ref(false)
const sendDialogOpen = ref(false)
const previewOpen = ref(false)
const previewUrl = ref('')
const dialog = ref<'finalize' | 'delete' | 'cancel' | 'convert' | 'revise' | 'leave' | 'debitReturn' | 'catchUp' | 'order' | null>(null)
const permissionStore = usePermissionStore()
// "Weitere Felder" block: set once per load, not derived from the fields, so
// typing into (or clearing) a field never collapses it under the cursor.
const moreOpen = ref(false)
// Form as last loaded or saved; null while loading, so there is nothing to lose.
let savedState: string | null = null
let savedSchedule: RecurringSchedule | null = null
// False until the document (or the defaults of a new one) is in the form, so no field acts on half-loaded data.
const formReady = ref(false)
// Warnings of the last save, see the warnings of the invoice API.
const saveWarnings = ref<string[]>([])

const emptyForm = () => ({
	customerId: null as number | null,
	recipientName: '',
recipientEmail: '',
recipientAddressAddition: '',
recipientAddress: '',
recipientPostalCode: '',
	recipientCity: '',
recipientCountry: 'DE',
recipientVatId: '',
supplierNumber: '',
recipientCustomerNumber: '',
recipientContactId: '',
	recipientContactPerson: '',
recipientPhone: '',
	sellerContactPerson: '',
sellerContactPhone: '',
sellerContactEmail: '',
	performanceDate: '',
performancePeriodStart: '',
performancePeriodEnd: '',
	referenceNumber: '',
orderNumber: '',
buyerReference: '',
	contractNumber: '',
projectReference: '',
specialTaxCase: '',
taxExemptionReason: '',
	greeting: '',
extraText: '',
	paymentTermDays: '' as string | number,
discountTerms: '',
	paymentMethod: 'transfer' as PaymentMethod,
mandateId: null as number | null,
	roundingAdjustmentCents: '' as string | number,
	validUntil: '',
offerFreeform: false,
})
const form = reactive(emptyForm())
let customerTerm = false

const TAX_EXEMPT_CASES = ['reverse_charge', 'intra_community', 'export', 'exempt_domestic']
const taxExempt = computed(() =>
	smallBusiness.value || TAX_EXEMPT_CASES.includes(form.specialTaxCase))

watch(() => form.specialTaxCase, (caseValue) => {
	if (caseValue === 'exempt_domestic' && form.taxExemptionReason.trim() === '') {
		const preset = (settingsStore.settings?.exemptDomesticReasonDefault ?? '').trim()
		if (preset !== '') {
			form.taxExemptionReason = preset
		}
	}
})

const dueDatePreview = computed(() => {
	const days = Number.parseInt(String(form.paymentTermDays), 10)
	if (Number.isNaN(days)) {
		return ''
	}
	// Parse "Y-m-d" at local noon so the preview never shifts a day in
	// timezones west of UTC (the real due date is computed server-side anyway).
	const atLocalNoon = (ymd: string): Date => new Date(`${ymd}T12:00:00`)
	if (invoice.value?.dueDate) {
		return atLocalNoon(invoice.value.dueDate).toLocaleDateString()
	}
	const base = invoice.value?.issueDate ? atLocalNoon(invoice.value.issueDate) : new Date()
	base.setDate(base.getDate() + days)
	return base.toLocaleDateString()
})

const canEdit = computed(() => permissionStore.info?.canEdit === true)
const recurringLocked = computed(() => isRecurring.value && !recurringEnabled())
// The server refuses a changed rhythm after the first run.
const hasRuns = computed(() => recurringRuns.value.length > 0)
const orderLocked = computed(() => isOrder.value && !props.id && !progressInvoicesEnabled())
const advanceLocked = computed(() => isAdvance.value && invoice.value?.status === 'draft' && !progressInvoicesEnabled())
const readonly = computed(() => isOrder.value
	? !canEdit.value || orderLocked.value
	: isRecurring.value
	? !canEdit.value || recurringLocked.value || recurring.value?.status === 'ended'
	: invoice.value !== null && invoice.value.status !== 'draft')
const termBelowPrenotice = computed(() => !readonly.value && form.paymentMethod === 'sepa_dd'
	&& saveWarnings.value.includes('PAYMENT_TERM_BELOW_PRENOTICE'))
const STATUS_ICON: Record<string, unknown> = { draft: PencilOutlineIcon, committed: LockIcon, cancelled: CloseCircleIcon }
const DATEV_ICON: Record<string, unknown> = { pending: ClockOutlineIcon, confirmed: CheckCircleIcon, unknown: HelpCircleOutlineIcon, failed: CloseCircleIcon, send_failed: AlertCircleOutlineIcon, sending: HelpCircleOutlineIcon }
const statusIcon = (s: string): unknown => STATUS_ICON[s] ?? PencilOutlineIcon
const datevIcon = (s: string): unknown => DATEV_ICON[s] ?? HelpCircleOutlineIcon
// For a committed quote the derived quote status (Offen/Angenommen/…) is more
// informative than the generic document status, so show it in quote mode.
const statusLabel = computed(() => {
	if (isRecurring.value && recurring.value) {
		return {
			active: t('rechnungswerk', 'Aktiv'),
			paused: t('rechnungswerk', 'Angehalten'),
			ended: t('rechnungswerk', 'Beendet'),
		}[recurring.value.status]
	}
	if (!invoice.value) {
		return ''
	}
	if (isQuote.value && invoice.value.quoteStatus) {
		return t('rechnungswerk', QUOTE_STATUS_LABELS[invoice.value.quoteStatus] ?? invoice.value.status)
	}
	return t('rechnungswerk', INVOICE_STATUS_LABELS[invoice.value.status])
})
const typeLabel = computed(() => invoice.value ? t('rechnungswerk', INVOICE_TYPE_LABELS[invoice.value.invoiceType]) : '')
const datevStatusLabel = computed(() => {
	const map: Record<string, string> = {
		pending: t('rechnungswerk', 'DATEV: gesendet'),
		confirmed: t('rechnungswerk', 'DATEV: bestätigt'),
		failed: t('rechnungswerk', 'DATEV: abgelehnt'),
		unknown: t('rechnungswerk', 'DATEV: Antwort prüfen'),
		send_failed: t('rechnungswerk', 'DATEV: nicht gesendet'),
		sending: t('rechnungswerk', 'DATEV: Versand unklar'),
	}
	const s = invoice.value?.datevStatus
	return s ? (map[s] ?? '') : ''
})
// A stalled DATEV send becomes resendable while the editor stays open.
const nowMs = ref(Date.now())
const clockTimer = window.setInterval(() => { nowMs.value = Date.now() }, 30000)
const datevSendAvailable = computed(() => {
	if (!invoice.value) {
		return false
	}
	return canSendToDatev({
		status: invoice.value.status,
		invoiceType: invoice.value.invoiceType,
		datevStatus: invoice.value.datevStatus,
		datevStatusAt: invoice.value.datevStatusAt,
		hasUploadMail: !!(settingsStore.settings?.datevUploadMail ?? '').trim(),
	}, nowMs.value)
})
const typeTooltip = computed(() => {
	if (!invoice.value) {
		return ''
	}
	return invoice.value.relatedNumber
		? t('rechnungswerk', '{type} zu Rechnung {number}', { type: typeLabel.value, number: invoice.value.relatedNumber })
		: typeLabel.value
})

// Without either, the e-invoice breaks EN 16931 BR-CO-26 (the tax number does not count).
const missingSellerIdentifier = computed(() => {
	const s = settingsStore.settings
	return !isQuote.value && !isRecurring.value && !isOrder.value && !!s && !s.vatId?.trim() && !s.registerNumber?.trim()
})

const handsOverToDatev = computed(() => !!settingsStore.settings?.datevAutoSend && !!settingsStore.settings.datevUploadMail)

const finalizeMessage = computed(() => {
	if (isQuote.value) {
		return t('rechnungswerk', 'Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.')
	}
	const msg = t('rechnungswerk', 'Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.')
	return handsOverToDatev.value
		? msg + ' ' + t('rechnungswerk', 'Sie wird automatisch an DATEV übergeben.')
		: msg
})

function mailBodyFrom(opening: string, closing: string): string {
	return [
		opening.trim() !== '' ? opening.trim() : customerMailFallbackBody(isQuote.value),
		closing.trim(),
	].filter(p => p !== '').join('\n\n')
}

// Opening already bundles salutation + intro (see onMounted / invoice.greeting);
// fall back to the default text snippet for this document type (#126/#141).
const defaultMailBody = computed(() => mailBodyFrom(
	invoice.value?.greeting ?? textSnippetStore.defaultContent(snippetDocType.value, 'opening'),
	invoice.value?.extraText ?? textSnippetStore.defaultContent(snippetDocType.value, 'closing'),
))

function runStatusLabel(run: RecurringRun): string {
	if (run.openFailure) {
		return run.openFailure === 'commit_failed'
			? t('rechnungswerk', 'Festschreiben gescheitert')
			: t('rechnungswerk', 'Versand gescheitert')
	}
	return run.invoice ? t('rechnungswerk', INVOICE_STATUS_LABELS[run.invoice.status]) : '—'
}

/** The unresolved failure of the run that created this invoice. */
const automationFailure = ref<RecurringRun | null>(null)
const automationFailureText = computed(() => {
	if (automationFailure.value?.openFailure === 'commit_failed') {
		return t('rechnungswerk', 'Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.')
	}
	return automationFailure.value?.errorCode === 'RECURRING_SEND_UNCLEAR'
		? t('rechnungswerk', 'Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.')
		: t('rechnungswerk', 'Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.')
})
const headerTitle = computed(() => {
	if (isOrder.value) {
		return orderTitle.value.trim() || t('rechnungswerk', 'Neuer Auftrag')
	}
	if (isRecurring.value) {
		return recurring.value?.name?.trim() || seriesName.value.trim() || t('rechnungswerk', 'Neue Serie')
	}
	if (invoice.value) {
		return invoice.value.number ?? t('rechnungswerk', 'Entwurf')
	}
	return isQuote.value ? t('rechnungswerk', 'Neues Angebot') : t('rechnungswerk', 'Neue Rechnung')
})

const roundingAdjustmentCents = computed(() => {
	if (form.roundingAdjustmentCents === '') {
		return 0
	}
	const euros = Number(form.roundingAdjustmentCents)
	const cents = Math.round(euros * 100)
	return Number.isSafeInteger(cents) ? cents : 0
})

// Spiegelt InvoiceService::MAX_ROUNDING_ADJUSTMENT_CENTS.
const roundingAdjustmentInvalid = computed(() => Math.abs(roundingAdjustmentCents.value) > 99)

const totals = computed(() => computeTotals([
	...items.value.map(i => ({
		taxRateBp: i.taxRateBp,
		lineTotalCents: lineTotalCents(i.quantity, euroInputToE4(i.priceInput)),
	})),
	...deductions.value,
], taxExempt.value, roundingAdjustmentCents.value))

const overpaid = computed(() => isFinal.value && invoice.value?.status === 'draft' && (totals.value.subtotalCents < 0 || totals.value.totalCents < 0))
const roundingExceedsRest = computed(() => totals.value.subtotalCents >= 0 && totals.value.totalCents >= totals.value.roundingAdjustmentCents)

const totalsTaxCents = computed(() => totals.value.taxBreakdown.reduce((sum, row) => sum + row.taxCents, 0))

// Bumped on every navigation-driven (re-)load below; load()/initNew() compare
// the token they were called with against the current value after their
// await so a slow, superseded request can't clobber a newer one's state when
// the user navigates between invoices faster than the response arrives.
let navToken = 0

onMounted(async () => {
	const token = ++navToken
	try {
		await Promise.all([productStore.fetchAll(), settingsStore.fetch(), textSnippetStore.ensureLoaded()])
		if (token !== navToken) {
			return
		}
		if (props.id) {
			await load(Number(props.id), token)
		} else {
			await initNew(token)
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	}
})

// invoice-new and invoice-detail share this component, so Vue Router reuses
// the instance on SPA navigation between them — onMounted does not run again
// (#109). Reset and re-initialise here instead of forcing a remount via a
// keyed router-view: save() swaps /invoices/new to /invoices/{id} while the
// finalize/preview flow is still running on this instance, and a remount
// would strand that flow on a dead instance.
// Also react to the document mode (route name): the same component instance
// backs both invoice and quote editors, so navigating invoice→quote keeps the
// instance and only the route name changes.
watch(() => [route.name, props.id] as const, async ([, newId]) => {
	const token = ++navToken
	try {
		if (!newId) {
			resetEditor()
			await initNew(token)
		} else {
			// Reload when the id differs OR the loaded document's type no longer
			// matches the current mode. A series id and its template id differ.
			const currentId = isRecurring.value ? recurring.value?.id : invoice.value?.id
			const modeMismatch = invoice.value !== null && (
				(invoice.value.invoiceType === 'quote') !== isQuote.value
				|| (invoice.value.invoiceType === 'order') !== isOrder.value
				|| (isRecurring.value && invoice.value.invoiceType !== 'recurring_template')
				|| (!isRecurring.value && invoice.value.invoiceType === 'recurring_template')
			)
			if (currentId !== Number(newId) || modeMismatch) {
				resetEditor()
				await load(Number(newId), token)
			}
		}
		// invoice.value.id === newId and same mode: our own router.replace after
		// creating the draft — state is already current, nothing to do.
	} catch (e) {
		fail(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	}
})

/** Blank editor state for a fresh invoice (SPA navigation, no remount). */
function resetEditor() {
	openAdvances.value = []
	invoice.value = null
	recurring.value = null
	recurringPreviewPeriods.value = []
	runsFailed.value = false
	recurringRuns.value = []
	unknownPlaceholders.value = []
	recurringFromInvoiceId.value = null
	seriesName.value = ''
	orderTitle.value = ''
	Object.assign(schedule, emptySchedule())
	catchUp.value = false
	savedSchedule = null
	items.value = [emptyItem()]
	notes.value = []
	error.value = ''
	notice.value = ''
	sendDialogOpen.value = false
	previewOpen.value = false
	previewUrl.value = ''
	dialog.value = null
	moreOpen.value = false
	Object.assign(form, emptyForm())
	savedState = null
	formReady.value = false
	saveWarnings.value = []
	automationFailure.value = null
}

/** Fill the shared editor form without changing which document owns it. */
function fillForm(detail: InvoiceDetail) {
	form.customerId = detail.customerId ?? null
	form.recipientName = detail.recipientName ?? ''
	form.recipientEmail = detail.recipientEmail ?? ''
	form.recipientAddressAddition = detail.recipientAddressAddition ?? ''
	form.recipientAddress = detail.recipientAddress ?? ''
	form.recipientPostalCode = detail.recipientPostalCode ?? ''
	form.recipientCity = detail.recipientCity ?? ''
	form.recipientCountry = detail.recipientCountry ?? 'DE'
	form.recipientVatId = detail.recipientVatId ?? ''
	form.supplierNumber = detail.supplierNumber ?? ''
	form.recipientCustomerNumber = detail.recipientCustomerNumber ?? ''
	form.recipientContactId = detail.recipientContactId ?? ''
	form.recipientContactPerson = detail.recipientContactPerson ?? ''
	form.recipientPhone = detail.recipientPhone ?? ''
	form.sellerContactPerson = detail.sellerContactPerson ?? ''
	form.sellerContactPhone = detail.sellerContactPhone ?? ''
	form.sellerContactEmail = detail.sellerContactEmail ?? ''
	// Single date lives in the first ("von") field; a filled "bis" makes it a period.
	form.performancePeriodStart = detail.performancePeriodStart ?? detail.performanceDate ?? ''
	form.performancePeriodEnd = detail.performancePeriodEnd ?? ''
	form.referenceNumber = detail.referenceNumber ?? ''
	form.orderNumber = detail.orderNumber ?? ''
	form.buyerReference = detail.buyerReference ?? ''
	form.contractNumber = detail.contractNumber ?? ''
	form.projectReference = detail.projectReference ?? ''
	moreOpen.value = [form.referenceNumber, form.orderNumber, isQuote.value ? '' : form.buyerReference, form.contractNumber, form.projectReference].some(v => v.trim() !== '')
	notes.value = [...(detail.notes ?? [])]
	form.specialTaxCase = detail.specialTaxCase ?? ''
	form.taxExemptionReason = detail.taxExemptionReason ?? ''
	form.greeting = detail.greeting ?? ''
	form.extraText = detail.extraText ?? ''
	form.paymentTermDays = detail.paymentTermDays ?? ''
	form.paymentMethod = detail.paymentMethod ?? 'transfer'
	form.mandateId = detail.mandateId ?? null
	form.roundingAdjustmentCents = detail.roundingAdjustmentCents
		? (detail.roundingAdjustmentCents / 100).toFixed(2)
		: ''
	form.discountTerms = detail.discountTerms ?? ''
	form.validUntil = detail.validUntil ?? ''
	orderTitle.value = detail.orderTitle ?? ''
	form.offerFreeform = detail.offerFreeform ?? false
	const own = detail.invoiceType === 'cancellation' ? detail.items : detail.items.filter(item => item.advanceInvoiceId == null)
	items.value = own.length > 0 ? own.map(itemFromInvoiceItem) : [emptyItem()]
}

function resetSchedule(today = '') {
	Object.assign(schedule, emptySchedule(), {
		startDate: today,
		anchorDay: today ? Number(today.slice(-2)) : 1,
	})
}

function syncRecurringAnchorDay() {
	if (readonly.value || !/^\d{4}-\d{2}-\d{2}$/.test(schedule.startDate)) {
		return
	}
	const [year, month, day] = schedule.startDate.split('-').map(Number)
	const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
	if (day !== Math.min(schedule.anchorDay, daysInMonth)) {
		schedule.anchorDay = Math.min(day, daysInMonth)
	}
}

/** Defaults for a new invoice or series, including an optional invoice source. */
async function initNew(token: number = navToken) {
	const s = settingsStore.settings
	if (isRecurring.value) {
		resetSchedule(s?.today ?? '')
	}
	form.greeting = textSnippetStore.defaultContent(snippetDocType.value, 'opening')
	form.extraText = textSnippetStore.defaultContent(snippetDocType.value, 'closing')
	form.paymentTermDays = isQuote.value ? '' : (s?.defaultPaymentTermDays ?? '')
	customerTerm = false

	let source: InvoiceDetail | null = null
	if (isRecurring.value && typeof route.query.fromInvoiceId === 'string') {
		const sourceId = Number(route.query.fromInvoiceId)
		if (Number.isInteger(sourceId) && sourceId > 0) {
			source = await invoiceStore.get(sourceId)
			if (token !== navToken) {
				return
			}
			if (adoptCompany(source.companyId)) {
				await settingsStore.fetch()
				if (token !== navToken) {
					return
				}
			}
			recurringFromInvoiceId.value = sourceId
			fillForm(source)
		}
	}

	if (!source) {
		let mine = { person: '', phone: '', email: '' }
		try {
			mine = await getMyContact()
		} catch {
			// The company contact is the fallback.
		}
		if (token !== navToken) {
			return
		}
		form.sellerContactPerson = mine.person || (s?.contactPerson ?? '')
		form.sellerContactPhone = mine.phone || (s?.contactPhone ?? '')
		form.sellerContactEmail = mine.email || (s?.contactEmail ?? '')
	}
	markSaved()
}

const isNewDocument = computed(() => invoice.value === null && recurring.value === null)
const sender = computed(() => {
	if (!multipleCompanies.value) { return null }
	const own = recurring.value?.companyId ?? invoice.value?.companyId
	return own == null ? currentCompany.value : (companies.value.find(c => c.id === own) ?? null)
})
const companyLock = computed<'archived' | 'werkplus' | null>(() => {
	const company = isNewDocument.value && !props.id ? sender.value : null
	if (company?.archived) { return 'archived' }
	return company && !company.first && !companiesEnabled() ? 'werkplus' : null
})
/** Until the settings of the new company are here, the draft still carries those of the old one. */
const switchPending = ref(false)
const saveBlocked = computed(() => switchPending.value || companyLock.value !== null)
const senderDetail = computed(() => {
	const s = settingsStore.settings
	if (!s || s.id !== sender.value?.id) { return '' }
	const parts = [(s.companyAddress ?? '').split('\n').map(line => line.trim()).filter(line => line !== '').join(', ')]
	const today = (s.today ?? '').split('-').map(Number)
	if (isNewDocument.value && !isOrder.value && !isRecurring.value && today.length === 3) {
		const [format, mode, counter, year] = isQuote.value
			? [s.quoteNumberFormat || 'AN-{YYYY}-{####}', s.quoteNumberResetMode, s.quoteNumberCounter, s.quoteNumberCounterYear]
			: [s.numberFormat || 'RE-{YYYY}-{####}', s.numberResetMode, s.numberCounter, s.numberCounterYear]
		const last = mode === 'continuous' || year === today[0] ? counter : 0
		parts.push(t('rechnungswerk', 'nächste Nummer {number}', { number: previewInvoiceNumber(format, last + 1, today[0], today[1], today[2]) }, undefined, { escape: false }))
	}
	return parts.filter(part => part !== '').join(' · ')
})

const hasStartedDraft = () => isNewDocument.value && hasUnsavedChanges()
setDraftCheck(hasStartedDraft)
// An answer that arrives later must not switch the company of the next view.
let left = false
onUnmounted(() => {
	clearDraftCheck(hasStartedDraft)
	left = true
	navToken++
})

/** A company without VAT sets every line to 0 %, so the rates before that are kept here. */
const ratesWithVat = new WeakMap<EditorItem, number>()

function exchangeTaxRates(before: Settings | null, after: Settings | null) {
	if (!after || after.smallBusiness) { return }
	for (const item of items.value) {
		const unused = item.name.trim() === '' && item.description.trim() === ''
		if (before?.smallBusiness) {
			const productRate = productStore.products.find(p => p.id === item.productId)?.defaultTaxRateBp
			item.taxRateBp = (unused ? undefined : ratesWithVat.get(item) ?? productRate) ?? after.defaultTaxRateBp
		} else if (unused && item.taxRateBp === before?.defaultTaxRateBp) {
			item.taxRateBp = after.defaultTaxRateBp
		}
	}
}

// A started new document keeps its content; only what came from the other company is exchanged.
watch(companyId, async () => {
	if (!isNewDocument.value || props.id || !formReady.value) { return }
	const before = settingsStore.settings
	form.mandateId = null
	if (!before?.smallBusiness) {
		items.value.forEach(item => ratesWithVat.set(item, item.taxRateBp))
	}
	switchPending.value = true
	try {
		await settingsStore.fetch()
	} catch (e) {
		fail(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
		return
	}
	switchPending.value = false
	const after = settingsStore.settings
	exchangeTaxRates(before, after)
	if (!isQuote.value && !customerTerm && form.paymentTermDays === (before?.defaultPaymentTermDays ?? '')) {
		form.paymentTermDays = after?.defaultPaymentTermDays ?? ''
	}
	for (const [field, key] of [['sellerContactPerson', 'contactPerson'], ['sellerContactPhone', 'contactPhone'], ['sellerContactEmail', 'contactEmail']] as const) {
		if (form[field] === (before?.[key] ?? '')) {
			form[field] = after?.[key] ?? ''
		}
	}
	if (form.taxExemptionReason !== '' && form.taxExemptionReason === before?.exemptDomesticReasonDefault) {
		form.taxExemptionReason = after?.exemptDomesticReasonDefault ?? ''
	}
})

async function load(id: number, token: number = navToken) {
	let series: RecurringSeries | null = null
	let detail: InvoiceDetail
	if (isRecurring.value) {
		series = await recurringStore.get(id)
		// The run list is supplementary: without it the server still guards the rhythm.
		const [preview, runs] = await Promise.all([recurringStore.preview(id), recurringStore.runs(id).catch(() => null)])
		if (token !== navToken) {
			return
		}
		detail = series.template
		recurringPreviewPeriods.value = preview.periods ?? []
		recurringRuns.value = runs ?? []
		runsFailed.value = runs === null
		unknownPlaceholders.value = series.unknownPlaceholders ?? []
	} else {
		// Quotes and invoices share ids but have different endpoints.
		detail = isOrder.value ? await getOrder(id) : await docStore.value.get(id)
		loadAutomationFailure(detail, token)
	}
	if (token !== navToken) {
		return
	}
	if (left) {
		return
	}
	if (adoptCompany(series?.companyId ?? detail.companyId)) {
		await settingsStore.fetch()
		if (token !== navToken) {
			return
		}
	}
	openAdvances.value = []
	loadOpenAdvances(detail, token)
	recurring.value = series
	invoice.value = detail
	recurringFromInvoiceId.value = null
	if (series) {
		seriesName.value = series.name
		Object.assign(schedule, scheduleFromSeries(series))
	} else {
		seriesName.value = ''
		Object.assign(schedule, emptySchedule())
	}
	fillForm(detail)
	markSaved()
}

/** Only a hint: without it the server still refuses to commit. */
async function loadOpenAdvances(detail: InvoiceDetail, token: number) {
	if (detail.billingKind !== 'final' || detail.status !== 'draft' || detail.orderId == null) { return }
	const order = await getOrder(detail.orderId).catch(() => null)
	if (order === null || token !== navToken) { return }
	openAdvances.value = order.invoices
		.filter(inv => inv.billingKind === 'partial' && (inv.status === 'draft' || (inv.status === 'committed' && inv.paymentStatus !== 'paid')))
		.map(inv => inv.number ?? t('rechnungswerk', '(Entwurf)'))
}

function addNote() {
	notes.value.push('')
}

// A late answer must not bring back a warning that sending has settled.
let failureRequest = 0
async function loadAutomationFailure(detail: InvoiceDetail, token: number) {
	if (isQuote.value || detail.recurringId == null) {
		return
	}
	try {
		const request = ++failureRequest
		const runs = await recurringStore.runs(detail.recurringId)
		if (token === navToken && request === failureRequest) {
			automationFailure.value = runs.find(run => run.invoiceId === detail.id && run.openFailure !== null) ?? null
		}
	} catch {
		// Supplementary, the invoice itself is complete without it.
	}
}

async function loadRuns(seriesId: number) {
	try {
		const runs = await recurringStore.runs(seriesId)
		if (seriesId === (recurring.value?.id ?? null)) {
			recurringRuns.value = runs
			runsFailed.value = false
		}
	} catch {
		// The run list is supplementary; a failing fetch must not block saving.
	}
}
function removeNote(i: number) {
	notes.value.splice(i, 1)
}

function onCustomerSelect(c: Customer) {
	form.customerId = c.id
	form.recipientName = c.name
	form.recipientContactId = ''
	form.recipientEmail = c.email ?? ''
	form.recipientAddressAddition = c.addressAddition ?? ''
	form.recipientAddress = c.address ?? ''
	form.recipientPostalCode = c.postalCode ?? ''
	form.recipientCity = c.city ?? ''
	form.recipientCountry = c.country ?? 'DE'
	form.recipientVatId = c.vatId ?? ''
	form.supplierNumber = c.supplierNumber ?? ''
	form.recipientCustomerNumber = c.customerNumber ?? ''
	form.recipientContactPerson = c.contactPerson ?? ''
	form.recipientPhone = c.phone ?? ''
	// Customer default carries over to the invoice header (per-line tax stays per item).
	if (c.defaultPaymentTermDays != null) {
		form.paymentTermDays = c.defaultPaymentTermDays
		customerTerm = true
	}
}

function onContactSelect(c: ContactMatch) {
	// Ad-hoc Nextcloud contact: no longer tied to a saved customer.
	form.customerId = null
	form.recipientName = c.name
	form.recipientEmail = c.email
	if (c.phone) {
		form.recipientPhone = c.phone
	}
	// Ein Nextcloud-Kontakt kennt keinen Adresszusatz; ein Rest vom vorher
	// gewaehlten Kunden darf nicht stehenbleiben.
	form.recipientAddressAddition = ''
	form.supplierNumber = ''
	form.recipientCustomerNumber = ''
	form.recipientAddress = c.address
	form.recipientPostalCode = c.postalCode
	form.recipientCity = c.city
	if (c.country) {
		form.recipientCountry = c.country
	}
}

function buildInput(): InvoiceInput {
	// Only the first field set → single performance date (BT-72); both fields set
	// → billing period (BG-14). Never persist both shapes at once.
	const von = form.performancePeriodStart
	const bis = form.performancePeriodEnd
	const dates = (von && bis)
		? { performanceDate: '', performancePeriodStart: von, performancePeriodEnd: bis }
		: { performanceDate: von || bis || '', performancePeriodStart: '', performancePeriodEnd: '' }
	const input: InvoiceInput = {
		...form,
		...dates,
		paymentTermDays: form.paymentTermDays === '' ? null : Number(form.paymentTermDays),
		roundingAdjustmentCents: roundingAdjustmentCents.value,
		notes: notes.value.map(n => n.trim()).filter(n => n !== ''),
		items: items.value
			.filter(i => i.name.trim() !== '')
			.map(i => ({
				productId: i.productId,
				name: i.name.trim(),
				description: i.description.trim() === '' ? null : i.description.trim(),
				// Rohtext statt vorberechneter Zahl, genau wie der Preis seit #180: der
				// Server wertet aus und prueft, mit derselben Regel wie das Formular.
				// Vorher ging hier der normalisierte Wert raus ("12.5"), den die jetzt
				// eng gefasste deutsche Regel zu Recht ablehnen wuerde (#223).
				quantity: i.quantity,
				unitCode: i.unitCode,
				unitLabel: i.unitLabel.trim() === '' ? null : i.unitLabel.trim(),
				// Rohtext statt vorberechneter Zahl: der Server rechnet um und prueft (#180).
				unitPriceInput: i.priceInput,
				taxRateBp: i.taxRateBp,
			})),
	}
	// Keep the payloads type-clean: a quote carries validity + freibleibend but no
	// payment term / discount; an invoice carries the reverse. Never write a
	// field of one document type onto the other.
	if (isQuote.value) {
		input.validUntil = form.validUntil === '' ? null : form.validUntil
		input.offerFreeform = form.offerFreeform
		input.paymentTermDays = null
		input.discountTerms = null
	} else {
		delete input.validUntil
		delete input.offerFreeform
	}
	if (isOrder.value) {
		input.orderTitle = orderTitle.value.trim()
		delete input.roundingAdjustmentCents
		delete input.discountTerms
	}
	if (isAdvance.value) {
		// Set by the order; the server refuses these fields on an advance.
		delete input.items
		delete input.customerId
		delete input.specialTaxCase
		delete input.taxExemptionReason
		delete input.roundingAdjustmentCents
		delete input.discountTerms
	}
	if (isFinal.value) {
		delete input.customerId
		delete input.specialTaxCase
		delete input.taxExemptionReason
	}
	return input
}

let leaveTarget: string | null = null

function runRhythmChanged(): boolean {
	if (savedSchedule === null) {
		return true
	}
	return schedule.intervalMonths !== savedSchedule.intervalMonths
		|| schedule.anchorDay !== savedSchedule.anchorDay
		|| schedule.startDate !== savedSchedule.startDate
}

function shouldConfirmCatchUp(): boolean {
	if (!isRecurring.value || schedule.startDate === '') {
		return false
	}
	const today = settingsStore.settings?.today
	if (!today || schedule.startDate >= today) {
		return false
	}
	// A template-only edit or a new end does not change the already stored rhythm.
	return recurring.value === null || runRhythmChanged()
}

function currentEditorInput(): InvoiceInput | RecurringInput {
	return isRecurring.value
		? makeRecurringInput(buildInput(), seriesName.value, schedule, recurringFromInvoiceId.value, catchUp.value)
		: buildInput()
}

function markSaved(state: string = JSON.stringify(currentEditorInput())) {
	savedState = state
	savedSchedule = { ...schedule }
	formReady.value = true
}

function hasUnsavedChanges(): boolean {
	return !readonly.value && savedState !== null && JSON.stringify(currentEditorInput()) !== savedState
}

// Cancel at once and navigate again on discard: a guard left pending desyncs the URL on repeated back.
function confirmLeave(to: RouteLocationNormalized): boolean {
	if (!hasUnsavedChanges()) {
		return true
	}
	leaveTarget = to.fullPath
	dialog.value = 'leave'
	return false
}

function answerLeave(leave: boolean) {
	dialog.value = null
	const target = leaveTarget
	leaveTarget = null
	if (leave && target !== null) {
		savedState = null
		router.push(target)
	}
}

// Update covers switching documents within the same route record.
onBeforeRouteLeave(confirmLeave)
onBeforeRouteUpdate(confirmLeave)

// Reload and closing the tab only allow the browser's own prompt.
function onBeforeUnload(event: BeforeUnloadEvent) {
	if (hasUnsavedChanges()) {
		event.preventDefault()
	}
}
onMounted(() => window.addEventListener('beforeunload', onBeforeUnload))
onUnmounted(() => {
	window.removeEventListener('beforeunload', onBeforeUnload)
	window.clearInterval(clockTimer)
})

async function save(confirmed = false): Promise<InvoiceDetail | RecurringSeries | null> {
	if (recurringLocked.value || orderLocked.value) { return null }
	if (isRecurring.value && !confirmed && shouldConfirmCatchUp()) {
		catchUp.value = false
		dialog.value = 'catchUp'
		return null
	}
	error.value = ''
	saving.value = true
	try {
		if (isRecurring.value) {
			const input = makeRecurringInput(
				buildInput(),
				seriesName.value,
				schedule,
				recurringFromInvoiceId.value,
				catchUp.value,
			)
			const created = recurring.value === null
			const saved = created
				? await recurringStore.create(input)
				: await recurringStore.update(recurring.value.id, input)
			recurring.value = saved
			invoice.value = saved.template
			seriesName.value = saved.name
			Object.assign(schedule, scheduleFromSeries(saved))
			recurringPreviewPeriods.value = saved.preview?.periods ?? []
			unknownPlaceholders.value = saved.unknownPlaceholders ?? []
			saveWarnings.value = saved.warnings ?? []
			recurringFromInvoiceId.value = null
			loadRuns(saved.id)
			// Before the replace below, so switching to the detail route does not ask.
			markSaved(JSON.stringify(makeRecurringInput(buildInput(), saved.name, schedule, null, catchUp.value)))
			if (created) {
				router.replace({ name: 'recurring-detail', params: { id: String(saved.id) } })
			}
			return saved
		}

		const input = buildInput()
		if (isOrder.value) {
			const order = props.id ? await updateOrder(Number(props.id), input) : await createOrder(input)
			// Before the navigation below, so leaving does not ask.
			savedState = null
			router.push({ name: 'order-detail', params: { id: String(order.id) } })
			return order
		}
		const created = !invoice.value
		const detail: InvoiceDetail = invoice.value
			? await docStore.value.update(invoice.value.id, input)
			: await docStore.value.create(input)
		invoice.value = detail
		saveWarnings.value = detail.warnings ?? []
		// Before the replace below, so switching to the detail route does not ask.
		markSaved(JSON.stringify(input))
		if (created) {
			router.replace({ name: detailRoute.value, params: { id: String(detail.id) } })
		}
		return detail
	} catch (e) {
		fail(e, t('rechnungswerk', 'Speichern fehlgeschlagen'))
		return null
	} finally {
		saving.value = false
	}
}

/**
 * Save the draft first so the preview reflects the current form state, then
 * show the watermarked preview PDF in a dialog.
 */
async function openPreview() {
	const saved = await save()
	if (!saved) {
		return
	}
	previewUrl.value = isQuote.value ? quotePreviewUrl(saved.id) : invoicePreviewUrl(saved.id)
	previewOpen.value = true
}
function onPreviewUpdateOpen(value: boolean) {
	if (!value) {
		previewOpen.value = false
		previewUrl.value = ''
	}
}

function askFinalize() {
	dialog.value = 'finalize'
}
function askDelete() {
	dialog.value = 'delete'
}
function askCancel() {
	dialog.value = 'cancel'
}
function askConvert() {
	dialog.value = 'convert'
}
function askRevise() {
	dialog.value = 'revise'
}
function closeCatchUp() {
	dialog.value = null
	catchUp.value = false
}
async function confirmCatchUp() {
	dialog.value = null
	await save(true)
}

/** A committed quote can be revised unless it was already converted or superseded (mirrors backend). */
const canReviseQuote = computed(() => isQuote.value && invoice.value?.status === 'committed'
	&& !['converted', 'superseded'].includes(invoice.value?.quoteStatus ?? ''))

/** Whether a committed quote can still be turned into an invoice (mirrors backend). */
const canConvertQuote = computed(() =>
	isQuote.value && invoice.value?.status === 'committed'
	&& ['open', 'expired', 'accepted'].includes(invoice.value?.quoteStatus ?? ''))
/** Whether a committed quote is still awaiting a decision (open/expired). */
const canDecideQuote = computed(() =>
	isQuote.value && invoice.value?.status === 'committed'
	&& ['open', 'expired'].includes(invoice.value?.quoteStatus ?? ''))

function checkEInvoice() {
	if (invoice.value) {
		router.push({ name: 'einvoice-check', query: { invoice: String(invoice.value.id) } })
	}
}

function downloadPdf() {
	if (!invoice.value) {
		return
	}
	if (isQuote.value) {
		downloadQuotePdf(invoice.value.id)
	} else {
		downloadInvoicePdf(invoice.value.id)
	}
}

function createSeries() {
	if (!recurringEnabled()) { return }
	if (!invoice.value) {
		return
	}
	router.push({
		name: 'recurring-new',
		query: { fromInvoiceId: String(invoice.value.id) },
	})
}

async function doFinalize() {
	dialog.value = null
	const saved = await save()
	if (!saved) {
		return
	}
	saving.value = true
	try {
		const committed = await docStore.value.commit(saved.id)
		loadAutomationFailure(committed, navToken)
		invoice.value = committed
		notice.value = ''
		if (isQuote.value) {
			notice.value = t('rechnungswerk', 'Angebot festgeschrieben.')
		} else {
			// The commit response carries a transient DATEV hand-off result that is
			// not part of the persisted invoice — surface it as feedback.
			const datevMailSent = (committed as InvoiceDetail & { datevMailSent?: boolean | null }).datevMailSent
			if (datevMailSent === true) {
				notice.value = t('rechnungswerk', 'Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.')
			} else if (datevMailSent === null) {
				error.value = t('rechnungswerk', 'Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden" lässt sich die Rechnung nachsenden.')
			}
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'Festschreiben fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doAccept() {
	if (!invoice.value) {
		return
	}
	saving.value = true
	error.value = ''
	try {
		invoice.value = await quoteStore.accept(invoice.value.id)
		notice.value = t('rechnungswerk', 'Angebot als angenommen markiert.')
	} catch (e) {
		fail(e, t('rechnungswerk', 'Aktion fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doReject() {
	if (!invoice.value) {
		return
	}
	saving.value = true
	error.value = ''
	try {
		invoice.value = await quoteStore.reject(invoice.value.id)
		notice.value = t('rechnungswerk', 'Angebot als abgelehnt markiert.')
	} catch (e) {
		fail(e, t('rechnungswerk', 'Aktion fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doConvert() {
	dialog.value = null
	if (!invoice.value) {
		return
	}
	saving.value = true
	error.value = ''
	try {
		const created = await quoteStore.convert(invoice.value.id)
		// Land on the new invoice draft so the user can finalise it.
		router.push({ name: 'invoice-detail', params: { id: String(created.id) } })
	} catch (e) {
		fail(e, t('rechnungswerk', 'Übernahme fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

function askOrder() {
	orderTitle.value = ''
	dialog.value = 'order'
}

async function doCreateOrder() {
	dialog.value = null
	if (!invoice.value) {
		return
	}
	saving.value = true
	error.value = ''
	try {
		const order = await createOrder({ quoteId: invoice.value.id, orderTitle: orderTitle.value.trim() })
		router.push({ name: 'order-detail', params: { id: String(order.id) } })
	} catch (e) {
		fail(e, t('rechnungswerk', 'Anlegen fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doRevise() {
	dialog.value = null
	if (!invoice.value) {
		return
	}
	saving.value = true
	error.value = ''
	try {
		const draft = await quoteStore.revise(invoice.value.id)
		// Land on the new revision draft so the user can adjust and finalise it.
		router.push({ name: 'quote-detail', params: { id: String(draft.id) } })
	} catch (e) {
		fail(e, t('rechnungswerk', 'Revidieren fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doSend(data: { to: string, subject: string, body: string }) {
	if (!invoice.value) {
		return
	}
	sending.value = true
	error.value = ''
	try {
		const result = isQuote.value
			? await sendQuote(invoice.value.id, data)
			: await sendInvoice(invoice.value.id, data)
		auditRefresh.value++
		failureRequest++
		automationFailure.value = null
		sendDialogOpen.value = false
		notice.value = sendNotice(isQuote.value, data.to, result.attachments?.length ?? 0)
	} catch (e) {
		fail(e, t('rechnungswerk', 'Versand fehlgeschlagen'))
	} finally {
		sending.value = false
	}
}

async function doDelete() {
	dialog.value = null
	if (isRecurring.value) {
		if (!recurring.value) {
			backToList()
			return
		}
		saving.value = true
		try {
			await recurringStore.remove(recurring.value.id)
			savedState = null
			backToList()
		} catch (e) {
			fail(e, t('rechnungswerk', 'Löschen fehlgeschlagen'))
		} finally {
			saving.value = false
		}
		return
	}
	if (!invoice.value) {
		backToList()
		return
	}
	saving.value = true
	try {
		await docStore.value.remove(invoice.value.id)
		// The deletion was confirmed already; nothing is left to lose.
		savedState = null
		backToList()
	} catch (e) {
		fail(e, t('rechnungswerk', 'Löschen fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

function openDebitReturn() {
	dialog.value = 'debitReturn'
}

async function doDebitReturn(reason: string) {
	dialog.value = null
	if (!invoice.value) {
		return
	}
	saving.value = true
	try {
		const message = await submitDebitReturn(invoice.value.id, invoice.value.number, reason)
		await load(invoice.value.id)
		notice.value = message
	} catch (e) {
		fail(e, t('rechnungswerk', 'Aktion fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doCancel() {
	dialog.value = null
	if (!invoice.value) {
		return
	}
	saving.value = true
	try {
		const storno = await invoiceStore.cancel(invoice.value.id)
		const datevMailSent = (storno as InvoiceDetail & { datevMailSent?: boolean | null }).datevMailSent
		await load(storno.id)
		notice.value = ''
		if (datevMailSent === true) {
			notice.value = t('rechnungswerk', 'Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.')
		} else if (datevMailSent === null) {
			error.value = t('rechnungswerk', 'Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden" lässt sich der Stornobeleg nachsenden.')
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'Stornieren fehlgeschlagen'))
	} finally {
		saving.value = false
	}
}

async function doSendToDatev() {
	if (!invoice.value) {
		return
	}
	datevSending.value = true
	error.value = ''
	notice.value = ''
	try {
		const result = await sendInvoiceToDatev(invoice.value.id)
		await load(invoice.value.id)
		if (result.sent) {
			notice.value = t('rechnungswerk', 'Rechnung wurde an DATEV gesendet.')
		} else {
			error.value = t('rechnungswerk', 'Der DATEV-Versand ist fehlgeschlagen.')
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'DATEV-Versand fehlgeschlagen'))
	} finally {
		datevSending.value = false
	}
}

function backToList() {
	router.push({ name: listRoute.value })
}

function fail(e: unknown, fallback: string) {
	error.value = (e as { message?: string }).message ?? fallback
	console.error('[rechnungswerk] editor:', e)
}
</script>

<style scoped>
/* Layout/cards/inputs/chips live in the shared src/css/app.css. Only the
   editor-specific header and the optional-fields disclosure stay local. */
.rw-editor-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	margin-bottom: 16px;
}
.rw-editor-head :deep(.breadcrumb) {
	flex: 1 1 auto;
	min-width: 0;
}
@media (max-width: 700px) {
	.rw-editor-head {
		flex-wrap: wrap;
	}
	.rw-editor-head :deep(.breadcrumb) {
		flex-basis: 100%;
	}
}
/* Section header with an inline "insert template" action (#126/#141). */
.rw-section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
}
.rw-section-head h3 {
	margin: 0;
}
.more {
	margin-top: 8px;
}
.rw-note-row {
	display: flex;
	align-items: center;
	gap: 8px;
	margin-bottom: 8px;
}
.rw-note-row .rw-input {
	flex: 1 1 auto;
}
.more summary {
	cursor: pointer;
	color: var(--color-text-maxcontrast);
}
/* Keep the "Zahlungsziel (Tage)" label on one line so the field stays aligned
   with the neighbouring boxes. */
.payterm-days {
	flex: 0 0 170px;
}
.payterm-days > span {
	white-space: nowrap;
}
/* Keep the read-only invoice number compact so the date pickers get the room. */
.invoice-no {
	flex: 0 1 180px;
}
/* Freibleibend checkbox (quote mode): align the box with the neighbouring inputs. */
.rw-checkbox-field {
	justify-content: flex-end;
}
.rw-checkbox-row {
	display: flex;
	align-items: center;
	gap: 8px;
	min-height: 34px;
}
.rw-checkbox-row input[type="checkbox"] {
	width: 16px;
	height: 16px;
	flex: 0 0 auto;
	margin: 0;
}
/* A4-portrait preview needs real height; the browser's PDF viewer fills the frame. */
.preview-frame {
	width: 100%;
	height: min(75vh, 1000px);
	border: none;
	display: block;
}
.rw-order-title {
	margin-top: 12px;
}
.rw-resume-choice {
	display: flex;
	align-items: flex-start;
	gap: 8px;
	margin-top: 12px;
}
.rw-resume-choice input {
	margin-top: 3px;
}
.rw-recurring-preview {
	margin-top: 12px;
}
.rw-recurring-preview ol {
	padding-inline-start: 20px;
}
.rw-doc-link {
	text-decoration: underline dotted;
	text-underline-offset: 3px;
}
.rw-doc-link:hover,
.rw-doc-link:focus-visible {
	color: var(--color-primary-element);
	text-decoration-style: solid;
}
.rw-finalize-sender {
	margin-top: 12px;
}
</style>

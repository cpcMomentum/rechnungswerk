<template>
	<div class="rw-view rw-view--narrow">
		<h2 class="rw-settings-title">{{ t('rechnungswerk', 'Verwaltung') }}</h2>

		<div ref="errorAnchor">
			<NcNoteCard v-if="error" type="error" :text="error" />
		</div>

		<div v-if="form" class="rw-settingspage">
			<RwSettingsNav
				:groups="navGroups"
				:modelValue="activeSection"
				:ariaLabel="t('rechnungswerk', 'Einstellungs-Navigation')"
				@update:modelValue="activeSection = $event" />

			<div class="rw-settingspage__content">
				<section v-if="multipleCompanies && currentCompany && !SHARED_SECTIONS.includes(activeSection)" class="rw-section" data-test="settings-company">
					<CompanyBadge :company="currentCompany" :detail="t('rechnungswerk', 'Diese Angaben gelten nur für diese Firma.')" />
				</section>
				<section v-show="activeSection === 'firmen'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Firmen') }}</h3>
					<CompaniesSection @edit="editCompany" />
				</section>
				<!-- Firma -->
				<section v-show="activeSection === 'firma'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Firma') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Firmenname') }}</span>
						<input v-model="form.companyName" class="rw-input" type="text" /></label>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Adresse') }}</span>
						<textarea v-model="form.companyAddress" class="rw-input" rows="3" /></label>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'USt-IdNr.') }}</span>
							<input v-model="form.vatId" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Steuernummer') }}</span>
							<input v-model="form.taxNumber" class="rw-input" type="text" /></label>
					</div>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Registergericht') }}</span>
							<input v-model="form.registerCourt" class="rw-input" type="text"
								:placeholder="t('rechnungswerk', 'z. B. Amtsgericht Stuttgart')" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Registernummer') }}</span>
							<input v-model="form.registerNumber" class="rw-input" type="text"
								:placeholder="t('rechnungswerk', 'z. B. HRB 12345')" /></label>
					</div>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Sitz') }}</span>
							<input v-model="form.registeredOffice" class="rw-input" type="text"
								:placeholder="t('rechnungswerk', 'z. B. Stuttgart')" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Webseite') }}</span>
							<input v-model="form.website" class="rw-input" type="text"
								:placeholder="t('rechnungswerk', 'z. B. www.beispiel.de')" /></label>
					</div>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Geschäftsführung oder Vorstand') }}</span>
						<input v-model="form.management" class="rw-input" type="text"
							:placeholder="t('rechnungswerk', 'z. B. Geschäftsführer: Max Mustermann')" /></label>
					<p class="rw-hint">{{ t('rechnungswerk', 'Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.') }}</p>
					<NcNoteCard v-if="!hasSellerIdentifier" type="warning"
						:heading="t('rechnungswerk', 'Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus.')"
						:text="t('rechnungswerk', 'Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.')" />
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Ansprechpartner') }}</span>
							<input v-model="form.contactPerson" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Telefon') }}</span>
							<input v-model="form.contactPhone" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Kontakt-E-Mail') }}</span>
							<input v-model="form.contactEmail" class="rw-input" type="email" /></label>
					</div>
					<p class="rw-hint">{{ t('rechnungswerk', 'Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).') }}</p>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Zeitzone') }}</span>
						<select v-model="selectedTimezone" class="rw-input">
							<option v-for="o in timezoneOptions" :key="o.id" :value="o.id">{{ o.label }}</option>
						</select></label>
					<p class="rw-hint">{{ t('rechnungswerk', 'Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.') }}</p>
				</section>

				<!-- Bank -->
				<section v-show="activeSection === 'bank'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Bankverbindung') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Kontoinhaber') }}</span>
						<input v-model="form.accountHolder" class="rw-input" type="text" maxlength="70"
							:placeholder="form.companyName ?? ''" /></label>
					<p class="rw-hint">{{ t('rechnungswerk', 'Leer lassen, wenn das Konto auf den Firmennamen läuft.') }}</p>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'IBAN') }}</span>
							<input v-model="form.iban" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'BIC') }}</span>
							<input v-model="form.bic" class="rw-input" type="text" /></label>
					</div>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Bankname') }}</span>
						<input v-model="form.bankName" class="rw-input" type="text" /></label>
					<NcCheckboxRadioSwitch
						type="switch"
						:modelValue="form.girocodeEnabled"
						:disabled="!form.iban && !form.girocodeEnabled"
						@update:modelValue="(v: boolean) => { if (form) form.girocodeEnabled = v }">
						{{ t('rechnungswerk', 'Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen') }}
					</NcCheckboxRadioSwitch>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.') }}
					</p>
					<template v-if="showSepa">
						<h3>{{ t('rechnungswerk', 'SEPA-Lastschrift') }}</h3>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Gläubiger-ID') }}</span>
							<input v-model="form.sepaCreditorId" class="rw-input" type="text" maxlength="35"
								:placeholder="t('rechnungswerk', 'z. B. DE98ZZZ09999999999')" /></label>
						<div class="rw-form-row">
							<label class="rw-field"><span>{{ t('rechnungswerk', 'Vorabankündigung (Kalendertage)') }}</span>
								<input v-model.number="form.sepaPrenoticeDays" class="rw-input" type="number" min="1" max="60" step="1" /></label>
							<label class="rw-field"><span>{{ t('rechnungswerk', 'Einreichungsvorlauf (Bankarbeitstage)') }}</span>
								<input v-model.number="form.sepaLeadDays" class="rw-input" type="number" min="1" max="10" step="1" /></label>
						</div>
						<p class="rw-hint">
							{{ t('rechnungswerk', 'Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.') }}
						</p>
					</template>
				</section>

				<!-- Branding -->
				<section v-show="activeSection === 'branding'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Branding') }}</h3>
					<div class="rw-field rw-field--inline"><span>{{ t('rechnungswerk', 'Akzentfarbe') }}</span>
						<!-- NcColorPicker statt <input type="color">: Letzteres reicht auf
						     macOS an den Farbdialog des Betriebssystems durch, den die
						     Seite nicht wieder schliessen kann (#171). Der Default-Slot
						     ist der Ausloeser des Popovers.
						     advancedFields an, paletteOnly bewusst NICHT: eine
						     Firmenfarbe ist vorgegeben, nicht auswaehlbar. -->
						<div class="rw-accent">
							<NcColorPicker :modelValue="accentValue"
								advancedFields
								@update:modelValue="onAccentPicked">
								<!-- Die Beschriftung steht daneben und ist nicht mehr wie beim
								     vorherigen <label><input> implizit zugeordnet. -->
								<button type="button"
									class="rw-accent__trigger"
									:aria-label="t('rechnungswerk', 'Akzentfarbe') + ': ' + accentValue.toUpperCase()"
									:style="accentStyle">
									{{ accentValue.toUpperCase() }}
								</button>
							</NcColorPicker>
							<NcButton v-if="form.accentColor" variant="tertiary" @click="form.accentColor = null">
								{{ t('rechnungswerk', 'Zurücksetzen') }}
							</NcButton>
						</div>
					</div>

					<!-- Musterstreifen: zeigt die Kopfzeile der Positionstabelle so, wie
					     sie im PDF erscheint. Die Spaltentitel sind bewusst NICHT
					     uebersetzt, weil das erzeugte PDF sie fest auf Deutsch setzt
					     (ZugferdService::renderHtml). Eine Uebersetzung wuerde die
					     Vorschau vom tatsaechlichen Dokument abweichen lassen. -->
					<div class="rw-field">
						<table class="rw-accent-preview">
							<thead>
								<tr :style="accentStyle">
									<th>Beschreibung</th>
									<th class="num">Menge</th>
									<th class="num">Einzelpreis</th>
									<th class="num">Betrag</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td>Beratungsleistung</td>
									<td class="num">2</td>
									<td class="num">95,00 €</td>
									<td class="num">190,00 €</td>
								</tr>
							</tbody>
						</table>
						<p class="rw-hint">{{ t('rechnungswerk', 'So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.') }}</p>
						<p v-if="accentNeedsDarkText" class="rw-hint">
							{{ t('rechnungswerk', 'Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.') }}
						</p>
					</div>

					<div class="rw-field">
						<span>{{ t('rechnungswerk', 'Firmenlogo') }}</span>
						<div class="rw-logo">
							<img v-if="form.logoFileId" :src="logoSrc" :alt="t('rechnungswerk', 'Firmenlogo')" class="rw-logo__preview" />
							<span v-else class="rw-logo__empty">{{ t('rechnungswerk', 'Kein Logo gewählt') }}</span>
							<div class="rw-logo__actions">
								<NcButton :disabled="logoBusy" @click="onPickLogo">
									{{ form.logoFileId ? t('rechnungswerk', 'Logo ändern') : t('rechnungswerk', 'Logo wählen') }}
								</NcButton>
								<NcButton v-if="form.logoFileId" variant="tertiary" :disabled="logoBusy" @click="onRemoveLogo">
									{{ t('rechnungswerk', 'Entfernen') }}
								</NcButton>
							</div>
						</div>
						<p class="rw-hint">{{ t('rechnungswerk', 'Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.') }}</p>
					</div>

					<div class="rw-field">
						<span>{{ t('rechnungswerk', 'Position des Logos') }}</span>
						<NcCheckboxRadioSwitch v-for="o in logoPositionOptions"
							:key="o.value"
							type="radio"
							name="rw-logo-position"
							:value="o.value"
							:modelValue="form.logoPosition"
							@update:modelValue="(v: string) => { if (form) form.logoPosition = v as LogoPosition }">
							{{ o.label }}
						</NcCheckboxRadioSwitch>
						<p class="rw-hint">{{ t('rechnungswerk', 'Ohne Logo steht an dieser Stelle der Firmenname.') }}</p>
					</div>

					<div class="rw-field">
						<span>{{ t('rechnungswerk', 'Angaben im Infoblock') }}</span>
						<NcCheckboxRadioSwitch v-for="f in infoFieldOptions"
							:key="f.value"
							:modelValue="!form.infoHidden.includes(f.value)"
							@update:modelValue="(v: boolean) => toggleInfoField(f.value, v)">
							{{ f.label }}
						</NcCheckboxRadioSwitch>
						<p class="rw-hint">{{ t('rechnungswerk', 'Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.') }}</p>
					</div>

					<label class="rw-field"><span>{{ t('rechnungswerk', 'Zusätzlicher Text im Fuß') }}</span>
						<textarea v-model="form.footerText" class="rw-input" rows="2" maxlength="300"
							:placeholder="t('rechnungswerk', 'z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel')" /></label>
					<p class="rw-hint">{{ t('rechnungswerk', 'Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.') }}</p>
				</section>

				<!-- Rechnungsnummer -->
				<section v-show="activeSection === 'rechnungsnummer'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Rechnungsnummer') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Format') }}</span>
						<input v-model="form.numberFormat" class="rw-input" type="text" /></label>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.') }}
						<br>
						{{ t('rechnungswerk', 'Vorschau: {preview}', { preview }) }}
					</p>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Nächste Rechnungsnummer') }}</span>
						<input v-model.number="nextNumberInput" class="rw-input" type="number" min="1" step="1" /></label>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.') }}
					</p>
					<div class="rw-field rw-reset-mode">
						<span>{{ t('rechnungswerk', 'Nummernkreis') }}</span>
						<NcCheckboxRadioSwitch
							type="radio"
							name="rw-reset-mode"
							value="yearly"
							:modelValue="form.numberResetMode"
							@update:modelValue="onSelectResetMode">
							{{ t('rechnungswerk', 'Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)') }}
						</NcCheckboxRadioSwitch>
						<NcCheckboxRadioSwitch
							type="radio"
							name="rw-reset-mode"
							value="continuous"
							:modelValue="form.numberResetMode"
							@update:modelValue="onSelectResetMode">
							{{ t('rechnungswerk', 'Fortlaufend (Zähler läuft über Jahre durch)') }}
						</NcCheckboxRadioSwitch>
					</div>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.') }}
					</p>
				</section>

				<!-- Angebotsnummer (#111) -->
				<section v-show="activeSection === 'angebotsnummer'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Angebotsnummer') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Format') }}</span>
						<input v-model="form.quoteNumberFormat" class="rw-input" type="text" placeholder="AN-{YYYY}-{####}" /></label>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.') }}
						<br>
						{{ t('rechnungswerk', 'Vorschau: {preview}', { preview: quotePreview }) }}
					</p>
					<div class="rw-field rw-reset-mode">
						<span>{{ t('rechnungswerk', 'Nummernkreis') }}</span>
						<NcCheckboxRadioSwitch
							type="radio"
							name="rw-quote-reset-mode"
							value="yearly"
							:modelValue="form.quoteNumberResetMode"
							@update:modelValue="onSelectQuoteResetMode">
							{{ t('rechnungswerk', 'Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)') }}
						</NcCheckboxRadioSwitch>
						<NcCheckboxRadioSwitch
							type="radio"
							name="rw-quote-reset-mode"
							value="continuous"
							:modelValue="form.quoteNumberResetMode"
							@update:modelValue="onSelectQuoteResetMode">
							{{ t('rechnungswerk', 'Fortlaufend (Zähler läuft über Jahre durch)') }}
						</NcCheckboxRadioSwitch>
					</div>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.') }}
					</p>
				</section>

				<!-- PDF-Dateiname -->
				<section v-show="activeSection === 'dateiname'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'PDF-Dateiname') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Schema') }}</span>
						<input v-model="form.fileNameFormat" class="rw-input" type="text" /></label>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.') }}
						<br>
						{{ t('rechnungswerk', 'Vorschau: {preview}', { preview: fileNamePreview }) }}
					</p>
				</section>

				<!-- Steuer -->
				<section v-show="activeSection === 'steuer'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Steuer') }}</h3>
					<NcCheckboxRadioSwitch
						type="switch"
						:modelValue="form.smallBusiness"
						@update:modelValue="onToggleSmallBusiness">
						{{ t('rechnungswerk', 'Kleinunternehmer nach §19 UStG (kein USt-Ausweis)') }}
					</NcCheckboxRadioSwitch>
					<label v-if="form.smallBusiness" class="rw-field">
						<span>{{ t('rechnungswerk', 'Hinweistext auf der Rechnung (§ 19 UStG)') }}</span>
						<textarea v-model="form.smallBusinessNote" class="rw-input" rows="2"
							:placeholder="SMALL_BUSINESS_NOTE_DEFAULT" />
						<span class="rw-hint">{{ t('rechnungswerk', 'Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.') }}</span>
					</label>
					<label v-if="!form.smallBusiness" class="rw-field tax-rate-field">
						<span>{{ t('rechnungswerk', 'Standard-USt-Satz') }}</span>
						<select v-model.number="form.defaultTaxRateBp" class="rw-input">
							<option v-for="opt in store.rateOptions(form.defaultTaxRateBp)" :key="opt.rateBp" :value="opt.rateBp">{{ formatTaxRate(opt.rateBp) }}</option>
						</select>
					</label>
					<div class="rw-field">
						<span>{{ t('rechnungswerk', 'Steuersätze') }}</span>
						<div v-for="(row, idx) in taxRateRows" :key="idx" class="rw-taxrate-row">
							<input v-model="row.percentInput" class="rw-input" type="text" inputmode="decimal"
								:aria-label="t('rechnungswerk', 'Satz in Prozent, Zeile {n}', { n: idx + 1 })" />
							<input v-model="row.label" class="rw-input" type="text" maxlength="80"
								:placeholder="t('rechnungswerk', 'Beschriftung für die Steuerzeile (optional)')" />
							<NcButton variant="tertiary" :disabled="taxRateRows.length <= 1" :aria-label="t('rechnungswerk', 'Satz entfernen')" @click="taxRateRows.splice(idx, 1)">
								<template #icon><DeleteIcon :size="20" /></template>
							</NcButton>
						</div>
						<NcButton variant="tertiary" @click="taxRateRows.push({ percentInput: '', label: '' })">
							<template #icon><PlusIcon :size="20" /></template>
							{{ t('rechnungswerk', 'Satz hinzufügen') }}
						</NcButton>
						<span class="rw-hint">{{ t('rechnungswerk', 'Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.') }}</span>
					</div>
					<label class="rw-field">
						<span>{{ t('rechnungswerk', 'Vorbelegung Befreiungsgrund (steuerfrei Inland)') }}</span>
						<input v-model="form.exemptDomesticReasonDefault" class="rw-input" type="text" maxlength="255"
							:placeholder="t('rechnungswerk', 'Steuerfrei nach § 4 Nr. 12 Buchst. a UStG')" />
					</label>
				</section>

				<!-- Zahlung -->
				<section v-show="activeSection === 'zahlung'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Zahlung') }}</h3>
					<label class="rw-field rw-field--narrow">
						<span>{{ t('rechnungswerk', 'Standard-Zahlungsziel (Tage)') }}</span>
						<input v-model.number="form.defaultPaymentTermDays" class="rw-input" type="number" min="0" step="1" placeholder="14" />
					</label>
					<p class="rw-hint">{{ t('rechnungswerk', 'Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.') }}</p>
				</section>

				<!-- Versand -->
				<section v-show="activeSection === 'versand'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Versand') }}</h3>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'DATEV-Upload-Mail') }}</span>
						<input v-model="form.datevUploadMail" class="rw-input" type="email" /></label>
					<NcCheckboxRadioSwitch
						type="switch"
						:modelValue="form.datevAutoSend"
						:disabled="!form.datevUploadMail"
						@update:modelValue="onToggleDatevAutoSend">
						{{ t('rechnungswerk', 'E-Rechnung beim Festschreiben automatisch an DATEV senden') }}
					</NcCheckboxRadioSwitch>
					<p class="rw-hint">{{ t('rechnungswerk', 'Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.') }}</p>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Absender-Name') }}</span>
							<input v-model="form.smtpFromName" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Absender-E-Mail') }}</span>
							<input v-model="form.smtpFromEmail" class="rw-input" type="email" /></label>
					</div>
				</section>

				<!-- Ablage in Nextcloud -->
				<section v-show="activeSection === 'ablage'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Ablage in Nextcloud') }}</h3>
					<div class="rw-field">
						<span>{{ t('rechnungswerk', 'Zielordner') }}</span>
						<div class="rw-archive-folder">
							<span v-if="archiveFolderPath" class="rw-archive-folder__path">{{ archiveFolderPath }}</span>
							<span v-else class="rw-archive-folder__empty">{{ t('rechnungswerk', 'Kein Ordner gewählt') }}</span>
							<NcButton :disabled="archiveBusy" @click="onPickArchiveFolder">
								{{ archiveFolderPath ? t('rechnungswerk', 'Ordner ändern') : t('rechnungswerk', 'Ordner wählen') }}
							</NcButton>
							<NcButton v-if="archiveFolderPath" variant="tertiary" :disabled="archiveBusy" @click="onRemoveArchiveFolder">
								{{ t('rechnungswerk', 'Entfernen') }}
							</NcButton>
						</div>
					</div>
					<NcCheckboxRadioSwitch
						type="switch"
						:modelValue="form.archiveEnabled"
						:disabled="!form.archiveFolderId"
						@update:modelValue="onToggleArchive">
						{{ t('rechnungswerk', 'ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen') }}
					</NcCheckboxRadioSwitch>
					<label class="rw-field"><span>{{ t('rechnungswerk', 'Unterordner (optional)') }}</span>
						<input v-model="form.archiveSubfolder" class="rw-input" type="text"
							:placeholder="t('rechnungswerk', 'z. B. {YYYY}')" /></label>
					<p class="rw-hint">
						{{ t('rechnungswerk', 'Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.') }}
						<br>
						{{ t('rechnungswerk', 'Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.') }}
					</p>
				</section>

				<!-- Eigenes SMTP-Konto -->
				<section v-show="activeSection === 'smtp'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Eigenes SMTP-Konto (optional)') }}</h3>
					<p class="rw-hint">{{ t('rechnungswerk', 'Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).') }}</p>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Server (Host)') }}</span>
							<input v-model="form.smtpHost" class="rw-input" type="text" placeholder="smtp.example.com" /></label>
						<label class="rw-field rw-field--narrow"><span>{{ t('rechnungswerk', 'Port') }}</span>
							<input v-model.number="form.smtpPort" class="rw-input" type="number" placeholder="587" /></label>
						<label class="rw-field rw-field--narrow"><span>{{ t('rechnungswerk', 'Verschlüsselung') }}</span>
							<select v-model="form.smtpSecurity" class="rw-input">
								<option value="starttls">STARTTLS</option>
								<option value="ssl">SSL/TLS</option>
								<option value="none">{{ t('rechnungswerk', 'Keine') }}</option>
							</select></label>
					</div>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Benutzer') }}</span>
							<input v-model="form.smtpUser" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Passwort') }}</span>
							<input v-model="smtpPassword" class="rw-input" type="password"
								:placeholder="form.smtpPasswordSet ? t('rechnungswerk', '•••••••• (gespeichert, leer lassen)') : ''" /></label>
					</div>
					<div class="smtp-test">
						<NcButton :disabled="!form.smtpHost || testingSmtp" @click="onTestSmtp">
							{{ t('rechnungswerk', 'Verbindung testen') }}
						</NcButton>
						<span v-if="smtpTestResult" :class="['smtp-test__result', smtpTestOk ? 'rw-ok' : 'rw-err']">{{ smtpTestResult }}</span>
					</div>
				</section>

				<!-- IMAP-Konto für DATEV-Empfangsbestätigung -->
				<section v-show="activeSection === 'datev'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'DATEV-Rückmeldung (IMAP, optional)') }}</h3>
					<p class="rw-hint">{{ t('rechnungswerk', 'DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.') }}</p>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Server (Host)') }}</span>
							<input v-model="form.imapHost" class="rw-input" type="text" placeholder="imap.example.com" /></label>
						<label class="rw-field rw-field--narrow"><span>{{ t('rechnungswerk', 'Port') }}</span>
							<input v-model.number="form.imapPort" class="rw-input" type="number" placeholder="993" /></label>
						<label class="rw-field rw-field--narrow"><span>{{ t('rechnungswerk', 'Verschlüsselung') }}</span>
							<select v-model="form.imapSecurity" class="rw-input">
								<option value="ssl">SSL/TLS</option>
								<option value="starttls">STARTTLS</option>
								<option value="tls">TLS</option>
							</select></label>
					</div>
					<div class="rw-form-row">
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Benutzer') }}</span>
							<input v-model="form.imapUser" class="rw-input" type="text" /></label>
						<label class="rw-field"><span>{{ t('rechnungswerk', 'Passwort') }}</span>
							<input v-model="imapPassword" class="rw-input" type="password"
								:placeholder="form.imapPasswordSet ? t('rechnungswerk', '•••••••• (gespeichert, leer lassen)') : ''" /></label>
					</div>
					<NcCheckboxRadioSwitch
						:modelValue="form.imapCleanup"
						:disabled="!form.imapHost"
						@update:modelValue="(v) => form.imapCleanup = v">
						{{ t('rechnungswerk', 'Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)') }}
					</NcCheckboxRadioSwitch>
				</section>

				<!-- Standardtexte → jetzt eigene Verwaltung (#126/#141) -->
				<section v-show="activeSection === 'texte'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Standardtexte') }}</h3>
					<p class="rw-hint">{{ t('rechnungswerk', 'Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.') }}</p>
					<NcButton @click="goToSnippets">
						<template #icon><TextBoxIcon :size="20" /></template>
						{{ t('rechnungswerk', 'Textbausteine verwalten') }}
					</NcButton>
				</section>

				<!-- Zugriff & Administration -->
				<section v-show="activeSection === 'zugriff'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'Zugriff & Administration') }}</h3>
					<p class="rw-hint rw-access-intro">{{ t('rechnungswerk', 'Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.') }}</p>

					<div class="rw-access-group">
						<span class="rw-access-label">{{ t('rechnungswerk', 'App-Administratoren') }}</span>
						<p class="rw-hint rw-access-desc">{{ t('rechnungswerk', 'Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.') }}</p>
						<NcSelect v-model="appAdmins"
							:options="searchResults"
							:loading="searching"
							:multiple="true"
							keepOpen
							label="displayName"
							:placeholder="t('rechnungswerk', 'Name eingeben, um Nutzer oder Gruppe zu suchen …')"
							@search="onPrincipalSearch">
							<template #no-options>{{ noOptionsText }}</template>
						</NcSelect>
					</div>

					<div class="rw-access-group">
						<span class="rw-access-label">{{ t('rechnungswerk', 'Berechtigte Nutzer') }}</span>
						<p class="rw-hint rw-access-desc">{{ t('rechnungswerk', 'Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.') }}</p>
						<NcSelect v-model="appUsers"
							:options="searchResults"
							:loading="searching"
							:multiple="true"
							keepOpen
							label="displayName"
							:placeholder="t('rechnungswerk', 'Name eingeben, um Nutzer oder Gruppe zu suchen …')"
							@search="onPrincipalSearch">
							<template #no-options>{{ noOptionsText }}</template>
						</NcSelect>
					</div>
				</section>

				<!-- WerkPlus-Lizenz: eigene Knoepfe, deshalb ohne den gemeinsamen Speichern-Knopf -->
				<section v-show="activeSection === 'werkplus'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'WerkPlus') }}</h3>
					<WerkPlusSettings />
				</section>

				<section v-show="activeSection === 'apikeys'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'API-Schlüssel') }}</h3>
					<ApiKeysSection />
				</section>

				<section v-if="sectionVisible('mcp')" v-show="activeSection === 'mcp'" class="rw-section">
					<h3>{{ t('rechnungswerk', 'KI-Zugriff über MCP') }}</h3>
					<McpSettings />
				</section>

					<div v-show="!['firmen', 'werkplus', 'mcp'].includes(activeSection)" class="rw-action-bar">
						<NcButton variant="primary" :disabled="store.saving || savingPerms" @click="onSave">
							<template #icon><ContentSaveIcon :size="20" /></template>
							{{ t('rechnungswerk', 'Speichern') }}
						</NcButton>
					</div>
			</div>
		</div>

		<ConfirmDialog
			:open="confirmSmallBusiness"
			:name="t('rechnungswerk', 'Kleinunternehmer §19 aktivieren')"
			:message="t('rechnungswerk', 'Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Aktivieren')"
			@close="confirmSmallBusiness = false"
			@confirm="applySmallBusiness" />

		<ConfirmDialog
			:open="confirmDatevAutoSend"
			:name="t('rechnungswerk', 'Automatischen DATEV-Versand aktivieren')"
			:message="t('rechnungswerk', 'Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Aktivieren')"
			@close="confirmDatevAutoSend = false"
			@confirm="applyDatevAutoSend" />

		<ConfirmDialog
			:open="confirmArchive"
			:name="t('rechnungswerk', 'Automatische Ablage aktivieren')"
			:message="t('rechnungswerk', 'Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Aktivieren')"
			@close="confirmArchive = false"
			@confirm="applyArchive" />

		<ConfirmDialog
			:open="confirmResetMode"
			:name="t('rechnungswerk', 'Nummernkreis auf „Fortlaufend“ stellen')"
			:message="t('rechnungswerk', 'Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Fortlaufend aktivieren')"
			@close="confirmResetMode = false"
			@confirm="applyResetMode" />

		<ConfirmDialog
			:open="confirmQuoteResetMode"
			:name="t('rechnungswerk', 'Angebots-Nummernkreis auf „Fortlaufend“ stellen')"
			:message="t('rechnungswerk', 'Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?')"
			:confirmLabel="t('rechnungswerk', 'Fortlaufend aktivieren')"
			@close="confirmQuoteResetMode = false"
			@confirm="applyQuoteResetMode" />

		<ConfirmDialog
			:open="editTarget !== null"
			:name="t('rechnungswerk', 'Ungespeicherte Änderungen')"
			:message="t('rechnungswerk', 'Deine Änderungen sind noch nicht gespeichert. Wenn du die Firma wechselst, gehen sie verloren.')"
			:confirmLabel="t('rechnungswerk', 'Wechseln')"
			@close="editTarget = null"
			@confirm="editTarget !== null && editCompany(editTarget, true)" />
	</div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { translate as t } from '@nextcloud/l10n'
// FilePicker statt des seit NC 30 veralteten OC.dialogs (#221). Das Stylesheet
// gehoert dazu: der Dialog wird von @nextcloud/dialogs selbst gerendert, ohne
// den Import stehen Dateiliste und Kopfzeile ungestylt da.
import { getFilePickerBuilder, FilePickerClosed } from '@nextcloud/dialogs'
import '@nextcloud/dialogs/style.css'
import NcButton from '@nextcloud/vue/components/NcButton'
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard'
import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch'
import NcSelect from '@nextcloud/vue/components/NcSelect'
import NcColorPicker from '@nextcloud/vue/components/NcColorPicker'
import ContentSaveIcon from 'vue-material-design-icons/ContentSave.vue'
import TextBoxIcon from 'vue-material-design-icons/TextBox.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import RwSettingsNav, { type SettingsGroup } from '@/components/RwSettingsNav.vue'
import { withInfoField } from '@/utils/infoFields'
import OfficeBuildingIcon from 'vue-material-design-icons/OfficeBuilding.vue'
import BankIcon from 'vue-material-design-icons/Bank.vue'
import PaletteIcon from 'vue-material-design-icons/Palette.vue'
import CounterIcon from 'vue-material-design-icons/Counter.vue'
import FileSignIcon from 'vue-material-design-icons/FileSign.vue'
import FileDocumentOutlineIcon from 'vue-material-design-icons/FileDocumentOutline.vue'
import TextBoxOutlineIcon from 'vue-material-design-icons/TextBoxOutline.vue'
import PercentIcon from 'vue-material-design-icons/Percent.vue'
import CreditCardOutlineIcon from 'vue-material-design-icons/CreditCardOutline.vue'
import EmailOutlineIcon from 'vue-material-design-icons/EmailOutline.vue'
import ServerNetworkIcon from 'vue-material-design-icons/ServerNetwork.vue'
import EmailSyncOutlineIcon from 'vue-material-design-icons/EmailSyncOutline.vue'
import FolderOutlineIcon from 'vue-material-design-icons/FolderOutline.vue'
import ShieldAccountOutlineIcon from 'vue-material-design-icons/ShieldAccountOutline.vue'
import KeyOutlineIcon from 'vue-material-design-icons/KeyOutline.vue'
import RobotIcon from 'vue-material-design-icons/Robot.vue'
import RobotOutlineIcon from 'vue-material-design-icons/RobotOutline.vue'
import DeleteIcon from 'vue-material-design-icons/Delete.vue'
import PlusIcon from 'vue-material-design-icons/Plus.vue'
import DomainIcon from 'vue-material-design-icons/Domain.vue'
import CompaniesSection from '@/components/CompaniesSection.vue'
import CompanyBadge from '@/components/CompanyBadge.vue'
import ApiKeysSection from '@/components/ApiKeysSection.vue'
import McpSettings from '@/components/McpSettings.vue'
import WerkPlusSettings from '@/components/WerkPlusSettings.vue'
import { useSettingsStore } from '@/stores/settingsStore'
import { usePermissionStore } from '@/stores/permissionStore'
import { INFO_FIELDS, SMALL_BUSINESS_NOTE_DEFAULT, type InfoField, type LogoPosition, type Settings, type TaxRateOption } from '@/types/api'
import { testSmtp, setLogo, deleteLogo, logoUrl, setArchiveFolder, deleteArchiveFolder, type SettingsSave } from '@/api/settings'
import { getPermissions, updatePermissions, searchPrincipals, type Principal } from '@/api/permissions'
import { formatTaxRate, formatTaxRateInput, parseTaxRatePercent } from '@/utils/money'
import { DEFAULT_ACCENT, textColorOn, whiteWouldFail } from '@/utils/colorUtils'
import { previewInvoiceNumber } from '@/utils/invoiceNumber'
import { previewFileName } from '@/utils/fileName'
import { clearDraftCheck, companyId, currentCompany, loadCompanies, multipleCompanies, setDraftCheck } from '@/company'
import { sepaEnabled } from '@/werkplusFeatures'
import { isSettingsSectionVisible } from '@/utils/settingsAccess'

type SettingsForm = Omit<Settings, 'id' | 'numberCounter' | 'numberCounterYear' | 'quoteNumberCounter' | 'quoteNumberCounterYear'>

const router = useRouter()
const store = useSettingsStore()
const permissionStore = usePermissionStore()
const showSepa = sepaEnabled()
const sectionVisible = (key: string): boolean => isSettingsSectionVisible(key, permissionStore.info)

/** Editable tax-rate list for the settings form. */
const taxRateRows = ref<{ percentInput: string; label: string }[]>([])

watch(() => store.settings, () => {
	if (store.settings === null) {
		return
	}
	const list: TaxRateOption[] = store.taxRateOptions
	taxRateRows.value = list.map((entry) => ({ percentInput: formatTaxRateInput(entry.rateBp), label: entry.label ?? '' }))
}, { immediate: true })
const form = ref<SettingsForm | null>(null)

const logoPositionOptions: { value: LogoPosition, label: string }[] = [
	{ value: 'left', label: t('rechnungswerk', 'Links') },
	{ value: 'center', label: t('rechnungswerk', 'Mittig') },
	{ value: 'right', label: t('rechnungswerk', 'Rechts') },
]

const INFO_FIELD_LABELS: Record<InfoField, string> = {
	customerNumber: t('rechnungswerk', 'Kundennummer'),
	contactPerson: t('rechnungswerk', 'Ansprechpartner'),
	orderNumber: t('rechnungswerk', 'Bestellnummer'),
	referenceNumber: t('rechnungswerk', 'Referenznummer'),
	buyerReference: t('rechnungswerk', 'Leitweg-ID'),
	contractNumber: t('rechnungswerk', 'Vertragsnummer'),
	projectReference: t('rechnungswerk', 'Projekt'),
	supplierNumber: t('rechnungswerk', 'Lieferantennummer'),
}
const infoFieldOptions = INFO_FIELDS.map(value => ({ value, label: INFO_FIELD_LABELS[value] }))

function toggleInfoField(field: InfoField, shown: boolean) {
	if (!form.value) {
		return
	}
	form.value.infoHidden = withInfoField(form.value.infoHidden, field, shown)
}

// The server's own list: browsers offer legacy names that some PHP builds reject.
const serverTimezones = ref<string[]>([])

const timezoneOptions = computed(() => {
	let zones = serverTimezones.value
	const current = form.value?.timezone ?? ''
	if (current !== '' && !zones.includes(current)) {
		zones = [current, ...zones]
	}
	return [
		{ id: '', label: t('rechnungswerk', 'Automatisch') },
		...zones.map(z => ({ id: z, label: z })),
	]
})

const selectedTimezone = computed({
	get: () => form.value?.timezone ?? '',
	set(id: string) {
		if (form.value) {
			form.value.timezone = id || null
		}
	},
})
// EN 16931 BR-CO-26 needs a VAT ID or register number; the tax number does not count.
const hasSellerIdentifier = computed(() => !!form.value?.vatId?.trim() || !!form.value?.registerNumber?.trim())

/**
 * Die Bereiche der Einstellungsseite (#350).
 *
 * Vorher lagen alle vierzehn Abschnitte untereinander auf einer Seite; wer
 * einen bestimmten suchte, scrollte an allen anderen vorbei. Die Gruppierung
 * folgt der Frage, wonach jemand sucht — nicht der Reihenfolge, in der die
 * Abschnitte historisch entstanden sind.
 *
 * Die Seite ist admin-only (siehe `isAdmin` am Navigationseintrag in App.vue),
 * zu admin zaehlen aber auch App-Admins. Bereiche, deren Endpunkte nur
 * Nextcloud-Server-Admins zulassen (KI-Zugriff ueber MCP), blendet
 * `isSettingsSectionVisible` fuer alle anderen aus.
 */
const navGroups = computed<SettingsGroup[]>(() => [
	{
		label: t('rechnungswerk', 'Firma'),
		items: [
			{ key: 'firmen', label: t('rechnungswerk', 'Firmen'), icon: DomainIcon },
			{ key: 'firma', label: t('rechnungswerk', 'Firma'), icon: OfficeBuildingIcon },
			{ key: 'bank', label: t('rechnungswerk', 'Bankverbindung'), icon: BankIcon },
			{ key: 'branding', label: t('rechnungswerk', 'Branding'), icon: PaletteIcon },
		],
	},
	{
		label: t('rechnungswerk', 'Belege'),
		items: [
			{ key: 'rechnungsnummer', label: t('rechnungswerk', 'Rechnungsnummer'), icon: CounterIcon },
			{ key: 'angebotsnummer', label: t('rechnungswerk', 'Angebotsnummer'), icon: FileSignIcon },
			{ key: 'dateiname', label: t('rechnungswerk', 'PDF-Dateiname'), icon: FileDocumentOutlineIcon },
			{ key: 'texte', label: t('rechnungswerk', 'Standardtexte'), icon: TextBoxOutlineIcon },
		],
	},
	{
		label: t('rechnungswerk', 'Buchhaltung'),
		items: [
			{ key: 'steuer', label: t('rechnungswerk', 'Steuer'), icon: PercentIcon },
			{ key: 'zahlung', label: t('rechnungswerk', 'Zahlung'), icon: CreditCardOutlineIcon },
		],
	},
	{
		label: t('rechnungswerk', 'Versand'),
		items: [
			{ key: 'versand', label: t('rechnungswerk', 'Versand'), icon: EmailOutlineIcon },
			{ key: 'smtp', label: t('rechnungswerk', 'Eigenes SMTP-Konto'), icon: ServerNetworkIcon },
			{ key: 'datev', label: t('rechnungswerk', 'DATEV-Rückmeldung'), icon: EmailSyncOutlineIcon },
		],
	},
	{
		label: t('rechnungswerk', 'Ablage & Zugriff'),
		items: [
			{ key: 'ablage', label: t('rechnungswerk', 'Ablage in Nextcloud'), icon: FolderOutlineIcon },
			{ key: 'zugriff', label: t('rechnungswerk', 'Zugriff & Administration'), icon: ShieldAccountOutlineIcon },
		],
	},
	{
		label: t('rechnungswerk', 'Lizenz'),
		items: [
			{ key: 'werkplus', label: t('rechnungswerk', 'WerkPlus'), icon: KeyOutlineIcon },
			{ key: 'apikeys', label: t('rechnungswerk', 'API-Schlüssel'), icon: RobotIcon },
			{ key: 'mcp', label: t('rechnungswerk', 'KI-Zugriff über MCP'), icon: RobotOutlineIcon },
		],
	},
].map(group => ({ ...group, items: group.items.filter(item => sectionVisible(item.key)) })))

/** Der offene Bereich. Startet beim ersten, wie in projektwerk. */
const route = useRoute()
const activeSection = ref(route.query.section === 'firmen' ? 'firmen' : 'firma')
watch(() => route.query.section, (section) => {
	if (section === 'firmen') {
		activeSection.value = 'firmen'
	}
})
/** The same for every company. */
const SHARED_SECTIONS = ['firmen', 'zugriff', 'werkplus', 'apikeys', 'mcp']

function goToSnippets() {
	router.push({ name: 'text-snippets' })
}
const archiveFolderPath = ref<string | null>(null)
const archiveBusy = ref(false)
const error = ref('')
const errorAnchor = ref<HTMLElement | null>(null)

/**
 * Show an error and scroll it into view. The form is long and the note card
 * sits at the very top, so a failure triggered while scrolled to the bottom
 * (e.g. at the save button) would otherwise be invisible — the save then looks
 * like it silently did nothing (#265).
 */
async function showError(message: string): Promise<void> {
	error.value = message
	await nextTick()
	errorAnchor.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const confirmSmallBusiness = ref(false)
const confirmDatevAutoSend = ref(false)
const confirmArchive = ref(false)
const confirmResetMode = ref(false)
const confirmQuoteResetMode = ref(false)
const currentCounter = ref(0)
const currentYear = ref(new Date().getFullYear())
// Month/day for the {MM}/{DD} number preview (#143); illustrative — the real
// number takes these from the invoice's issue date at commit time.
const currentMonth = ref(new Date().getMonth() + 1)
const currentDay = ref(new Date().getDate())
const currentYearFromSettings = ref<number | null>(null)
const currentQuoteCounter = ref(0)
const currentQuoteYearFromSettings = ref<number | null>(null)
// #270: the next invoice number, editable. UI works in "next number"; the server
// stores the raw counter (last-issued = next − 1), converted on save.
const nextNumberInput = ref<number | null>(null)

// Akzentfarbe (#171): leer bedeutet, dass die Rechnung auf die Standardfarbe
// zurueckfaellt — deshalb zeigt die Vorschau dann genau diese.
const accentValue = computed(() => form.value?.accentColor || DEFAULT_ACCENT)
const accentStyle = computed(() => ({
	background: accentValue.value,
	color: textColorOn(accentValue.value),
}))
const accentNeedsDarkText = computed(() => whiteWouldFail(accentValue.value))

function onAccentPicked(value: string | undefined): void {
	if (form.value) {
		form.value.accentColor = value ?? null
	}
}

const appAdmins = ref<Principal[]>([])
const appUsers = ref<Principal[]>([])
const searchResults = ref<Principal[]>([])
const searching = ref(false)
const savingPerms = ref(false)
const lastQuery = ref('')
let searchTimer: ReturnType<typeof setTimeout> | null = null

const smtpPassword = ref('')
const imapPassword = ref('')

/** Logo and archive folder are stored at once, so they are not part of what could be lost. */
const editState = () => JSON.stringify([
	{ ...form.value, logoFileId: null, archiveFolderId: null },
	taxRateRows.value,
	nextNumberInput.value,
	smtpPassword.value,
	imapPassword.value,
	appAdmins.value.map(p => p.id),
	appUsers.value.map(p => p.id),
])
let savedState: string | null = null
const markSaved = () => { savedState = editState() }
const isDirty = () => savedState !== null && editState() !== savedState
/** For values the server already has: they must not count as unsaved, but earlier input still does. */
function applyStored(change: () => void) {
	const clean = !isDirty()
	change()
	if (clean) { markSaved() }
}
setDraftCheck(isDirty)
onUnmounted(() => clearDraftCheck(isDirty))

const editTarget = ref<number | null>(null)

function editCompany(id: number, discard = false) {
	if (!discard && id !== companyId.value && isDirty()) {
		editTarget.value = id
		return
	}
	editTarget.value = null
	activeSection.value = 'firma'
	router.replace({ name: 'settings', query: { company: String(id) } })
}

const testingSmtp = ref(false)
const smtpTestResult = ref('')
const smtpTestOk = ref(false)

const logoBusy = ref(false)
/** Logo preview URL; the file id doubles as a cache-buster so it reloads on change. */
const logoSrc = computed(() => (form.value?.logoFileId ? logoUrl(form.value.logoFileId) : ''))

/** Context-aware empty-state text so users know they have to type to search. */
const noOptionsText = computed(() => {
	if (searching.value) {
		return t('rechnungswerk', 'Suche läuft …')
	}
	if (lastQuery.value.trim().length < 2) {
		return t('rechnungswerk', 'Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.')
	}
	return t('rechnungswerk', 'Keine Treffer.')
})

// Effective last-issued counter of the active series. Continuous: the counter
// never resets. Yearly: it restarts at 1 once the calendar year rolls over, so
// a stored counter from a past year counts as 0 for the current year.
const activeCounterBase = computed(() => {
	if (form.value?.numberResetMode === 'continuous') {
		return currentCounter.value
	}
	return currentYear.value === currentYearFromSettings.value ? currentCounter.value : 0
})

/** Smallest next number the forward-only rule (#270) allows. */
const minNextNumber = computed(() => activeCounterBase.value + 1)

const preview = computed(() => {
	if (!form.value) {
		return ''
	}
	// Render with the edited next number so the preview follows the input; fall
	// back to the natural next (last-issued + 1) when the field is empty.
	const next = nextNumberInput.value && nextNumberInput.value > 0
		? nextNumberInput.value
		: minNextNumber.value
	return previewInvoiceNumber(form.value.numberFormat || 'RE-{YYYY}-{####}', next, currentYear.value, currentMonth.value, currentDay.value)
})

/** Live preview of the next quote number (#111), mirroring the invoice preview. */
const quotePreview = computed(() => {
	if (!form.value) {
		return ''
	}
	const base = form.value.quoteNumberResetMode === 'continuous'
		? currentQuoteCounter.value
		: (currentYear.value === currentQuoteYearFromSettings.value ? currentQuoteCounter.value : 0)
	return previewInvoiceNumber(form.value.quoteNumberFormat || 'AN-{YYYY}-{####}', base + 1, currentYear.value, currentMonth.value, currentDay.value)
})

/** Live preview of the file-name scheme, fed with the number preview above. */
const fileNamePreview = computed(() => {
	if (!form.value) {
		return ''
	}
	// Sample values mirror the server: {typ} renders literally as
	// 'Rechnung'/'Storno' (the PDF itself is German-only).
	return previewFileName(form.value.fileNameFormat || '{nummer}', {
		nummer: preview.value,
		date: new Date(),
		kunde: 'Muster GmbH',
		typ: 'Rechnung',
	})
})

onMounted(async () => {
	try {
		await store.fetch()
		hydrate()
		markSaved()
		const perms = await getPermissions()
		applyStored(() => {
			appAdmins.value = idsToPrincipals(perms.admins)
			appUsers.value = idsToPrincipals(perms.users)
		})
	} catch (e) {
		fail(e, t('rechnungswerk', 'Laden fehlgeschlagen'))
	}
})

/** Hydrate stored "user:x"/"group:y" ids into picker objects (label = id suffix). */
function idsToPrincipals(ids: string[]): Principal[] {
	return ids.map((id) => ({
		id,
		type: id.startsWith('group:') ? 'group' : 'user',
		displayName: id.replace(/^(user|group):/, ''),
	}))
}

function onPrincipalSearch(query: string) {
	lastQuery.value = query
	if (searchTimer) {
		clearTimeout(searchTimer)
	}
	if (query.trim().length < 2) {
		searchResults.value = []
		searching.value = false
		return
	}
	searching.value = true
	searchTimer = setTimeout(async () => {
		try {
			searchResults.value = await searchPrincipals(query.trim())
		} catch {
			searchResults.value = []
		} finally {
			searching.value = false
		}
	}, 300)
}

function hydrate() {
	const s = store.settings
	if (!s) {
		return
	}
	currentCounter.value = s.numberCounter
	currentYearFromSettings.value = s.numberCounterYear
	currentQuoteCounter.value = s.quoteNumberCounter
	currentQuoteYearFromSettings.value = s.quoteNumberCounterYear
	// #270: seed the editable "next number" field from the active series
	// (last-issued + 1), mirroring the preview logic.
	{
		const base = s.numberResetMode === 'continuous'
			? s.numberCounter
			: (currentYear.value === s.numberCounterYear ? s.numberCounter : 0)
		nextNumberInput.value = base + 1
	}
	archiveFolderPath.value = s.archiveFolderPath ?? null
	serverTimezones.value = s.timezones ?? []
	form.value = {
		companyName: s.companyName,
		companyAddress: s.companyAddress,
		vatId: s.vatId,
		taxNumber: s.taxNumber,
		registerNumber: s.registerNumber,
		timezone: s.timezone,
		iban: s.iban,
		bic: s.bic,
		bankName: s.bankName,
		accountHolder: s.accountHolder,
		contactPerson: s.contactPerson,
		contactPhone: s.contactPhone,
		contactEmail: s.contactEmail,
		logoFileId: s.logoFileId,
		accentColor: s.accentColor,
		management: s.management,
		registeredOffice: s.registeredOffice,
		registerCourt: s.registerCourt,
		website: s.website,
		footerText: s.footerText,
		logoPosition: s.logoPosition ?? 'right',
		infoHidden: [...(s.infoHidden ?? [])],
		numberFormat: s.numberFormat,
		numberResetMode: s.numberResetMode,
		quoteNumberFormat: s.quoteNumberFormat,
		quoteNumberResetMode: s.quoteNumberResetMode,
		fileNameFormat: s.fileNameFormat,
		archiveEnabled: s.archiveEnabled,
		archiveFolderId: s.archiveFolderId,
		archiveSubfolder: s.archiveSubfolder,
		girocodeEnabled: s.girocodeEnabled,
		smallBusiness: s.smallBusiness,
		smallBusinessNote: s.smallBusinessNote,
		exemptDomesticReasonDefault: s.exemptDomesticReasonDefault,
		defaultTaxRateBp: s.defaultTaxRateBp,
		defaultPaymentTermDays: s.defaultPaymentTermDays,
		datevUploadMail: s.datevUploadMail,
		datevAutoSend: s.datevAutoSend,
		smtpFromName: s.smtpFromName,
		smtpFromEmail: s.smtpFromEmail,
		smtpHost: s.smtpHost,
		smtpPort: s.smtpPort,
		smtpSecurity: s.smtpSecurity || 'starttls',
		smtpUser: s.smtpUser,
		smtpPasswordSet: s.smtpPasswordSet,
		imapHost: s.imapHost,
		imapPort: s.imapPort,
		imapSecurity: s.imapSecurity || 'ssl',
		imapUser: s.imapUser,
		imapPasswordSet: s.imapPasswordSet,
		imapCleanup: s.imapCleanup,
		greetingDefault: s.greetingDefault,
		introDefault: s.introDefault,
		closingDefault: s.closingDefault,
		...(showSepa ? { sepaCreditorId: s.sepaCreditorId ?? '', sepaPrenoticeDays: s.sepaPrenoticeDays, sepaLeadDays: s.sepaLeadDays } : {}),
	}
}

function onToggleSmallBusiness(value: boolean) {
	if (!form.value) {
		return
	}
	if (value) {
		confirmSmallBusiness.value = true
	} else {
		form.value.smallBusiness = false
	}
}

function applySmallBusiness() {
	confirmSmallBusiness.value = false
	if (form.value) {
		form.value.smallBusiness = true
	}
}

function onToggleDatevAutoSend(value: boolean) {
	if (!form.value) {
		return
	}
	if (value) {
		confirmDatevAutoSend.value = true
	} else {
		form.value.datevAutoSend = false
	}
}

function applyDatevAutoSend() {
	confirmDatevAutoSend.value = false
	if (form.value) {
		form.value.datevAutoSend = true
	}
}

function onToggleArchive(value: boolean) {
	if (!form.value) {
		return
	}
	if (value) {
		confirmArchive.value = true
	} else {
		form.value.archiveEnabled = false
	}
}

function applyArchive() {
	confirmArchive.value = false
	if (form.value) {
		form.value.archiveEnabled = true
	}
}

function onSelectResetMode(value: string) {
	if (!form.value || value === form.value.numberResetMode) {
		return
	}
	// Switching to continuous is a consequential numbering-policy change → confirm.
	// Switching back to yearly is applied directly; the format's year component is
	// enforced on save (client check in onSave + server validation).
	if (value === 'continuous') {
		confirmResetMode.value = true
	} else {
		form.value.numberResetMode = 'yearly'
	}
}

function applyResetMode() {
	confirmResetMode.value = false
	if (form.value) {
		form.value.numberResetMode = 'continuous'
	}
}

function onSelectQuoteResetMode(value: string) {
	if (!form.value || value === form.value.quoteNumberResetMode) {
		return
	}
	if (value === 'continuous') {
		confirmQuoteResetMode.value = true
	} else {
		form.value.quoteNumberResetMode = 'yearly'
	}
}

function applyQuoteResetMode() {
	confirmQuoteResetMode.value = false
	if (form.value) {
		form.value.quoteNumberResetMode = 'continuous'
	}
}

/**
 * Zielordner für die Ablage wählen (#221).
 *
 * Statt `OC.dialogs.filepicker` mit Callback jetzt der FilePicker aus
 * @nextcloud/dialogs, der ein Promise liefert. Bewusst `addButton` und nicht
 * `setType`: letzteres ist im Paket selbst als veraltet markiert, und eine
 * Veraltung gegen eine andere zu tauschen waere am Ziel dieses Issues vorbei.
 *
 * `pick()` gibt bei Einzelauswahl den Pfad als Zeichenkette zurueck, genau wie
 * der alte Callback — `setArchiveFolder()` bleibt deshalb unveraendert.
 */
async function onPickArchiveFolder() {
	let path: string
	try {
		path = await getFilePickerBuilder(t('rechnungswerk', 'Zielordner für die Ablage wählen'))
			.setMultiSelect(false)
			.setMimeTypeFilter(['httpd/unix-directory'])
			.allowDirectories(true)
			.addButton({
				label: t('rechnungswerk', 'Auswählen'),
				variant: 'primary',
				callback: () => {},
			})
			.build()
			.pick()
	} catch (e) {
		// Abbruch ist keine Fehlbedienung: der Dialog wirft beim Schliessen ohne
		// Auswahl. Nur echte Fehler duerfen eine Meldung erzeugen.
		if (e instanceof FilePickerClosed) {
			return
		}
		fail(e, t('rechnungswerk', 'Zielordner konnte nicht gesetzt werden.'))
		return
	}
	if (!path) {
		return
	}
	archiveBusy.value = true
	error.value = ''
	try {
		const res = await setArchiveFolder(path)
		if (form.value) {
			form.value.archiveFolderId = res.archiveFolderId
		}
		archiveFolderPath.value = res.archiveFolderPath
	} catch (e) {
		fail(e, t('rechnungswerk', 'Zielordner konnte nicht gesetzt werden.'))
	} finally {
		archiveBusy.value = false
	}
}

/** Clear the archive target; the server also switches the toggle off. */
async function onRemoveArchiveFolder() {
	archiveBusy.value = true
	error.value = ''
	try {
		await deleteArchiveFolder()
		applyStored(() => {
			if (form.value) {
				form.value.archiveFolderId = null
				form.value.archiveEnabled = false
			}
		})
		archiveFolderPath.value = null
	} catch (e) {
		fail(e, t('rechnungswerk', 'Zielordner konnte nicht entfernt werden.'))
	} finally {
		archiveBusy.value = false
	}
}

/** Firmenlogo aus den eigenen Dateien wählen und sofort speichern (#221, s. o.). */
async function onPickLogo() {
	let path: string
	try {
		path = await getFilePickerBuilder(t('rechnungswerk', 'Firmenlogo wählen'))
			.setMultiSelect(false)
			.setMimeTypeFilter(['image/png', 'image/jpeg', 'image/gif'])
			.addButton({
				label: t('rechnungswerk', 'Auswählen'),
				variant: 'primary',
				callback: () => {},
			})
			.build()
			.pick()
	} catch (e) {
		if (e instanceof FilePickerClosed) {
			return
		}
		fail(e, t('rechnungswerk', 'Logo konnte nicht gesetzt werden.'))
		return
	}
	if (!path) {
		return
	}
	logoBusy.value = true
	error.value = ''
	try {
		const res = await setLogo(path)
		if (form.value) {
			form.value.logoFileId = res.logoFileId
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'Logo konnte nicht gesetzt werden.'))
	} finally {
		logoBusy.value = false
	}
}

/** Remove the company logo immediately. */
async function onRemoveLogo() {
	logoBusy.value = true
	error.value = ''
	try {
		await deleteLogo()
		if (form.value) {
			form.value.logoFileId = null
		}
	} catch (e) {
		fail(e, t('rechnungswerk', 'Logo konnte nicht entfernt werden.'))
	} finally {
		logoBusy.value = false
	}
}

async function onSave() {
	if (!form.value) {
		return
	}
	error.value = ''
	// Mirror the server rule: a yearly-resetting counter needs a year component
	// in the format, otherwise numbers repeat every Jan 1.
	const fmt = (form.value.numberFormat || '').trim()
	if (form.value.numberResetMode === 'yearly' && !/\{YYYY\}|\{YY\}/.test(fmt)) {
		showError(t('rechnungswerk', 'Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen.'))
		return
	}
	// #270: the next number must be a positive integer and may only move the
	// circle forward — mirror the server's forward-only rule so the user gets a
	// clear message instead of a rejected save.
	const nextNr = nextNumberInput.value
	if (nextNr === null || nextNr === undefined || !Number.isInteger(nextNr) || nextNr < 1) {
		showError(t('rechnungswerk', 'Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein.'))
		return
	}
	if (nextNr < minNextNumber.value) {
		showError(t('rechnungswerk', 'Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.', { min: minNextNumber.value, issued: activeCounterBase.value }))
		return
	}
	// Same rule for the independent quote number circle (#111).
	const quoteFmt = (form.value.quoteNumberFormat || '').trim()
	if (form.value.quoteNumberResetMode === 'yearly' && !/\{YYYY\}|\{YY\}/.test(quoteFmt)) {
		showError(t('rechnungswerk', 'Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen.'))
		return
	}
	// Mirror the server rule: the file-name scheme needs {nummer} for uniqueness.
	const fileFmt = (form.value.fileNameFormat || '').trim()
	if (fileFmt !== '' && !fileFmt.includes('{nummer}')) {
		showError(t('rechnungswerk', 'Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben.'))
		return
	}
	// Validate the e-mail fields client-side and name the culprit: the server
	// rejects the WHOLE settings save on a single invalid address, so without
	// this the user only sees a generic "invalid e-mail" for one of three fields
	// (#265). Same loose shape the browser's type="email" accepts.
	const emailFields: { value: string | null | undefined, label: string }[] = [
		{ value: form.value.contactEmail, label: t('rechnungswerk', 'Kontakt-E-Mail') },
		{ value: form.value.smtpFromEmail, label: t('rechnungswerk', 'Absender-E-Mail') },
		{ value: form.value.datevUploadMail, label: t('rechnungswerk', 'DATEV-Upload-Mail') },
	]
	for (const { value, label } of emailFields) {
		const mail = (value || '').trim()
		if (mail !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
			showError(t('rechnungswerk', 'Bitte eine gültige E-Mail-Adresse angeben ({field}).', { field: label }))
			return
		}
	}
	const taxRates: TaxRateOption[] = []
	for (const row of taxRateRows.value) {
		const bp = parseTaxRatePercent(row.percentInput)
		if (bp === null) {
			showError(t('rechnungswerk', 'Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %).'))
			return
		}
		const label = row.label.trim()
		taxRates.push({ rateBp: bp, label: label !== '' ? label : null })
	}
	if (!form.value.smallBusiness
		&& !taxRates.some((entry) => entry.rateBp === form.value.defaultTaxRateBp)) {
		showError(t('rechnungswerk', 'Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein.'))
		return
	}

	savingPerms.value = true
	try {
		const payload = { ...form.value } as SettingsSave
		payload.taxRates = taxRates
		// #270: the UI works in "next number"; the server stores the raw counter
		// (last-issued = next − 1). Only persist it when the admin actually moved
		// the circle forward — sending the unchanged natural next would needlessly
		// re-anchor the counter year on every unrelated settings save.
		if (nextNr > minNextNumber.value) {
			payload.numberCounter = nextNr - 1
		}
		// The logo is managed via its own endpoints (setLogo/deleteLogo), not the
		// generic save — the server ignores logoFileId here, so don't send it.
		delete payload.logoFileId
		// Same for the archive folder (setArchiveFolder/deleteArchiveFolder).
		delete payload.archiveFolderId
		// Only send the SMTP password when the admin typed a new one (it is
		// masked; an empty field means "keep the stored one").
		if (smtpPassword.value !== '') {
			payload.smtpPassword = smtpPassword.value
		}
		if (imapPassword.value !== '') {
			payload.imapPassword = imapPassword.value
		}
		// Two separate calls (company settings vs access lists). Report which
		// step failed so a partial save is not silently misread as "all saved".
		try {
			await store.save(payload)
			loadCompanies().catch(() => { /* the settings are saved, only the name in the switcher is old */ })
		} catch (e) {
			fail(e, t('rechnungswerk', 'Speichern der Einstellungen fehlgeschlagen.'))
			return
		}
		try {
			await updatePermissions({
				admins: appAdmins.value.map((p) => p.id),
				users: appUsers.value.map((p) => p.id),
			})
		} catch (e) {
			fail(e, t('rechnungswerk', 'Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern.'))
			return
		}
		smtpPassword.value = ''
		imapPassword.value = ''
		hydrate()
		markSaved()
	} finally {
		savingPerms.value = false
	}
}

async function onTestSmtp() {
	if (!form.value?.smtpHost) {
		return
	}
	testingSmtp.value = true
	smtpTestResult.value = ''
	try {
		await testSmtp({
			host: form.value.smtpHost,
			port: form.value.smtpPort ?? 587,
			security: form.value.smtpSecurity || 'starttls',
			user: form.value.smtpUser ?? '',
			password: smtpPassword.value,
		})
		smtpTestOk.value = true
		smtpTestResult.value = t('rechnungswerk', 'Verbindung erfolgreich.')
	} catch (e) {
		smtpTestOk.value = false
		smtpTestResult.value = (e as { message?: string }).message ?? t('rechnungswerk', 'Verbindung fehlgeschlagen.')
	} finally {
		testingSmtp.value = false
	}
}

function fail(e: unknown, fallback: string) {
	showError((e as { message?: string }).message ?? fallback)
	console.error('[rechnungswerk] settings:', e)
}
</script>

<style scoped>
/* Layout/cards/fields/inputs come from the shared src/css/app.css. */
.tax-rate-field {
	margin-top: 12px;
}
.rw-settings-title {
	margin: 0 0 16px;
	font-size: 22px;
	font-weight: 700;
}
/* Akzentfarbe (#171): Ausloeser des NcColorPicker plus Musterstreifen. */
.rw-accent {
	display: flex;
	align-items: center;
	gap: 8px;
}
.rw-accent__trigger {
	min-width: 96px;
	height: 34px;
	padding: 0 12px;
	border: 1px solid var(--color-border-dark);
	border-radius: var(--border-radius-element, var(--border-radius));
	font-family: monospace;
	font-size: 13px;
	cursor: pointer;
}
/* Der Streifen bildet die PDF-Tabelle nach, deshalb feste Schriftgroessen
   statt der Themevariablen: er soll zeigen, wie das Dokument aussieht. */
.rw-accent-preview {
	width: 100%;
	max-width: 520px;
	margin-top: 4px;
	border-collapse: collapse;
	font-size: 13px;
}
.rw-accent-preview th {
	padding: 6px 8px;
	text-align: left;
	font-weight: bold;
}
.rw-accent-preview td {
	padding: 6px 8px;
	border-bottom: 1px solid var(--color-border);
}
.rw-accent-preview .num {
	text-align: right;
	white-space: nowrap;
}
/* Access section: description above the picker, clear spacing between groups. */
.rw-access-intro {
	margin-bottom: 16px;
}
.rw-access-group {
	display: flex;
	flex-direction: column;
	gap: 4px;
}
.rw-access-group + .rw-access-group {
	margin-top: 20px;
}
.rw-access-label {
	font-weight: 600;
}
.rw-access-desc {
	margin: 0 0 4px;
}
.smtp-test {
	display: flex;
	align-items: center;
	gap: 12px;
	margin-top: 8px;
}
.smtp-test__result.rw-ok {
	color: #2a8c4a;
	font-weight: 600;
}
.smtp-test__result.rw-err {
	color: #cc4b42;
	font-weight: 600;
}
.rw-logo {
	flex-wrap: wrap;
	display: flex;
	align-items: center;
	gap: 16px;
	margin-top: 4px;
}
.rw-archive-folder {
	flex-wrap: wrap;
	display: flex;
	align-items: center;
	gap: 16px;
	margin-top: 4px;
}
.rw-archive-folder__path {
	font-family: var(--font-face, monospace);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.rw-archive-folder__empty {
	color: var(--color-text-maxcontrast);
	font-style: italic;
}
.rw-logo__preview {
	max-width: 180px;
	max-height: 72px;
	object-fit: contain;
	border: 1px solid var(--color-border);
	border-radius: var(--border-radius);
	padding: 6px;
	background: #ffffff;
}
.rw-logo__empty {
	color: var(--color-text-maxcontrast);
	font-style: italic;
}
.rw-logo__actions {
	display: flex;
	gap: 8px;
}
.rw-taxrate-row {
	display: flex;
	gap: 8px;
	align-items: center;
	margin-bottom: 6px;
}

.rw-taxrate-row .rw-input {
	flex: 1;
	min-width: 0;
}
</style>

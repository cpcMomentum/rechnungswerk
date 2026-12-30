<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Tests\Unit;

use DateTime;
use DateTimeZone;
use OCA\Rechnungswerk\Db\InvoiceMapper;
use OCA\Rechnungswerk\Db\RecurringRunMapper;
use PHPUnit\Framework\TestCase;

/** Die SQL-Regeln der Liste und der Kennzahlen, ohne Datenbank als Text festgehalten. */
class InvoiceMapperFilterTest extends TestCase {

	use RecordingQueryBuilder;

	private function today(): DateTime {
		return new DateTime('2026-12-15', new DateTimeZone('UTC'));
	}

	/** @param array<string, mixed> $filter @return list<string> */
	private function whereOf(array $filter): array {
		(new InvoiceMapper($this->recordingDb()))->findFiltered($filter);
		$this->assertSame('invoice_type IN [invoice,cancellation]', $this->queries[0]['where'][0] ?? null);
		return $this->queries[0]['where'];
	}

	public function testListAlwaysExcludesQuotes(): void {
		$this->assertSame(['invoice_type IN [invoice,cancellation]'], $this->whereOf([]));
	}

	public function testPaidMeansPaymentDateSetOnACommittedInvoice(): void {
		$where = $this->whereOf(['paymentStatus' => 'paid', 'today' => $this->today()]);

		$this->assertContains('status = committed', $where);
		$this->assertContains('invoice_type = invoice', $where);
		$this->assertContains('paid_at IS NOT NULL', $where);
		$this->assertNotContains('paid_at IS NULL', $where);
	}

	public function testOverdueMeansOpenAndDueBeforeTodayWithoutADueDateNeverOverdue(): void {
		$where = $this->whereOf(['paymentStatus' => 'overdue', 'today' => $this->today()]);

		$this->assertContains('paid_at IS NULL', $where);
		$this->assertContains('due_date < 2026-12-15', $where);
		$this->assertContains('status = committed', $where);
		$this->assertContains('invoice_type = invoice', $where);
	}

	public function testUnpaidMeansOpenAndNotYetDueOrWithoutDueDate(): void {
		$where = $this->whereOf(['paymentStatus' => 'unpaid', 'today' => $this->today()]);

		$this->assertContains('paid_at IS NULL', $where);
		$this->assertContains('(due_date IS NULL OR due_date >= 2026-12-15)', $where);
		$this->assertContains('status = committed', $where);
	}

	public function testPaymentStatusIsIgnoredWithoutTheCompanyDay(): void {
		$this->assertSame(['invoice_type IN [invoice,cancellation]'], $this->whereOf(['paymentStatus' => 'paid']));
	}

	public function testSearchLooksIntoFiveColumnsAndEscapesWildcards(): void {
		$where = $this->whereOf(['search' => '100%_x']);

		$this->assertContains(
			'(number ILIKE %100\%\_x% OR recipient_name ILIKE %100\%\_x% OR recipient_customer_number ILIKE %100\%\_x% OR reference_number ILIKE %100\%\_x% OR order_number ILIKE %100\%\_x%)',
			$where
		);
	}

	public function testCustomerIdFiltersOnTheCustomerColumn(): void {
		$this->assertContains('customer_id = 42', $this->whereOf(['customerId' => 42]));
	}

	public function testRecurringIdFiltersOnTheSeriesColumn(): void {
		$this->assertContains('recurring_id = 7', $this->whereOf(['recurringId' => 7]));
	}

	public function testRunInvoicesAreLimitedToTheirSeries(): void {
		$this->assertSame([], (new InvoiceMapper($this->recordingDb()))->findByRecurringRunIds(7, [101, 102]));

		$this->assertCount(1, $this->queries);
		$this->assertSame(['recurring_id = 7', 'id IN [101,102]'], $this->queries[0]['where']);
	}

	public function testInvoicesOfAnOrderAreOnlyInvoicesReadInChunks(): void {
		$this->assertSame([], (new InvoiceMapper($this->recordingDb()))->findByOrderIds([]));
		$this->assertSame([], $this->queries);

		(new InvoiceMapper($this->recordingDb()))->findByOrderIds([7, 8, 7]);
		$this->assertSame(['order_id IN [7,8]', 'invoice_type = invoice'], $this->queries[0]['where']);
		$this->assertSame(['id ASC'], $this->queries[0]['order']);

		$this->queries = [];
		(new InvoiceMapper($this->recordingDb()))->findByOrderIds(range(1, 501));
		$this->assertCount(2, $this->queries);
	}

	public function testWithoutRunInvoicesThereIsNoQuery(): void {
		$this->assertSame([], (new InvoiceMapper($this->recordingDb()))->findByRecurringRunIds(7, []));
		$this->assertSame([], $this->queries);
	}

	public function testRunsOfASeriesComeNewestFirstAndPaged(): void {
		(new RecurringRunMapper($this->recordingDb()))->findForSeries(7, 25, 50);

		$this->assertSame(['recurring_id = 7'], $this->queries[0]['where']);
		$this->assertSame(['occurrence_index DESC', 'id DESC'], $this->queries[0]['order']);
		$this->assertSame([25, 50], [$this->queries[0]['maxResults'], $this->queries[0]['firstResult']]);
	}

	public function testExistingFiltersStayAsTheyWere(): void {
		$where = $this->whereOf(['orderNumber' => 'O1', 'referenceNumber' => 'R1', 'status' => 'committed', 'from' => new DateTime('2026-01-01'), 'to' => new DateTime('2026-01-31')]);

		$this->assertContains('order_number = O1', $where);
		$this->assertContains('reference_number = R1', $where);
		$this->assertContains('status = committed', $where);
		$this->assertContains('issue_date >= 2026-01-01', $where);
		$this->assertContains('issue_date <= 2026-01-31', $where);
	}

	public function testPagingOnlyAppliesWhenALimitIsGiven(): void {
		(new InvoiceMapper($this->recordingDb()))->findFiltered(['search' => 'x']);
		(new InvoiceMapper($this->recordingDb()))->findFiltered(['limit' => 25, 'offset' => 50]);
		(new InvoiceMapper($this->recordingDb()))->findFiltered(['limit' => 10]);

		$this->assertNull($this->queries[0]['maxResults']);
		$this->assertNull($this->queries[0]['firstResult']);
		$this->assertSame([25, 50], [$this->queries[1]['maxResults'], $this->queries[1]['firstResult']]);
		$this->assertSame([10, 0], [$this->queries[2]['maxResults'], $this->queries[2]['firstResult']]);
	}

	public function testListIsNewestFirstWithAStableTieBreak(): void {
		(new InvoiceMapper($this->recordingDb()))->findFiltered([]);

		$this->assertSame(['created_at DESC', 'id DESC'], $this->queries[0]['order']);
	}

	public function testCountAppliesTheSameConditionsWithoutOrderOrPaging(): void {
		$count = (new InvoiceMapper($this->recordingDb(fetchOne: 7)))->countFiltered(['paymentStatus' => 'overdue', 'today' => $this->today(), 'limit' => 5]);

		$this->assertSame(7, $count);
		$this->assertContains('due_date < 2026-12-15', $this->queries[0]['where']);
		$this->assertSame(['COUNT(id)'], $this->queries[0]['select']);
		$this->assertSame([], $this->queries[0]['order']);
		$this->assertNull($this->queries[0]['maxResults']);
	}

	public function testCountByTypesCountsOnlyTheGivenTypes(): void {
		$count = (new InvoiceMapper($this->recordingDb(fetchOne: 3)))->countByTypes(['quote'], 8);

		$this->assertSame(3, $count);
		$this->assertSame(['invoice_type IN [quote]', 'company_id = 8'], $this->queries[0]['where']);
	}

	public function testListByTypesPagesWithTheSameOrder(): void {
		(new InvoiceMapper($this->recordingDb()))->findByTypes(['quote'], 8, 20, 40);

		$this->assertSame(['created_at DESC', 'id DESC'], $this->queries[0]['order']);
		$this->assertSame([20, 40], [$this->queries[0]['maxResults'], $this->queries[0]['firstResult']]);
	}

	public function testOpenTotalsSumsAllOpenAndThenTheOverdueSubset(): void {
		$totals = (new InvoiceMapper($this->recordingDb(['cnt' => '4', 'sum_cents' => '714000'])))->openTotals($this->today(), 8);

		$base = ['status = committed', 'invoice_type = invoice', 'paid_at IS NULL', 'company_id = 8'];
		$this->assertSame($base, $this->queries[0]['where']);
		$this->assertSame([...$base, 'due_date < 2026-12-15'], $this->queries[1]['where']);
		$this->assertSame(['COUNT(id)', 'SUM(total_cents) AS sum_cents'], $this->queries[0]['select']);
		$this->assertSame(['openCount' => 4, 'openTotalCents' => 714000, 'overdueCount' => 4, 'overdueTotalCents' => 714000], $totals);
	}

	public function testOpenTotalsCanBeLimitedToACustomer(): void {
		(new InvoiceMapper($this->recordingDb()))->openTotals($this->today(), 8, 9);

		$this->assertContains('customer_id = 9', $this->queries[0]['where']);
		$this->assertContains('customer_id = 9', $this->queries[1]['where']);
	}

	public function testOpenTotalsOfNothingAreZero(): void {
		$totals = (new InvoiceMapper($this->recordingDb(['cnt' => '0', 'sum_cents' => null])))->openTotals($this->today(), 8);

		$this->assertSame(['openCount' => 0, 'openTotalCents' => 0, 'overdueCount' => 0, 'overdueTotalCents' => 0], $totals);
	}

	public function testOpenTotalsSurviveAnEmptyResultRow(): void {
		$totals = (new InvoiceMapper($this->recordingDb(false)))->openTotals($this->today(), 8);

		$this->assertSame(0, $totals['openCount']);
	}

	public function testReadsPerCompany(): void {
		$mapper = new InvoiceMapper($this->recordingDb());
		$day = $this->today();
		$mapper->findDirectDebitDue($day, 8);
		$mapper->findPendingDatev(8);
		$mapper->findQuoteNumbersInFamily('AN-1', 8);
		$mapper->findIssuedBetween($day, $day, 8);
		$mapper->findPaidBetween($day, $day, 8);
		$mapper->findByTypes(['order'], 8);
		$mapper->findFiltered(['companyId' => 8]);

		$this->assertCount(7, $this->queries);
		foreach ($this->queries as $query) {
			$this->assertContains('company_id = 8', $query['where']);
		}
	}

	public function testNumbersOfOtherCompaniesAreOnlySearchedAmongThose(): void {
		$mapper = new InvoiceMapper($this->recordingDb());

		$this->assertSame([], $mapper->findNumbersOfOthers([], 1, [2]));
		$this->assertSame([], $mapper->findNumbersOfOthers(['RE-1'], 1, []));
		$this->assertSame([], $this->queries);

		$mapper->findNumbersOfOthers(['RE-1', 'RE-9'], 1, [1, 2]);
		$this->assertSame(['number IN [RE-1,RE-9]', 'company_id IN [2]'], $this->queries[0]['where']);
	}
}

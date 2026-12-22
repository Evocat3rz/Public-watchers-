import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_TRADES, formatShortDate } from '../data/politicians';
import type { Party, TradeAction } from '../types';
import { ActionBadge } from './ActionBadge';
import { PartyBadge } from './PartyBadge';

interface AllTradesViewProps {
  onSelectPolitician: (id: string) => void;
}

export function AllTradesView({ onSelectPolitician }: AllTradesViewProps) {
  const [query, setQuery] = useState('');
  const [actionFilter, setActionFilter] = useState<'All' | TradeAction>('All');
  const [partyFilter, setPartyFilter] = useState<'All' | Party>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TRADES.filter((trade) => {
      if (actionFilter !== 'All' && trade.action !== actionFilter) return false;
      if (partyFilter !== 'All' && trade.party !== partyFilter) return false;
      if (!q) return true;
      const hay = [
        trade.politicianName,
        trade.ticker,
        trade.company,
        trade.party,
        trade.stateCode,
        trade.office,
        trade.action,
        trade.owner,
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((token) => hay.includes(token));
    });
  }, [query, actionFilter, partyFilter]);

  return (
    <div className="animate-view-enter space-y-6">
      <section className="max-w-2xl pt-1">
        <h1 className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)]">
          Reported Trade Feed
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Chronological sample transactions across all profiles. Select any entry to inspect the full disclosure record.
        </p>
      </section>

      <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter trades by ticker, company, politician, or party"
            aria-label="Filter reported trades"
            className="min-h-[48px] w-full rounded-xl bg-[var(--surface-tonal)] py-3 pl-11 pr-11 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:bg-[var(--surface-card)] focus:outline-2 focus:outline-[var(--accent-primary)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--border-subtle)]/50 hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <div
            role="group"
            aria-label="Filter by Buy or Sell"
            className="flex items-center gap-1 rounded-xl bg-[var(--surface-tonal)] p-1"
          >
            {(['All', 'Buy', 'Sell'] as const).map((option) => {
              const active = actionFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActionFilter(option)}
                  aria-pressed={active}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option === 'All' ? 'All actions' : option}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Filter by party"
            className="flex items-center gap-1 rounded-xl bg-[var(--surface-tonal)] p-1"
          >
            {(['All', 'Democratic', 'Republican'] as const).map((option) => {
              const active = partyFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setPartyFilter(option)}
                  aria-pressed={active}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {option === 'All' ? 'All parties' : option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Showing{' '}
            <span className="font-mono tabular-nums text-[var(--text-primary)]">
              {filtered.length}
            </span>{' '}
            of{' '}
            <span className="font-mono tabular-nums text-[var(--text-primary)]">
              {ALL_TRADES.length}
            </span>{' '}
            sample transactions
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl bg-[var(--surface-tonal)] px-5 py-10 text-center">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              No transactions match your filters
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActionFilter('All');
                setPartyFilter('All');
              }}
              className="mt-3 min-h-[40px] rounded-lg px-3 text-sm font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile list */}
            <ul className="divide-y divide-[var(--border-subtle)] md:hidden">
              {filtered.map((trade) => (
                <li key={trade.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPolitician(trade.politicianId)}
                    className="flex w-full flex-col gap-1.5 py-3.5 text-left transition-colors hover:bg-[var(--surface-hover)] cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {trade.politicianName}
                        </span>
                        <span className="ml-2 text-xs text-[var(--text-muted)]">
                          {trade.partyCode}-{trade.stateCode}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        {formatShortDate(trade.date)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                          {trade.ticker}
                        </span>
                        <ActionBadge action={trade.action} />
                      </div>
                      <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                        {trade.amountRange}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--text-muted)]">
                    <th className="py-2.5 pr-4 font-medium">Date</th>
                    <th className="py-2.5 pr-4 font-medium">Politician</th>
                    <th className="py-2.5 pr-4 font-medium">Ticker</th>
                    <th className="py-2.5 pr-4 font-medium">Asset</th>
                    <th className="py-2.5 pr-4 font-medium">Action</th>
                    <th className="py-2.5 pr-4 font-medium">Amount range</th>
                    <th className="py-2.5 text-right font-medium">Account</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {filtered.map((trade) => (
                    <tr
                      key={trade.id}
                      onClick={() => onSelectPolitician(trade.politicianId)}
                      className="cursor-pointer transition-colors hover:bg-[var(--surface-hover)]"
                    >
                      <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                        {formatShortDate(trade.date)}
                      </td>
                      <td className="whitespace-nowrap py-3.5 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-[var(--text-primary)]">
                            {trade.politicianName}
                          </span>
                          <PartyBadge party={trade.party} compact />
                          <span className="text-xs text-[var(--text-muted)]">
                            {trade.stateCode}
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-sm font-semibold text-[var(--text-primary)]">
                        {trade.ticker}
                      </td>
                      <td className="max-w-[260px] truncate py-3.5 pr-4 text-[var(--text-secondary)]">
                        {trade.company}
                      </td>
                      <td className="whitespace-nowrap py-3.5 pr-4">
                        <ActionBadge action={trade.action} />
                      </td>
                      <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                        {trade.amountRange}
                      </td>
                      <td className="whitespace-nowrap py-3.5 text-right text-xs text-[var(--text-muted)]">
                        {trade.owner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

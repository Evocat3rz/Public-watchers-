import { ArrowLeft, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatShortDate } from '../data/politicians';
import type { Politician, TradeAction } from '../types';
import { ActionBadge } from './ActionBadge';
import { PartyBadge } from './PartyBadge';
import { PoliticianAvatar } from './PoliticianAvatar';

interface DetailViewProps {
  politician: Politician;
  onBack: () => void;
}

export function DetailView({ politician, onBack }: DetailViewProps) {
  const [actionFilter, setActionFilter] = useState<'All' | TradeAction>('All');
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);

  const buyCount = useMemo(
    () => politician.trades.filter((t) => t.action === 'Buy').length,
    [politician.trades],
  );
  const sellCount = useMemo(
    () => politician.trades.filter((t) => t.action === 'Sell').length,
    [politician.trades],
  );

  const filteredTrades = useMemo(() => {
    return [...politician.trades]
      .filter((t) => {
        if (actionFilter !== 'All' && t.action !== actionFilter) return false;
        if (selectedTicker && t.ticker !== selectedTicker) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [politician.trades, actionFilter, selectedTicker]);

  const handleToggleTicker = (ticker: string) => {
    setSelectedTicker((current) => (current === ticker ? null : ticker));
  };

  return (
    <div className="animate-view-enter space-y-6">
      {/* Desktop inline back link (mobile has back arrow in sticky top app bar) */}
      <div className="hidden md:block">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-2 -ml-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-tonal)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Directory
        </button>
      </div>

      {/* Profile Header & Bio */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <PoliticianAvatar
              initials={politician.initials}
              party={politician.party}
              size="lg"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-balance text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {politician.name}
                </h1>
                <PartyBadge party={politician.party} />
              </div>

              <p className="mt-1.5 text-[15px] font-medium text-[var(--text-secondary)]">
                {politician.office}
                <span className="mx-2 text-[var(--text-muted)]" aria-hidden="true">·</span>
                {politician.state}
              </p>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {politician.officeNote}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {politician.filingSource}
              </p>
            </div>
          </div>
        </div>

        {/* Hairline summary strip */}
        <div className="mt-6 grid grid-cols-3 gap-4 border-y border-[var(--border-subtle)] py-4">
          <div>
            <p className="text-xs text-[var(--text-muted)]">Reported trades</p>
            <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--text-primary)]">
              {politician.trades.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Top holdings</p>
            <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[var(--text-primary)]">
              {politician.topHoldings.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Last filing</p>
            <p className="mt-0.5 font-mono text-sm font-medium tabular-nums text-[var(--text-primary)] sm:text-base">
              {formatShortDate(politician.lastFilingDate)}
            </p>
          </div>
        </div>

        {/* Biography & neutral context */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Biography
            </h2>
            <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {politician.bio}
            </p>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Disclosure context
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {politician.disclosureContext}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split on Desktop: Holdings + Trade History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Top Holdings */}
        <section
          aria-labelledby="holdings-heading"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-6 lg:col-span-4 lg:self-start"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2
              id="holdings-heading"
              className="text-lg font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Top Holdings
            </h2>
            <span className="text-xs text-[var(--text-muted)]">
              Tap to filter trades
            </span>
          </div>

          <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
            {politician.topHoldings.map((holding) => {
              const isSelected = selectedTicker === holding.ticker;
              const matchingTradeCount = politician.trades.filter(
                (t) => t.ticker === holding.ticker,
              ).length;

              return (
                <li key={`${holding.ticker}-${holding.owner}`}>
                  <button
                    type="button"
                    onClick={() => handleToggleTicker(holding.ticker)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[56px] w-full items-start justify-between gap-3 rounded-xl px-2.5 py-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent-tonal)] text-[var(--accent-tonal-text)]'
                        : 'hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                          {holding.ticker}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          {holding.assetType}
                          <span className="mx-1" aria-hidden="true">·</span>
                          {holding.owner}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-sm text-[var(--text-secondary)]">
                        {holding.name}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                        {holding.valueRange}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {matchingTradeCount}{' '}
                        {matchingTradeCount === 1 ? 'trade' : 'trades'}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Trade History */}
        <section
          aria-labelledby="trades-heading"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 sm:p-6 lg:col-span-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="trades-heading"
                className="text-lg font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Trade History
              </h2>

              {selectedTicker && (
                <button
                  type="button"
                  onClick={() => setSelectedTicker(null)}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-md bg-[var(--accent-tonal)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--accent-tonal-text)] cursor-pointer"
                >
                  {selectedTicker}
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {politician.trades.length > 0 && (
              <div
                role="group"
                aria-label="Filter trades by action"
                className="flex w-fit items-center gap-1 rounded-xl bg-[var(--surface-tonal)] p-1"
              >
                {(
                  [
                    { key: 'All', label: `All (${politician.trades.length})` },
                    { key: 'Buy', label: `Buy (${buyCount})` },
                    { key: 'Sell', label: `Sell (${sellCount})` },
                  ] as const
                ).map(({ key, label }) => {
                  const active = actionFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActionFilter(key)}
                      aria-pressed={active}
                      className={`min-h-[34px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {politician.trades.length === 0 ? (
            <div className="mt-6 rounded-xl bg-[var(--surface-tonal)] px-5 py-10 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No reported trades in this sample period
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
                Disclosed assets are listed under Top Holdings and reflect diversified funds,
                bonds, or retirement accounts rather than individual transaction entries.
              </p>
            </div>
          ) : filteredTrades.length === 0 ? (
            <div className="mt-6 rounded-xl bg-[var(--surface-tonal)] px-5 py-8 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No trades match the active filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setActionFilter('All');
                  setSelectedTicker(null);
                }}
                className="mt-3 min-h-[40px] rounded-lg px-3 text-sm font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
              >
                Show all {politician.trades.length} trades
              </button>
            </div>
          ) : (
            <>
              {/* Mobile stacked readable list */}
              <ul className="mt-4 divide-y divide-[var(--border-subtle)] sm:hidden">
                {filteredTrades.map((trade) => (
                  <li key={trade.id} className="py-3.5 first:pt-2 last:pb-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                            {trade.ticker}
                          </span>
                          <ActionBadge action={trade.action} />
                        </div>
                        <p className="mt-1 truncate text-sm text-[var(--text-secondary)]">
                          {trade.company}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        {formatShortDate(trade.date)}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                        {trade.amountRange}
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {trade.owner}
                        <span className="mx-1" aria-hidden="true">·</span>
                        {trade.assetType}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Desktop clean tabular layout */}
              <div className="mt-4 hidden overflow-x-auto sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-xs font-medium text-[var(--text-muted)]">
                      <th className="py-2.5 pr-4 font-medium">Date</th>
                      <th className="py-2.5 pr-4 font-medium">Ticker</th>
                      <th className="py-2.5 pr-4 font-medium">Asset</th>
                      <th className="py-2.5 pr-4 font-medium">Action</th>
                      <th className="py-2.5 pr-4 font-medium">Amount range</th>
                      <th className="py-2.5 text-right font-medium">Account</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {filteredTrades.map((trade) => (
                      <tr
                        key={trade.id}
                        className="transition-colors hover:bg-[var(--surface-hover)]"
                      >
                        <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                          {formatShortDate(trade.date)}
                        </td>
                        <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-sm font-semibold text-[var(--text-primary)]">
                          {trade.ticker}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="text-sm text-[var(--text-primary)]">
                            {trade.company}
                          </span>
                          <span className="ml-2 text-xs text-[var(--text-muted)]">
                            {trade.assetType}
                          </span>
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
    </div>
  );
}

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo } from 'react';
import type { Chamber, Party, Politician, SortOption } from '../types';
import { PoliticianCard } from './PoliticianCard';

interface DirectoryViewProps {
  politicians: Politician[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  partyFilter: 'All' | Party;
  onPartyFilterChange: (party: 'All' | Party) => void;
  chamberFilter: 'All' | Chamber;
  onChamberFilterChange: (chamber: 'All' | Chamber) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onSelectPolitician: (id: string) => void;
  onResetFilters: () => void;
}

const PARTY_OPTIONS: Array<'All' | Party> = ['All', 'Democratic', 'Republican'];
const CHAMBER_OPTIONS: Array<'All' | Chamber> = [
  'All',
  'Senate',
  'House',
  'Executive / Former',
];

function matchesQuery(p: Politician, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    p.name,
    p.party,
    p.partyCode,
    p.state,
    p.stateCode,
    p.office,
    p.officeNote,
    p.chamber,
    p.districtOrClass,
    ...p.topHoldings.flatMap((h) => [h.ticker, h.name, h.assetType]),
    ...p.trades.flatMap((t) => [t.ticker, t.company, t.action]),
  ]
    .join(' ')
    .toLowerCase();

  return query
    .split(/\s+/)
    .every((token) => haystack.includes(token));
}

export function DirectoryView({
  politicians,
  searchQuery,
  onSearchChange,
  partyFilter,
  onPartyFilterChange,
  chamberFilter,
  onChamberFilterChange,
  sortBy,
  onSortChange,
  onSelectPolitician,
  onResetFilters,
}: DirectoryViewProps) {
  const filtered = useMemo(() => {
    const matches = politicians.filter((p) => {
      if (partyFilter !== 'All' && p.party !== partyFilter) return false;
      if (chamberFilter !== 'All' && p.chamber !== chamberFilter) return false;
      return matchesQuery(p, searchQuery);
    });

    return [...matches].sort((a, b) => {
      switch (sortBy) {
        case 'state':
          return a.state.localeCompare(b.state) || a.name.localeCompare(b.name);
        case 'trades-desc':
          return b.trades.length - a.trades.length || a.name.localeCompare(b.name);
        case 'party':
          return a.party.localeCompare(b.party) || a.name.localeCompare(b.name);
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [politicians, partyFilter, chamberFilter, searchQuery, sortBy]);

  const totalTrades = useMemo(
    () => politicians.reduce((acc, p) => acc + p.trades.length, 0),
    [politicians],
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    partyFilter !== 'All' ||
    chamberFilter !== 'All';

  return (
    <div className="animate-view-enter space-y-6">
      <section className="space-y-3 pt-1">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)]">
              Public Disclosure Directory
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Search U.S. political figures by name, party, state, office, or stock ticker.
              <span className="hidden sm:inline">
                {' '}
                Sample entries are modeled on House Clerk, Senate OPR, and OGE STOCK Act filings.
              </span>
            </p>
          </div>

          <div className="flex items-center gap-5 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)] md:border-t-0 md:pt-0">
            <div>
              <span className="block text-[11px]">Profiles</span>
              <span className="mt-0.5 block font-mono text-base font-semibold tabular-nums text-[var(--text-primary)]">
                {politicians.length}
              </span>
            </div>
            <div className="h-7 w-px bg-[var(--border-subtle)]" aria-hidden="true" />
            <div>
              <span className="block text-[11px]">Sample trades</span>
              <span className="mt-0.5 block font-mono text-base font-semibold tabular-nums text-[var(--text-primary)]">
                {totalTrades}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <section
        aria-label="Search and filter politicians"
        className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, party, state, office, or ticker (e.g., NVDA, Texas, Senator)"
            aria-label="Search politicians by name, party, state, office, or stock ticker"
            className="min-h-[48px] w-full rounded-xl bg-[var(--surface-tonal)] py-3 pl-11 pr-11 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:bg-[var(--surface-card)] focus:outline-2 focus:outline-[var(--accent-primary)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--border-subtle)]/50 hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {/* Party Filter */}
            <div
              role="group"
              aria-label="Filter by party"
              className="flex items-center gap-1 rounded-xl bg-[var(--surface-tonal)] p-1"
            >
              {PARTY_OPTIONS.map((option) => {
                const active = partyFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onPartyFilterChange(option)}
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

            {/* Chamber / Office Filter */}
            <div
              role="group"
              aria-label="Filter by office"
              className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-[var(--surface-tonal)] p-1"
            >
              {CHAMBER_OPTIONS.map((option) => {
                const active = chamberFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onChamberFilterChange(option)}
                    aria-pressed={active}
                    className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {option === 'All' ? 'All offices' : option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <label className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="min-h-[36px] rounded-lg bg-[var(--surface-tonal)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] focus:outline-2 focus:outline-[var(--accent-primary)] cursor-pointer"
              >
                <option value="name">Name (A–Z)</option>
                <option value="state">State (A–Z)</option>
                <option value="party">Party</option>
                <option value="trades-desc">Reported trades</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-3 px-0.5">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          Showing{' '}
          <span className="font-mono tabular-nums text-[var(--text-primary)]">
            {filtered.length}
          </span>{' '}
          of{' '}
          <span className="font-mono tabular-nums text-[var(--text-primary)]">
            {politicians.length}
          </span>{' '}
          {politicians.length === 1 ? 'profile' : 'profiles'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="min-h-[32px] whitespace-nowrap shrink-0 text-xs font-medium text-[var(--accent-primary)] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <section
          aria-label="Politicians list"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((politician) => (
            <PoliticianCard
              key={politician.id}
              politician={politician}
              onSelect={onSelectPolitician}
            />
          ))}
        </section>
      ) : (
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-6 py-12 text-center">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            No matching profiles
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-[var(--text-secondary)]">
            Try searching for a different name, state, office, or stock ticker symbol like{' '}
            <span className="font-mono text-[var(--text-primary)]">NVDA</span> or{' '}
            <span className="font-mono text-[var(--text-primary)]">VTI</span>.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] dark:text-slate-950 cursor-pointer"
          >
            Clear search and filters
          </button>
        </section>
      )}
    </div>
  );
}

import { ChevronRight } from 'lucide-react';
import type { Politician } from '../types';
import { PartyBadge } from './PartyBadge';
import { PoliticianAvatar } from './PoliticianAvatar';

interface PoliticianCardProps {
  politician: Politician;
  onSelect: (id: string) => void;
}

export function PoliticianCard({ politician, onSelect }: PoliticianCardProps) {
  const tradeCount = politician.trades.length;
  const visibleHoldings = politician.topHoldings.slice(0, 4);
  const remainingCount = politician.topHoldings.length - visibleHoldings.length;

  return (
    <button
      type="button"
      onClick={() => onSelect(politician.id)}
      className="group flex h-full w-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 text-left transition-[transform,border-color,background-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] active:scale-[0.99] cursor-pointer"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <PoliticianAvatar
              initials={politician.initials}
              party={politician.party}
              size="md"
            />
            <div className="min-w-0">
              <h2 className="truncate text-[17px] font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
                {politician.name}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)]">
                <PartyBadge party={politician.party} />
                <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
                <span className="truncate">{politician.state}</span>
              </div>
            </div>
          </div>

          <ChevronRight
            className="mt-1 h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {politician.office}
          <span className="mx-1.5 text-[var(--text-muted)]" aria-hidden="true">·</span>
          <span className="text-[var(--text-muted)]">{politician.districtOrClass}</span>
        </p>
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <p className="text-xs text-[var(--text-muted)]">Reported trades</p>
            <p className="mt-0.5 font-mono text-base font-medium tabular-nums text-[var(--text-primary)]">
              {tradeCount}
            </p>
          </div>

          <div className="min-w-0 text-right">
            <p className="text-xs text-[var(--text-muted)]">Top holdings</p>
            <p className="mt-0.5 truncate font-mono text-xs font-medium text-[var(--text-secondary)]">
              {visibleHoldings.map((h) => h.ticker).join(' · ')}
              {remainingCount > 0 ? ` +${remainingCount}` : ''}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}

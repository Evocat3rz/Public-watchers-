import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import type { TradeAction } from '../types';

interface ActionBadgeProps {
  action: TradeAction;
}

export function ActionBadge({ action }: ActionBadgeProps) {
  const isBuy = action === 'Buy';

  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${
        isBuy
          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
          : 'bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
      }`}
    >
      {isBuy ? (
        <ArrowDownLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {action}
    </span>
  );
}

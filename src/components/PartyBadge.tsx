import type { Party } from '../types';

interface PartyBadgeProps {
  party: Party;
  compact?: boolean;
}

export function PartyBadge({ party, compact = false }: PartyBadgeProps) {
  const isDemocrat = party === 'Democratic';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 rounded-md px-2 py-0.5 text-xs font-medium tracking-tight ${
        isDemocrat
          ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200'
          : 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-200'
      }`}
    >
      {compact ? (isDemocrat ? 'D' : 'R') : party}
    </span>
  );
}

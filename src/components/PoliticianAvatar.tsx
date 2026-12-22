import type { Party } from '../types';

interface PoliticianAvatarProps {
  initials: string;
  party: Party;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-xl',
} as const;

export function PoliticianAvatar({
  initials,
  party,
  size = 'md',
}: PoliticianAvatarProps) {
  const isDemocrat = party === 'Democratic';

  return (
    <div
      aria-hidden="true"
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold tracking-tight ${SIZE_MAP[size]} ${
        isDemocrat
          ? 'bg-blue-100/80 text-blue-900 dark:bg-blue-950/80 dark:text-blue-100'
          : 'bg-red-100/80 text-red-900 dark:bg-red-950/80 dark:text-red-100'
      }`}
    >
      {initials}
    </div>
  );
}

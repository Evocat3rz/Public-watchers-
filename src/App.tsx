import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  Moon,
  Sun,
  Users,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutView } from './components/AboutView';
import { AllTradesView } from './components/AllTradesView';
import { DetailView } from './components/DetailView';
import { DirectoryView } from './components/DirectoryView';
import { POLITICIANS } from './data/politicians';
import type { AppTab, Chamber, Party, SortOption } from './types';

function readInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('publicwatch-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function readHashPoliticianId(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#/politician/')) {
    const id = decodeURIComponent(hash.slice('#/politician/'.length));
    return POLITICIANS.some((p) => p.id === id) ? id : null;
  }
  return null;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme);
  const [activeTab, setActiveTab] = useState<AppTab>('directory');
  const [selectedPoliticianId, setSelectedPoliticianId] = useState<string | null>(
    readHashPoliticianId,
  );

  // Directory filter state preserved across list <-> detail navigation
  const [searchQuery, setSearchQuery] = useState('');
  const [partyFilter, setPartyFilter] = useState<'All' | Party>('All');
  const [chamberFilter, setChamberFilter] = useState<'All' | Chamber>('All');
  const [sortBy, setSortBy] = useState<SortOption>('name');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('publicwatch-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const id = readHashPoliticianId();
      setSelectedPoliticianId(id);
      if (id) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedPolitician = useMemo(
    () => POLITICIANS.find((p) => p.id === selectedPoliticianId) ?? null,
    [selectedPoliticianId],
  );

  const handleSelectPolitician = useCallback((id: string) => {
    setSelectedPoliticianId(id);
    window.history.pushState(null, '', `#/politician/${encodeURIComponent(id)}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedPoliticianId(null);
    window.history.pushState(null, '', '#/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSwitchTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    setSelectedPoliticianId(null);
    window.history.pushState(null, '', '#/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setPartyFilter('All');
    setChamberFilter('All');
    setSortBy('name');
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navItems: Array<{ id: AppTab; label: string; icon: typeof Users }> = [
    { id: 'directory', label: 'Directory', icon: Users },
    { id: 'trades', label: 'Trades', icon: ArrowLeftRight },
    { id: 'about', label: 'About', icon: BookOpen },
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      {/* Top App Bar: Desktop 3-zone contract, Mobile compact 52px */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--surface-card)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16">
          {/* Zone 1: Brand wordmark (or mobile Back + politician name in detail view) */}
          <div className="flex min-w-0 items-center gap-2">
            {selectedPolitician && (
              <button
                type="button"
                onClick={handleBackToList}
                aria-label="Back to Directory"
                className="flex h-11 w-11 -ml-2 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-tonal)] md:hidden cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            {selectedPolitician ? (
              <>
                <span className="truncate text-base font-semibold tracking-tight text-[var(--text-primary)] md:hidden">
                  {selectedPolitician.name}
                </span>
                <button
                  type="button"
                  onClick={() => handleSwitchTab('directory')}
                  className="hidden whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[var(--text-primary)] md:inline-block cursor-pointer"
                >
                  PublicWatch
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleSwitchTab('directory')}
                className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[var(--text-primary)] cursor-pointer"
              >
                PublicWatch
              </button>
            )}
          </div>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-7 text-sm font-medium md:flex"
          >
            {navItems.map(({ id, label }) => {
              const isCurrent = !selectedPolitician && activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSwitchTab(id)}
                  className={`relative flex h-full items-center whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {label}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-t-full bg-[var(--accent-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary utility action (Theme toggle) */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
              }
              title={
                theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
              }
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-tonal)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto w-full max-w-6xl flex-1 px-4 pt-5 sm:px-6 md:pb-12 md:pt-8 ${
          selectedPolitician ? 'pb-10' : 'pb-22'
        }`}
      >
        {selectedPolitician ? (
          <DetailView
            politician={selectedPolitician}
            onBack={handleBackToList}
          />
        ) : activeTab === 'directory' ? (
          <DirectoryView
            politicians={POLITICIANS}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            partyFilter={partyFilter}
            onPartyFilterChange={setPartyFilter}
            chamberFilter={chamberFilter}
            onChamberFilterChange={setChamberFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onSelectPolitician={handleSelectPolitician}
            onResetFilters={handleResetFilters}
          />
        ) : activeTab === 'trades' ? (
          <AllTradesView onSelectPolitician={handleSelectPolitician} />
        ) : (
          <AboutView />
        )}
      </main>

      {/* Quiet Footer (Desktop & Detail screens) */}
      <footer
        className={`border-t border-[var(--border-subtle)] py-6 text-xs text-[var(--text-muted)] ${
          selectedPolitician ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            PublicWatch · Illustrative sample data modeled on U.S. House Clerk, Senate OPR, and OGE disclosures.
          </p>
          <button
            type="button"
            onClick={() => handleSwitchTab('about')}
            className="w-fit whitespace-nowrap font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:underline cursor-pointer"
          >
            Data & methodology
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (56px, hidden on detail view for max reading room) */}
      {!selectedPolitician && (
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--surface-card)]/95 backdrop-blur-md md:hidden"
        >
          <div className="grid h-14 grid-cols-3 items-center">
            {navItems.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSwitchTab(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-14 items-center justify-center rounded-full transition-colors ${
                      active ? 'bg-[var(--accent-tonal)]' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium leading-none tracking-tight">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

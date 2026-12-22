export function AboutView() {
  return (
    <div className="animate-view-enter mx-auto max-w-3xl space-y-6 pt-1">
      <section>
        <h1 className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[var(--text-primary)]">
          About PublicWatch Data
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          PublicWatch is a neutral civic reference directory designed to make federal financial disclosure records easier to browse, search, and understand on mobile and desktop screens.
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Sample Data Notice
        </h2>
        <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
          The profiles, holdings, dates, and dollar ranges displayed in this version of PublicWatch are illustrative sample records modeled on public U.S. House Clerk Periodic Transaction Reports (PTRs), Senate Office of Public Records filings, and Executive Branch OGE Form 278 disclosures. They are not live legal filings and should not be cited as verified financial advice or complete historical audits.
        </p>
      </section>

      <section className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] px-6">
        <div className="py-5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            The STOCK Act (2012)
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            Under the Stop Trading on Congressional Knowledge Act, members of Congress must publicly disclose securities transactions exceeding $1,000 within 45 days. This requirement applies to the official as well as their spouse and dependent children.
          </p>
        </div>

        <div className="py-5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Why Amount Ranges Appear
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            Federal disclosure forms do not require exact dollar amounts. Instead, filers select statutory brackets such as{' '}
            <span className="font-mono text-xs text-[var(--text-primary)]">$1,001 – $15,000</span>,{' '}
            <span className="font-mono text-xs text-[var(--text-primary)]">$15,001 – $50,000</span>, or{' '}
            <span className="font-mono text-xs text-[var(--text-primary)]">$1,000,001 – $5,000,000</span>.
          </p>
        </div>

        <div className="py-5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Account Ownership Labels
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            Every transaction and holding indicates whether it is held individually (Self), jointly with a family member (Joint), or by a spouse (Spouse). Federal rules require household disclosures for transparency regardless of who placed the order.
          </p>
        </div>

        <div className="py-5">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Official Public Sources
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            Primary federal disclosure portals include the Office of the Clerk of the U.S. House of Representatives (disclosures-clerk.house.gov), the U.S. Senate Office of Public Records (efdsearch.senate.gov), and the U.S. Office of Government Ethics (oge.gov).
          </p>
        </div>
      </section>
    </div>
  );
}

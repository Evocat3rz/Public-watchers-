import type { Holding, Politician } from '../types';

/**
 * Illustrative sample dataset modeled on U.S. House Clerk, Senate Office of
 * Public Records, and Executive Branch OGE Form 278 public financial
 * disclosure formats under the STOCK Act (2012).
 *
 * Entries are representative examples for interface demonstration and are not
 * verified real-time legal filings.
 */
export const POLITICIANS: Politician[] = [
  {
    id: 'nancy-pelosi',
    name: 'Nancy Pelosi',
    initials: 'NP',
    party: 'Democratic',
    partyCode: 'D',
    state: 'California',
    stateCode: 'CA',
    office: 'U.S. Representative',
    officeNote: 'CA-11 · Final term ending Jan 2027',
    chamber: 'House',
    districtOrClass: '11th District',
    filingSource: 'U.S. House Clerk PTR',
    lastFilingDate: '2026-09-18',
    bio: 'Representative for California’s 11th Congressional District in San Francisco since 1987, who served twice as Speaker of the U.S. House of Representatives. In November 2025, she announced she would not seek re-election at the end of her current term.',
    disclosureContext: 'Reported transactions in the sample filings below reflect household accounts managed primarily by her spouse, including large-cap technology equities and long-dated equity options.',
    topHoldings: [
      { ticker: 'NVDA', name: 'NVIDIA Corporation', assetType: 'Equity', valueRange: '$1,000,001 – $5,000,000', owner: 'Spouse' },
      { ticker: 'AAPL', name: 'Apple Inc.', assetType: 'Equity', valueRange: '$1,000,001 – $5,000,000', owner: 'Spouse' },
      { ticker: 'MSFT', name: 'Microsoft Corporation', assetType: 'Equity', valueRange: '$1,000,001 – $5,000,000', owner: 'Spouse' },
      { ticker: 'AVGO', name: 'Broadcom Inc.', assetType: 'Option', valueRange: '$500,001 – $1,000,000', owner: 'Spouse' },
      { ticker: 'PANW', name: 'Palo Alto Networks Inc.', assetType: 'Equity', valueRange: '$500,001 – $1,000,000', owner: 'Spouse' },
    ],
    trades: [
      { id: 'np-01', date: '2026-08-22', filedDate: '2026-09-18', ticker: 'NVDA', company: 'NVIDIA Corporation', action: 'Buy', amountRange: '$500,001 – $1,000,000', owner: 'Spouse', assetType: 'Equity' },
      { id: 'np-02', date: '2026-07-14', filedDate: '2026-08-08', ticker: 'PANW', company: 'Palo Alto Networks Inc.', action: 'Buy', amountRange: '$250,001 – $500,000', owner: 'Spouse', assetType: 'Option' },
      { id: 'np-03', date: '2026-06-28', filedDate: '2026-07-24', ticker: 'AAPL', company: 'Apple Inc.', action: 'Sell', amountRange: '$1,000,001 – $5,000,000', owner: 'Spouse', assetType: 'Equity' },
      { id: 'np-04', date: '2026-05-19', filedDate: '2026-06-12', ticker: 'AVGO', company: 'Broadcom Inc.', action: 'Buy', amountRange: '$500,001 – $1,000,000', owner: 'Spouse', assetType: 'Option' },
      { id: 'np-05', date: '2026-04-09', filedDate: '2026-05-02', ticker: 'MSFT', company: 'Microsoft Corporation', action: 'Sell', amountRange: '$250,001 – $500,000', owner: 'Spouse', assetType: 'Equity' },
      { id: 'np-06', date: '2026-02-20', filedDate: '2026-03-19', ticker: 'AMZN', company: 'Amazon.com Inc.', action: 'Buy', amountRange: '$100,001 – $250,000', owner: 'Spouse', assetType: 'Equity' },
      { id: 'np-07', date: '2026-01-17', filedDate: '2026-02-11', ticker: 'GOOGL', company: 'Alphabet Inc.', action: 'Buy', amountRange: '$250,001 – $500,000', owner: 'Spouse', assetType: 'Option' },
      { id: 'np-08', date: '2025-12-10', filedDate: '2026-01-09', ticker: 'TSLA', company: 'Tesla Inc.', action: 'Sell', amountRange: '$100,001 – $250,000', owner: 'Spouse', assetType: 'Equity' },
    ],
  },
  {
    id: 'tommy-tuberville',
    name: 'Tommy Tuberville',
    initials: 'TT',
    party: 'Republican',
    partyCode: 'R',
    state: 'Alabama',
    stateCode: 'AL',
    office: 'U.S. Senator',
    officeNote: 'AL · Governor-elect (term begins Jan 2027)',
    chamber: 'Senate',
    districtOrClass: 'Senior Senator',
    filingSource: 'Senate Office of Public Records',
    lastFilingDate: '2026-09-05',
    bio: 'Former collegiate football coach elected to the U.S. Senate from Alabama in 2020. Rather than seeking re-election to the Senate in 2026, he ran for and won election as Governor of Alabama, scheduled to take office in January 2027.',
    disclosureContext: 'Sample Senate Periodic Transaction Reports below reflect diversified equity, energy, financial, and industrial trades across managed brokerage accounts.',
    topHoldings: [
      { ticker: 'MSFT', name: 'Microsoft Corporation', assetType: 'Equity', valueRange: '$250,001 – $500,000', owner: 'Joint' },
      { ticker: 'JPM', name: 'JPMorgan Chase & Co.', assetType: 'Equity', valueRange: '$100,001 – $250,000', owner: 'Joint' },
      { ticker: 'XOM', name: 'Exxon Mobil Corporation', assetType: 'Equity', valueRange: '$100,001 – $250,000', owner: 'Self' },
      { ticker: 'HON', name: 'Honeywell International Inc.', assetType: 'Equity', valueRange: '$100,001 – $250,000', owner: 'Joint' },
      { ticker: 'VTI', name: 'Vanguard Total Stock Market ETF', assetType: 'ETF', valueRange: '$250,001 – $500,000', owner: 'Joint' },
    ],
    trades: [
      { id: 'tt-01', date: '2026-08-11', filedDate: '2026-09-05', ticker: 'VTI', company: 'Vanguard Total Stock Market ETF', action: 'Buy', amountRange: '$100,001 – $250,000', owner: 'Joint', assetType: 'ETF' },
      { id: 'tt-02', date: '2026-07-23', filedDate: '2026-08-19', ticker: 'XOM', company: 'Exxon Mobil Corporation', action: 'Sell', amountRange: '$50,001 – $100,000', owner: 'Self', assetType: 'Equity' },
      { id: 'tt-03', date: '2026-06-15', filedDate: '2026-07-12', ticker: 'QCOM', company: 'Qualcomm Inc.', action: 'Buy', amountRange: '$15,001 – $50,000', owner: 'Joint', assetType: 'Equity' },
      { id: 'tt-04', date: '2026-05-04', filedDate: '2026-06-02', ticker: 'HON', company: 'Honeywell International Inc.', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Equity' },
      { id: 'tt-05', date: '2026-04-14', filedDate: '2026-05-10', ticker: 'JPM', company: 'JPMorgan Chase & Co.', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Equity' },
      { id: 'tt-06', date: '2026-03-08', filedDate: '2026-04-04', ticker: 'AAPL', company: 'Apple Inc.', action: 'Sell', amountRange: '$15,001 – $50,000', owner: 'Self', assetType: 'Equity' },
      { id: 'tt-07', date: '2026-02-12', filedDate: '2026-03-11', ticker: 'CLF', company: 'Cleveland-Cliffs Inc.', action: 'Sell', amountRange: '$15,001 – $50,000', owner: 'Self', assetType: 'Equity' },
      { id: 'tt-08', date: '2026-01-24', filedDate: '2026-02-19', ticker: 'MSFT', company: 'Microsoft Corporation', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Equity' },
      { id: 'tt-09', date: '2025-12-03', filedDate: '2026-01-05', ticker: 'HD', company: 'The Home Depot Inc.', action: 'Sell', amountRange: '$15,001 – $50,000', owner: 'Joint', assetType: 'Equity' },
    ],
  },
  {
    id: 'ted-cruz',
    name: 'Ted Cruz',
    initials: 'TC',
    party: 'Republican',
    partyCode: 'R',
    state: 'Texas',
    stateCode: 'TX',
    office: 'U.S. Senator',
    officeNote: 'TX · Senate Commerce Committee Chair',
    chamber: 'Senate',
    districtOrClass: 'Junior Senator',
    filingSource: 'Senate Office of Public Records',
    lastFilingDate: '2026-08-29',
    bio: 'U.S. Senator representing Texas since 2013 and former Solicitor General of Texas. During the 119th Congress, he chairs the Senate Committee on Commerce, Science, and Transportation.',
    disclosureContext: 'Illustrative filings show a portfolio centered on broad index ETFs, short-term U.S. Treasury funds, and occasional household account rebalancing.',
    topHoldings: [
      { ticker: 'VOO', name: 'Vanguard S&P 500 ETF', assetType: 'ETF', valueRange: '$500,001 – $1,000,000', owner: 'Joint' },
      { ticker: 'SGOV', name: 'iShares 0-3 Month Treasury Bond ETF', assetType: 'Treasury', valueRange: '$250,001 – $500,000', owner: 'Joint' },
      { ticker: 'GS', name: 'Goldman Sachs Group Inc.', assetType: 'Equity', valueRange: '$100,001 – $250,000', owner: 'Spouse' },
      { ticker: 'SCHD', name: 'Schwab U.S. Dividend Equity ETF', assetType: 'ETF', valueRange: '$100,001 – $250,000', owner: 'Joint' },
    ],
    trades: [
      { id: 'tc-01', date: '2026-08-03', filedDate: '2026-08-29', ticker: 'SGOV', company: 'iShares 0-3 Month Treasury Bond ETF', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Treasury' },
      { id: 'tc-02', date: '2026-05-21', filedDate: '2026-06-16', ticker: 'VOO', company: 'Vanguard S&P 500 ETF', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'ETF' },
      { id: 'tc-03', date: '2026-03-17', filedDate: '2026-04-11', ticker: 'GS', company: 'Goldman Sachs Group Inc.', action: 'Sell', amountRange: '$15,001 – $50,000', owner: 'Spouse', assetType: 'Equity' },
      { id: 'tc-04', date: '2026-01-12', filedDate: '2026-02-07', ticker: 'SCHD', company: 'Schwab U.S. Dividend Equity ETF', action: 'Buy', amountRange: '$15,001 – $50,000', owner: 'Joint', assetType: 'ETF' },
    ],
  },
  {
    id: 'elizabeth-warren',
    name: 'Elizabeth Warren',
    initials: 'EW',
    party: 'Democratic',
    partyCode: 'D',
    state: 'Massachusetts',
    stateCode: 'MA',
    office: 'U.S. Senator',
    officeNote: 'MA · Senate Banking Committee',
    chamber: 'Senate',
    districtOrClass: 'Senior Senator',
    filingSource: 'Senate Office of Public Records',
    lastFilingDate: '2026-05-15',
    bio: 'Senior U.S. Senator from Massachusetts since 2013 and former Harvard Law School professor specializing in bankruptcy and consumer protection law. She has sponsored legislation proposing restrictions on individual stock ownership by members of Congress.',
    disclosureContext: 'Disclosed holdings consist of diversified retirement mutual funds, bond index funds, and cash deposits rather than individual corporate equities.',
    topHoldings: [
      { ticker: 'CREF', name: 'TIAA-CREF Stock Retirement Fund', assetType: 'Mutual Fund', valueRange: '$1,000,001 – $5,000,000', owner: 'Self' },
      { ticker: 'VFIAX', name: 'Vanguard 500 Index Fund Admiral', assetType: 'Mutual Fund', valueRange: '$500,001 – $1,000,000', owner: 'Joint' },
      { ticker: 'VBTLX', name: 'Vanguard Total Bond Market Index', assetType: 'Mutual Fund', valueRange: '$250,001 – $500,000', owner: 'Joint' },
    ],
    trades: [
      { id: 'ew-01', date: '2026-04-06', filedDate: '2026-05-01', ticker: 'VBTLX', company: 'Vanguard Total Bond Market Index', action: 'Buy', amountRange: '$15,001 – $50,000', owner: 'Joint', assetType: 'Mutual Fund' },
    ],
  },
  {
    id: 'chuck-schumer',
    name: 'Chuck Schumer',
    initials: 'CS',
    party: 'Democratic',
    partyCode: 'D',
    state: 'New York',
    stateCode: 'NY',
    office: 'U.S. Senator',
    officeNote: 'NY · Senate Democratic Leader',
    chamber: 'Senate',
    districtOrClass: 'Senior Senator',
    filingSource: 'Senate Office of Public Records',
    lastFilingDate: '2026-05-14',
    bio: 'Senior U.S. Senator from New York since 1999 and Senate Democratic Leader. Previously served nine terms in the U.S. House of Representatives representing parts of Brooklyn and Queens.',
    disclosureContext: 'Reported personal assets are concentrated in diversified index mutual funds, federal retirement accounts, and short-term U.S. Treasury securities.',
    topHoldings: [
      { ticker: 'FXAIX', name: 'Fidelity 500 Index Fund', assetType: 'Mutual Fund', valueRange: '$250,001 – $500,000', owner: 'Joint' },
      { ticker: 'VTIAX', name: 'Vanguard Total International Stock Index', assetType: 'Mutual Fund', valueRange: '$100,001 – $250,000', owner: 'Joint' },
      { ticker: 'BIL', name: 'SPDR Bloomberg 1-3 Month T-Bill ETF', assetType: 'Treasury', valueRange: '$50,001 – $100,000', owner: 'Self' },
    ],
    trades: [
      { id: 'cs-01', date: '2026-03-10', filedDate: '2026-04-04', ticker: 'BIL', company: 'SPDR Bloomberg 1-3 Month T-Bill ETF', action: 'Buy', amountRange: '$15,001 – $50,000', owner: 'Self', assetType: 'Treasury' },
      { id: 'cs-02', date: '2025-12-19', filedDate: '2026-01-16', ticker: 'FXAIX', company: 'Fidelity 500 Index Fund', action: 'Buy', amountRange: '$1,001 – $15,000', owner: 'Joint', assetType: 'Mutual Fund' },
    ],
  },
  {
    id: 'marco-rubio',
    name: 'Marco Rubio',
    initials: 'MR',
    party: 'Republican',
    partyCode: 'R',
    state: 'Florida',
    stateCode: 'FL',
    office: 'U.S. Secretary of State',
    officeNote: 'FL · Former U.S. Senator (2011–2025)',
    chamber: 'Executive / Former',
    districtOrClass: 'Cabinet Official',
    filingSource: 'OGE Form 278 / Prior Senate OPR',
    lastFilingDate: '2026-05-15',
    bio: 'Sworn in as U.S. Secretary of State in January 2025 after serving fourteen years as a U.S. Senator from Florida (2011–2025). Prior to entering the Senate, he served as Speaker of the Florida House of Representatives.',
    disclosureContext: 'Annual executive and prior Senate filings list broadly diversified mutual funds, federal Thrift Savings Plan allocations, and standard bank accounts without individual equity trading.',
    topHoldings: [
      { ticker: 'SWPPX', name: 'Schwab S&P 500 Index Fund', assetType: 'Mutual Fund', valueRange: '$100,001 – $250,000', owner: 'Joint' },
      { ticker: 'BND', name: 'Vanguard Total Bond Market ETF', assetType: 'ETF', valueRange: '$50,001 – $100,000', owner: 'Self' },
      { ticker: 'VTI', name: 'Vanguard Total Stock Market ETF', assetType: 'ETF', valueRange: '$50,001 – $100,000', owner: 'Joint' },
    ],
    trades: [],
  },
  {
    id: 'kevin-mccarthy',
    name: 'Kevin McCarthy',
    initials: 'KM',
    party: 'Republican',
    partyCode: 'R',
    state: 'California',
    stateCode: 'CA',
    office: 'Former Speaker of the House',
    officeNote: 'CA-20 · Left Congress Dec 2023',
    chamber: 'Executive / Former',
    districtOrClass: 'Former Representative',
    filingSource: 'U.S. House Clerk (Historical)',
    lastFilingDate: '2024-05-15',
    bio: 'Served as the 55th Speaker of the U.S. House of Representatives in 2023 and represented California’s Bakersfield-based congressional district from 2007 until his resignation from Congress at the end of December 2023.',
    disclosureContext: 'Historical public filings are retained for reference. Sample entries below illustrate his final reportable disclosure period, consisting primarily of diversified mutual funds and Treasury instruments.',
    topHoldings: [
      { ticker: 'VFIAX', name: 'Vanguard 500 Index Fund Admiral', assetType: 'Mutual Fund', valueRange: '$250,001 – $500,000', owner: 'Joint' },
      { ticker: 'VMFXX', name: 'Vanguard Federal Money Market Fund', assetType: 'Treasury', valueRange: '$100,001 – $250,000', owner: 'Joint' },
      { ticker: 'IWM', name: 'iShares Russell 2000 ETF', assetType: 'ETF', valueRange: '$50,001 – $100,000', owner: 'Self' },
    ],
    trades: [
      { id: 'km-01', date: '2023-11-16', filedDate: '2023-12-12', ticker: 'VMFXX', company: 'Vanguard Federal Money Market Fund', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Treasury' },
      { id: 'km-02', date: '2023-09-28', filedDate: '2023-10-20', ticker: 'IWM', company: 'iShares Russell 2000 ETF', action: 'Sell', amountRange: '$15,001 – $50,000', owner: 'Self', assetType: 'ETF' },
      { id: 'km-03', date: '2023-06-14', filedDate: '2023-07-09', ticker: 'VFIAX', company: 'Vanguard 500 Index Fund Admiral', action: 'Buy', amountRange: '$50,001 – $100,000', owner: 'Joint', assetType: 'Mutual Fund' },
    ],
  },
];

export interface FlattenedTrade {
  id: string;
  politicianId: string;
  politicianName: string;
  initials: string;
  party: Politician['party'];
  partyCode: Politician['partyCode'];
  stateCode: string;
  office: string;
  date: string;
  filedDate: string;
  ticker: string;
  company: string;
  action: 'Buy' | 'Sell';
  amountRange: string;
  owner: 'Self' | 'Spouse' | 'Joint';
  assetType: Holding['assetType'];
}

export const ALL_TRADES: FlattenedTrade[] = POLITICIANS.flatMap((p) =>
  p.trades.map((t) => ({
    ...t,
    politicianId: p.id,
    politicianName: p.name,
    initials: p.initials,
    party: p.party,
    partyCode: p.partyCode,
    stateCode: p.stateCode,
    office: p.office,
  })),
).sort((a, b) => b.date.localeCompare(a.date));

export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export type Party = 'Democratic' | 'Republican';

export type Chamber = 'House' | 'Senate' | 'Executive / Former';

export type TradeAction = 'Buy' | 'Sell';

export type AccountOwner = 'Self' | 'Spouse' | 'Joint';

export interface Holding {
  ticker: string;
  name: string;
  assetType: 'Equity' | 'ETF' | 'Mutual Fund' | 'Treasury' | 'Option';
  valueRange: string;
  owner: AccountOwner;
}

export interface TradeRecord {
  id: string;
  date: string; // ISO YYYY-MM-DD
  filedDate: string; // ISO YYYY-MM-DD
  ticker: string;
  company: string;
  action: TradeAction;
  amountRange: string;
  owner: AccountOwner;
  assetType: 'Equity' | 'ETF' | 'Mutual Fund' | 'Treasury' | 'Option';
}

export interface Politician {
  id: string;
  name: string;
  initials: string;
  party: Party;
  partyCode: 'D' | 'R';
  state: string;
  stateCode: string;
  office: string;
  officeNote: string;
  chamber: Chamber;
  districtOrClass: string;
  filingSource: string;
  lastFilingDate: string;
  bio: string;
  disclosureContext: string;
  topHoldings: Holding[];
  trades: TradeRecord[];
}

export type AppTab = 'directory' | 'trades' | 'about';

export type SortOption = 'name' | 'state' | 'trades-desc' | 'party';

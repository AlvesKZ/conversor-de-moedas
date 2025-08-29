export interface QuoteItem {
  code: string;
  codein: string;
  name: string;
  high: string;
  low: string;
  varBid: string;
  pctChange: string;
  bid: string;
  ask: string;
  timestamp: string;
  create_date: string;
}

export type LastQuotesResponse = Record<string, QuoteItem>; // e.g., { USDBRL: QuoteItem }

export interface ConvertRequest {
  from: string;
  to: string;
  amount: number;
}

export interface RateResult {
  from: string;
  to: string;
  bid: number; // buy price numeric
  ask: number; // sell price numeric
  timestamp: number;
}

export interface ConvertResult {
  from: string;
  to: string;
  amount: number;
  convertedAmount: number;
  rate: number;
}

export interface CurrencyListItem {
  pair: string; // e.g. USD-BRL
  name?: string;
}


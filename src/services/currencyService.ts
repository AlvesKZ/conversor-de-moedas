import { currencyHttpClient } from './soapClient';
import { ConvertRequest, ConvertResult, LastQuotesResponse, RateResult } from '../types/currency.types';

function normalizePair(from: string, to: string): string {
  return `${from.toUpperCase()}-${to.toUpperCase()}`;
}

function parseNumber(value: unknown): number {
  const n = typeof value === 'string' ? Number(value) : Number.NaN;
  if (Number.isNaN(n)) throw new Error(`Invalid numeric value: ${value}`);
  return n;
}

export class CurrencyService {
  async listAvailable(): Promise<string[]> {
    return ['USD-BRL', 'EUR-BRL', 'BTC-BRL', 'USD-EUR', 'EUR-USD'];
  }

  async getRate(from: string, to: string): Promise<RateResult> {
    const pair = normalizePair(from, to);
    const data = (await currencyHttpClient.getLastQuotes(pair)) as LastQuotesResponse | { status?: number; message?: string };
    const key = pair.replace('-', '');
    const item = (data as LastQuotesResponse)[key];
    if (!item) {
      throw new Error(`Rate not found for ${pair}`);
    }
    return {
      from: item.code,
      to: item.codein,
      bid: parseNumber(item.bid),
      ask: parseNumber(item.ask),
      timestamp: Number(item.timestamp),
    };
  }

  async convert(payload: ConvertRequest): Promise<ConvertResult> {
    if (!payload || !payload.from || !payload.to || typeof payload.amount !== 'number') {
      throw new Error('Invalid convert request');
    }
    const rate = await this.getRate(payload.from, payload.to);
    const convertedAmount = payload.amount * rate.bid;
    return {
      from: payload.from.toUpperCase(),
      to: payload.to.toUpperCase(),
      amount: payload.amount,
      convertedAmount,
      rate: rate.bid,
    };
  }

  async getRates(base: string, targets: string[]): Promise<RateResult[]> {
    throw new Error('Endpoint disabled');
  }

  // Removed daily history feature
}

export const currencyService = new CurrencyService();


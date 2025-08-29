import axios, { AxiosInstance } from 'axios';

// Although named soapClient, we will support AwesomeAPI (HTTP/JSON/XML) now
// and keep the interface open for future SOAP integrations.

export interface CurrencyHttpClientOptions {
  baseURL?: string;
  apiKey?: string | undefined;
}

export class CurrencyHttpClient {
  private readonly http: AxiosInstance;
  private readonly apiKey: string | undefined;

  constructor(options: CurrencyHttpClientOptions = {}) {
    const baseURL = options.baseURL ?? 'https://economia.awesomeapi.com.br';
    this.apiKey = options.apiKey ?? process.env.AWESOME_API_KEY;
    this.http = axios.create({ baseURL, timeout: 15000 });
  }

  // GET /json/last/:pairs e.g., USD-BRL,EUR-BRL
  async getLastQuotes(pairsCsv: string): Promise<unknown> {
    const url = `/json/last/${encodeURIComponent(pairsCsv)}`;
    return this.get(url);
  }

  // GET /json/daily/:pair/:days[?start_date&end_date]
  // Removed: daily history feature

  // GET /:pair/:qty[?start_date&end_date]
  // Removed: sequential quotes feature

  private async get(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<unknown> {
    const headers: Record<string, string> = {};
    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }
    const response = await this.http.get(path, { params, headers });
    return response.data;
  }
}

export const currencyHttpClient = new CurrencyHttpClient();


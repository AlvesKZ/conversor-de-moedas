import { parseStringPromise } from 'xml2js';

export async function parseXmlToJson<T = unknown>(xml: string): Promise<T> {
  try {
    const result = await parseStringPromise(xml, {
      explicitArray: false,
      ignoreAttrs: false,
      trim: true,
      mergeAttrs: true,
    });
    return result as T;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown XML parse error';
    throw new Error(`Failed to parse XML: ${message}`);
  }
}


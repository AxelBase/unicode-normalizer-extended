// src/lib/normalizer.ts

export type NormalizationForm = 'NFC' | 'NFD' | 'NFKC' | 'NFKD';

export interface DiffEntry {
  position: number;
  originalChar: string;
  originalCode: string;
  normalizedChar: string;
  normalizedCode: string;
  isDifferent: boolean;
}

export function normalizeText(text: string, form: NormalizationForm): string {
  return text.normalize(form);
}

export function getDiffTable(original: string, normalized: string): DiffEntry[] {
  const origChars = Array.from(original);
  const normChars = Array.from(normalized);
  const max = Math.max(origChars.length, normChars.length);
  const table: DiffEntry[] = [];

  for (let i = 0; i < max; i++) {
    const o = origChars[i] ?? '';
    const n = normChars[i] ?? '';
    const different = o !== n;

    table.push({
      position: i + 1,
      originalChar: o || '(empty)',
      originalCode: o ? o.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0') : '',
      normalizedChar: n || '(empty)',
      normalizedCode: n ? n.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0') : '',
      isDifferent: different
    });
  }
  return table;
}
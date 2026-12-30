import raw from './indonesian.txt?raw';

/** Rows of one section of indonesian.txt: `topik`, `modul` or `lab`. */
export function indonesianRows(section: 'topik' | 'modul' | 'lab'): string[][] {
  const rows: string[][] = [];
  let inside = false;
  for (const line of raw.split('\n')) {
    if (line.startsWith('@')) inside = line.slice(1).trim() === section;
    else if (inside && line.trim() && !line.startsWith('#')) rows.push(line.split(' | ').map((s) => s.trim()));
  }
  return rows;
}

const toSummary = ([title, summary]: string[]) => ({ title, summary });
/** Same order as ENGINEERING_INSIGHTS. */
export const TOPICS_ID = indonesianRows('topik').map(toSummary);
/** Same order as TECHNICAL_LIBRARY_MODULES. */
export const MODULES_ID = indonesianRows('modul').map(toSummary);

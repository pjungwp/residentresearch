export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }): string {
  const d = new Date(iso.length === 10 ? iso + 'T12:00:00' : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', opts);
}

export function relativeDay(iso: string, now = new Date()): string {
  const d = new Date(iso);
  const days = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  return formatDate(iso);
}

export function plural(n: number, word: string, pluralWord = word + 's') {
  return `${n} ${n === 1 ? word : pluralWord}`;
}

export function downloadFile(name: string, content: string, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const TITLES = /^(dr|doctor|mr|mrs|ms|miss|mx|prof|professor)\.?$/i;

/** First name for file names: "Dr. Noelle Smith, MD" → "Noelle". Empty when no usable name. */
export function firstNameForFile(name: string): string {
  const words = (name || '').trim().split(/[\s,]+/).filter(Boolean);
  const first = words.find((w) => !TITLES.test(w)) ?? '';
  const clean = first.normalize('NFC').replace(/[^\p{L}\p{M}'-]/gu, '').replace(/^['-]+|['-]+$/g, '');
  return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : '';
}

/** Assignment file name: Noelle_wk1.docx (falls back to Resident_wk1.docx). */
export function assignmentFileName(name: string, week: number | string, ext = 'docx'): string {
  return `${firstNameForFile(name) || 'Resident'}_wk${week}.${ext}`;
}

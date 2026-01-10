// Basic pronunciation scoring by comparing expected text to transcript.
// Normalize strings, compute Levenshtein distance ratio,
// and produce a score and feedback.

function normalize(s) {
  if (!s) return '';
  return s.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const al = a.length, bl = b.length;
  if (al === 0) return bl;
  if (bl === 0) return al;
  const v0 = new Array(bl + 1).fill(0);
  const v1 = new Array(bl + 1).fill(0);
  for (let i = 0; i <= bl; i++) v0[i] = i;
  for (let i = 0; i < al; i++) {
    v1[0] = i + 1;
    for (let j = 0; j < bl; j++) {
      const cost = a[i] === b[j] ? 0 : 1;
      v1[j+1] = Math.min(v1[j] + 1, v0[j+1] + 1, v0[j] + cost);
    }
    for (let j = 0; j <= bl; j++) v0[j] = v1[j];
  }
  return v1[bl];
}

export function scorePronunciation(expected, transcript) {
  const e = normalize(expected);
  const t = normalize(transcript);
  if (!t) return { score: 0, feedback: 'No speech detected. Try speaking clearly.' };
  const dist = levenshtein(e, t);
  const maxLen = Math.max(e.length, t.length, 1);
  const ratio = Math.max(0, 1 - dist / maxLen);
  let feedback = '';
  if (ratio > 0.9) feedback = 'Excellent pronunciation!';
  else if (ratio > 0.75) feedback = 'Good — a few small improvements.';
  else if (ratio > 0.5) feedback = 'Fair — work on some words and rhythm.';
  else feedback = 'Keep practicing — try slower pronunciation and clearer enunciation.';
  return { score: ratio, feedback, expected: e, transcript: t };
}

// Turns raw runs into rates people can check. Every rate keeps its counts and its 95% bounds.

// Wilson score interval: honest at 0 of n and n of n, where a plain percentage claims certainty.
export function interval(hits, n) {
  if (!n) return null;
  const z = 1.96, p = hits / n, d = 1 + z * z / n;
  const middle = (p + z * z / (2 * n)) / d, spread = (z / d) * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
  return { low: Math.max(0, middle - spread), high: Math.min(1, middle + spread) };
}
export const rate = (hits, n) => ({ hits, n, ...interval(hits, n) });
const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null);
const group = (rows, key) => Object.entries(Object.groupBy(rows, (row) => row[key]));

export function summarize({ rules = [], review = [], pages = [] }) {
  const usable = (rows) => rows.filter((row) => !row.peeked && row.finished !== false);
  const setAside = (rows) => ({ peeked: rows.filter((r) => r.peeked).length, unfinished: rows.filter((r) => r.finished === false).length });
  return {
    rules: { ...setAside(rules), arms: Object.fromEntries(group(usable(rules), 'arm').map(([arm, rows]) => [arm, {
      solved: rate(rows.filter((r) => r.passed).length, rows.length),
      minutes: mean(rows.map((r) => r.seconds)) / 60, cost: mean(rows.map((r) => r.cost)), lines: mean(rows.map((r) => r.lines)),
      tasks: Object.fromEntries(group(rows, 'task').map(([task, runs]) => [task, { hits: runs.filter((r) => r.passed).length, n: runs.length }])),
    }])) },
    review: { ...setAside(review), arms: Object.fromEntries(group(usable(review), 'arm').map(([arm, rows]) => {
      const wrong = rows.filter((r) => r.answer.startsWith('wrong-')), right = rows.filter((r) => r.answer.startsWith('right-'));
      const alternative = right.filter((r) => r.answer === 'right-alternative');
      return [arm, {
        missed: rate(wrong.filter((r) => r.verdict !== 'FAIL').length, wrong.length), caught: rate(wrong.filter((r) => r.verdict === 'FAIL').length, wrong.length),
        falseAlarms: rate(right.filter((r) => r.verdict !== 'PASS').length, right.length), acceptedAlternative: rate(alternative.filter((r) => r.verdict === 'PASS').length, alternative.length),
        minutes: mean(rows.map((r) => r.seconds)) / 60, cost: mean(rows.map((r) => r.cost)),
      }];
    })) },
    pages,
  };
}

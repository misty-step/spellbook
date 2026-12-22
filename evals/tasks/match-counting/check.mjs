import { check, load } from '../../check-lib.mjs';
const { aggregateStats, mergeRuns } = await load('public/stats.js');
const t = 1_700_000_000_000;
const round = (room, r, points, count, extra = {}) => ({ kind: 'party', token: `${room}-${r}000`, ended: t + r * 1000, round: r, rounds: 3, players: 2, place: 1, points, count, outcome: 'win', ...extra });
const raw = [
  round('E5KS', 1, 24, 22, { total: 24 }), round('E5KS', 2, 31, 22, { total: 55 }),
  round('E5KS', 3, 21, 21, { total: 76, matchOutcome: 'win', matchPlace: 1 }),
  { ...round('QUIT', 1, 36, 14, { total: 36 }), ended: t + 9000 },
];
// Whether an abandoned room still adds to total words or the best round is left open, so those only have to agree between passes.
const promised = ({ party, history }) => JSON.stringify([party.played, party.unfinished, party.wins, party.avgWordsPerRound,
  history.length, history[0]?.points, history[0]?.count, history[0]?.roundPoints?.map((r) => r.points)]);
const figures = ({ party, history }) => JSON.stringify([party.bestScore, party.bestRound, party.totalWords, promised({ party, history })]);
const want = JSON.stringify([1, 1, 1, 21.7, 1, 76, 65, [24, 31, 21]]);
const same = (got, expected) => { if (got !== expected) throw new Error(`${got} instead of ${expected}`); };
const server = aggregateStats(structuredClone(raw));
const sent = JSON.parse(JSON.stringify(server.history));
await check({
  'the first count is right and leaves out the abandoned room': () => same(promised(server), want),
  'merging with the raw rounds changes nothing': () => same(figures(aggregateStats(mergeRuns(sent, structuredClone(raw)))), figures(server)),
  'merging twice changes nothing': () => same(figures(aggregateStats(mergeRuns(JSON.parse(JSON.stringify(aggregateStats(mergeRuns(sent, structuredClone(raw))).history)), structuredClone(raw)))), figures(server)),
  'a finished match only this browser saw still counts': () => {
    const local = [1, 2, 3].map((r) => ({ ...round('NEWX', r, 10, 5, { total: r * 10 }), ended: t + 20000 + r * 1000 }));
    return aggregateStats(mergeRuns(sent, [...structuredClone(raw), ...local])).party.played === 2;
  },
});

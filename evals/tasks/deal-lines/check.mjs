import { check, load } from '../../check-lib.mjs';
const { writerSeat, poemForSeat } = await load('shared/rules.ts');
const sizes = [2, 3, 4, 5, 6, 7, 8], rounds = [...Array(9).keys()];
const every = (test) => sizes.every((n) => test(n, [...Array(n).keys()]));
await check({
  'every poem gets exactly one writer each round': () => every((n, seats) => rounds.every((r) => new Set(seats.map((p) => writerSeat(p, r, n))).size === n)),
  'both exports describe the same deal': () => every((n, seats) => rounds.every((r) => seats.every((p) => poemForSeat(writerSeat(p, r, n), r, n) === p))),
  'poem n opens with seat n': () => every((n, seats) => seats.every((p) => writerSeat(p, 0, n) === p)),
  'nobody follows their own line': () => every((n, seats) => rounds.slice(1).every((r) => seats.every((p) => writerSeat(p, r, n) !== writerSeat(p, r - 1, n)))),
  'every writer follows every other player about equally': () => every((n, seats) => seats.every((me) => {
    const follows = seats.filter((s) => s !== me).map((other) => rounds.slice(1).filter((r) => seats.some((p) => writerSeat(p, r, n) === me && writerSeat(p, r - 1, n) === other)).length);
    return Math.min(...follows) >= 1 && Math.max(...follows) - Math.min(...follows) <= 1;
  })),
  'lines on a poem are shared as evenly as nine rounds allow': () => every((n, seats) => seats.every((p) => {
    const lines = seats.map((s) => rounds.filter((r) => writerSeat(p, r, n) === s).length);
    return Math.min(...lines) >= 1 && Math.max(...lines) - Math.min(...lines) <= 1;
  })),
});

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from './release.mjs';

export const results = JSON.parse(readFileSync(path.join(repoRoot, 'evals/results.json'), 'utf8'));
const percent = (x) => `${Math.round(x * 100)}%`;
export const count = ({ hits, n }) => `${hits} of ${n}`;
/** A rate never travels without its sample size and how wrong it could be. */
export const worst = (rate) => `at worst ${percent(rate.high)}`;
export const range = (rate) => `The true rate could be anywhere from ${percent(rate.low)} to ${percent(rate.high)}.`;
export const minutes = (value) => `${value.toFixed(1)} min`;
// The plain request won, so it is what the Verify skill now tells people to use.
export const plain = results.review.arms.plain;
export const strict = results.review.arms.strict;
export const shortMethod = results.review.arms['verify-minimal'];
export const longMethod = results.review.arms['verify-current'];
export const pageCheck = results.pages;

// The skills with a measured part, and what a reader should know before trusting it.
const measured = {
  design: {
    tag: 'Page checker tested',
    text: `Its page checker missed ${count(pageCheck.missed)} broken pages (${worst(pageCheck.missed)}) and wrongly flagged ${count(pageCheck.falseAlarms)} good ones (${worst(pageCheck.falseAlarms)}). The rest is advice we haven’t tested.`,
  },
  verify: {
    tag: 'Review question tested',
    text: `In our test, its review question missed ${count(plain.missed)} planted faults (at worst ${percent(plain.missed.high)}) and rejected ${count(plain.falseAlarms)} good changes (at worst ${percent(plain.falseAlarms.high)}). Its advice on running products is not tested yet.`,
  },
};
const untested = {
  'animation-review': 'Not tested yet. It judges finished work, and we don’t know how often it’s wrong. Treat a pass as an opinion.',
};
export const statusFor = ({ name }) => ({
  measured: Object.hasOwn(measured, name),
  tag: measured[name]?.tag ?? 'Not tested yet',
  text: measured[name]?.text ?? untested[name] ?? 'Not tested yet. It’s advice, and you can judge it for yourself.',
});

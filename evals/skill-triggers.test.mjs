import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildCatalog, parseFrontmatter } from '../scripts/compose.mjs';

// Adapted from the Wave 6 lexical benchmark. Keep scoring fixed when editing
// descriptions. Only the name and positive scope earn hits.
const stop = new Set(`a an the and or but for of to in on at by with from as is are was were be been being it its that
this these those into out up down over under so if then than when where what which who how can could
should would will do does did has have had not no nor only just also very more most some any all
each one two three four five our my your their we i me you they them us use using used make get give
keep through before after while about against whether new real work working way still here there now
tell run write read file line add update fix change create look see find help want need let try put
set turn move take bring pull push send open close start stop list name text data part thing time
day year long short fast good best better right wrong next last first old current same other
different without between across every check show pick follow back own full single existing already
really actually clearly`.split(/\s+/));

function stem(word) {
  if (word.length <= 3) return word;
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 8 && word.endsWith('ational')) return word.slice(0, -5) + 'e';
  if (word.length > 8 && word.endsWith('ization')) return word.slice(0, -7) + 'iz';
  if (word.length > 6 && word.endsWith('tion')) return word.slice(0, -3);
  if (word.length > 6 && /(ment|ness)$/.test(word)) return word.slice(0, -4);
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3);
  if (word.length > 5 && /(er|ly)$/.test(word)) return word.slice(0, -2);
  if (word.length > 4 && /(ed|es)$/.test(word)) return word.slice(0, -2);
  return /[^sui]s$/.test(word) ? word.slice(0, -1) : word;
}

function tokens(text) {
  const result = [];
  for (const raw of text.toLowerCase().replace(/['’`]/g, '').split(/[^a-z0-9/.-]+/)) {
    const word = raw.replace(/^[/.-]+|[/.-]+$/g, '');
    const compound = /[-/]/.test(word);
    if (compound) result.push(word.replace(/[/.]/g, '-'));
    for (const part of compound ? word.split(/[-/.]+/) : [word]) {
      if (part.length >= 2 && !stop.has(part) && !stop.has(stem(part))) result.push(stem(part));
    }
  }
  return result;
}

function terms(text) {
  const words = tokens(text);
  const pairs = words.slice(1).map((w, i) => words[i] + '_' + w);
  return { words: new Set(words), pairs: new Set(pairs) };
}

const root = new URL('../', import.meta.url);
const { skills } = buildCatalog(fileURLToPath(root));
const docs = skills.map(({ name, path, description }) => {
  const { data } = parseFrontmatter(readFileSync(new URL(path, root), 'utf8'));
  const [scope, fence, extra] = description.split('Not for:');
  assert.ok(scope.trim() && fence?.trim() && extra === undefined, name + ' needs one Not for: clause');
  const title = new Set(tokens(name));
  const { words, pairs } = terms(scope);
  const exclusions = fence.split(/[,;]|\bor\b/).map(terms).filter(t => t.words.size);
  return {
    name, title, words: new Set([...title, ...words]), pairs, exclusions,
    manual: data['disable-model-invocation'] === 'true',
    invocation: new RegExp('(?:^|[^\\w/])/' + name + '(?![\\w-])', 'i'),
    mention: new RegExp('\\b' + name.replaceAll('-', '[-\\s]') + '\\b', 'i'),
  };
});

// Rarer words and adjacent pairs weigh more. Normalize for description length
// so expanding the vocabulary isn't a free way to win more queries.
const average = docs.reduce((sum, d) => sum + d.words.size, 0) / docs.length;
function weight(term, field) {
  const count = docs.filter(doc => doc[field].has(term)).length;
  return Math.log((docs.length + 1) / (count + 0.5)) + (field === 'words' ? 0.5 : 0.8);
}

function penalty(clause, prompt) {
  const hits = [...clause.words].filter(w => prompt.words.has(w));
  const pairs = [...clause.pairs].filter(b => prompt.pairs.has(b)).length;
  const distinctive = clause.words.size <= 2 && hits.length && weight(hits[0], 'words') >= 2.1;
  return pairs || hits.length >= 2 || distinctive ? Math.min(0.55, 0.16 * hits.length + 0.2 * pairs) : 0;
}

function rank(query) {
  const prompt = terms(query);
  return docs.map(doc => {
    const explicit = doc.invocation.test(query);
    const words = [...prompt.words].filter(w => doc.words.has(w));
    // A lone incidental word such as "screenshot" cannot establish intent.
    if (!explicit && (doc.manual || words.length < 2)) return { name: doc.name, score: 0 };
    const pairs = [...prompt.pairs].filter(b => doc.pairs.has(b));
    let raw = 0;
    for (const w of words) raw += weight(w, 'words') * (doc.title.has(w) ? 1.35 : 1);
    for (const b of pairs) raw += weight(b, 'pairs') * 0.95;
    const length = 0.65 + 0.35 * doc.words.size / average;
    let score = raw / (length * Math.max(4, prompt.words.size) ** 0.55 * 4.2);
    if (explicit) score += 1.25;
    else if (doc.name.length >= 6 && doc.mention.test(query)) score += 0.35;
    for (const clause of doc.exclusions) score -= penalty(clause, prompt);
    return { name: doc.name, score: Math.max(0, score) };
  }).sort((a, b) => b.score - a.score);
}

const cases = JSON.parse(readFileSync(new URL('skill-triggers.json', import.meta.url), 'utf8'));

test('every skill has positive coverage and a distinct exclusion', () => {
  assert.deepEqual(new Set(cases.map(([expected]) => expected)), new Set([null, ...docs.map(d => d.name)]));
  const covered = new Set();
  for (const [expected, query, excluded] of cases) {
    if (!excluded) continue;
    assert.notEqual(expected, excluded, query);
    const doc = docs.find(d => d.name === excluded);
    assert.ok(doc?.exclusions.some(c => penalty(c, terms(query)) > 0), excluded + ' should exclude ' + query);
    covered.add(excluded);
  }
  assert.deepEqual(covered, new Set(docs.map(d => d.name)));
  assert.deepEqual(docs.filter(d => d.manual).map(d => d.name), ['i-have-adhd']);
});

test(`${cases.length} routing decisions including abstentions and close competitors`, () => {
  const failures = [];
  for (const [expected, query] of cases) {
    const [first, second] = rank(query);
    const actual = first.score >= 0.28 ? first.name : null;
    const overlap = actual && second.score >= 0.28 * 0.85 && first.score - second.score < 0.08;
    if (actual !== expected || overlap) {
      const scores = [first, second].map(d => d.name + ' ' + d.score.toFixed(3));
      failures.push(`${query}\n  expected ${expected}, got ${actual}${overlap ? ' (overlap)' : ''} [${scores.join(', ')}]`);
    }
  }
  assert.equal(failures.length, 0, failures.join('\n'));
});

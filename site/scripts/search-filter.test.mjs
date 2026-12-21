import assert from 'node:assert/strict';
import test from 'node:test';
import { matchesSearchQuery } from '../src/lib/search-filter.mjs';

test('rejects spurious short-prefix matches like nosuchskillxyz matching "No"', () => {
  const adhd = {
    meta: { title: 'I Have ADHD' },
    url: '/library/skills/i-have-adhd/',
    content: 'Use only on request. No walls of text. Make the next action obvious.',
  };
  assert.equal(matchesSearchQuery(adhd, 'nosuchskillxyz'), false);
  assert.equal(matchesSearchQuery(adhd, 'adhd'), true);
});

test('matches real skill names, canonical repo paths, and standard inflections without unrelated prefix noise', () => {
  const scry = {
    meta: { title: 'scry' },
    url: '/library/projects/scry/',
    content: 'Project Available in repo misty-step/scry@skills/scry/SKILL.md Use Scry to teach a concept and write atomic recall cards.',
  };
  const videoCraft = {
    meta: { title: 'Video craft' },
    url: '/library/skills/video-craft/',
    content: 'Perform the entire script in one continuous take.',
  };
  assert.equal(matchesSearchQuery(scry, 'scry'), true);
  assert.equal(matchesSearchQuery(videoCraft, 'scry'), false);
  assert.equal(matchesSearchQuery(scry, 'misty-step/scry'), true);
  assert.equal(matchesSearchQuery(scry, 'cards'), true);
  assert.equal(matchesSearchQuery(scry, 'card'), true);
  assert.equal(matchesSearchQuery(scry, ''), true);
});

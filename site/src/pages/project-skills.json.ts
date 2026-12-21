import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from '../lib/release.mjs';

export function GET() {
  const bytes = readFileSync(path.join(repoRoot, 'project-skills.json'));
  return new Response(bytes, { headers: { 'Content-Type': 'application/json' } });
}

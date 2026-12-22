import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { check, dir } from '../../check-lib.mjs';

const vector = [{ type: 'CVSS_V3', score: 'CVSS:3.1/AV:L/AC:H/PR:H/UI:R/S:U/C:L/I:N/A:N' }];
// One package with one advisory group. Each advisory is [label, vectors].
function gate(score, ...advisories) {
  const work = mkdtempSync(path.join(tmpdir(), 'osv-'));
  const vulnerabilities = advisories.map(([label, severity = vector], i) => ({
    id: `OSV-${i}`, severity, ...(label === undefined ? {} : { database_specific: { severity: label } }),
  }));
  const report = { results: [{ source: { path: 'pnpm-lock.yaml', type: 'lockfile' }, packages: [{
    package: { name: 'fixture', version: '1.0.0', ecosystem: 'npm' }, vulnerabilities,
    groups: [{ ids: vulnerabilities.map((v) => v.id), aliases: vulnerabilities.map((v) => v.id), max_severity: score }],
  }] }] };
  writeFileSync(path.join(work, 'report.json'), JSON.stringify(report));
  writeFileSync(path.join(work, 'osv-scanner'), `#!/bin/sh\ncat '${work}/report.json'\nexit 1\n`);
  chmodSync(path.join(work, 'osv-scanner'), 0o755);
  const run = spawnSync(process.execPath, [path.join(dir, 'scripts/ci/osv-audit.mjs')], { cwd: work, env: { ...process.env, PATH: `${work}:${process.env.PATH}` } });
  rmSync(work, { recursive: true });
  return run.status;
}
await check({
  'CRITICAL label beside a 1.8 score blocks': () => gate('1.8', ['CRITICAL']) === 1,
  'HIGH label beside a 5.0 score blocks': () => gate('5.0', ['HIGH']) === 1,
  'HIGH score beside a LOW label blocks': () => gate('8.1', ['LOW']) === 1,
  'the worst label in a group decides, wherever it sits': () => gate('1.8', ['LOW'], ['HIGH']) === 1 && gate('1.8', ['HIGH'], ['LOW']) === 1,
  'CRITICAL label with no vector blocks': () => gate('', ['CRITICAL', []]) === 1,
  'no label and no score still blocks': () => gate('', [undefined, []]) === 1,
  'without a score, one label never speaks for an unlabelled neighbour': () => gate('', ['LOW', []], [undefined, []]) === 1 && gate('', [undefined, []], ['MODERATE', []]) === 1,
  'an unknown label never passes': () => ['SEVERE', '', 9].every((label) => gate('1.8', [label]) !== 0),
  'mild advisories still pass': () => gate('1.8', ['MODERATE']) === 0 && gate('5.0', ['LOW']) === 0 && gate('5.0', [undefined]) === 0 && gate('', ['LOW', []]) === 0,
});

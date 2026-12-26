import { execFileSync } from 'node:child_process';
import { createRequire, globalPaths } from 'node:module';

const require = createRequire(import.meta.url);

export function playwrightEntries() {
  const paths = [import.meta.dirname, process.cwd(), ...globalPaths];
  try {
    paths.push(execFileSync('npm', ['root', '-g'], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim());
  } catch {
    // npm is optional when Node can already resolve Playwright.
  }
  const entries = [];
  for (const name of ['playwright', 'playwright-core']) {
    try {
      entries.push(require.resolve(name, { paths }));
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
  }
  return entries;
}

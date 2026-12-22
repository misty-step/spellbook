// Hidden behaviour checks import the candidate's real code and list every broken promise.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const dir = path.resolve(process.argv[2] ?? '.');
export const load = (file) => import(pathToFileURL(path.join(dir, file)).href);
export async function check(promises) {
  let failed = 0;
  for (const [name, holds] of Object.entries(promises)) {
    let why = '';
    try { if (await holds() !== false) continue; } catch (error) { why = `: ${String(error.message).split('\n')[0]}`; }
    failed += 1;
    console.log(`BROKEN ${name}${why}`);
  }
  console.log(failed ? `FAIL ${failed}` : 'PASS');
  process.exit(failed ? 1 : 0);
}

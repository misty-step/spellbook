// Emit one JSON line per task. No model calls, saved HTML or frozen skill excerpts.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const tasks = JSON.parse(readFileSync(new URL('./tasks.json', import.meta.url), 'utf8'))
const compose = fileURLToPath(new URL('../../scripts/compose.mjs', import.meta.url))
const root = process.argv[2] ?? fileURLToPath(new URL('../../', import.meta.url))
const instructions = 'Use only fictional sample data. Simulate everything locally. Work at 1440px and 390px with zero horizontal overflow. Make no network requests. This is a single-turn HTML generation benchmark. Do not use tools or delegate. Return only the complete standalone HTML document from <!doctype html> through </html>, without fences or explanation.'

for (const [task, brief] of Object.entries(tasks)) {
  const skills = task === 'brief' ? 'design,present' : 'design'
  const guidance = execFileSync(process.execPath, [
    compose, 'compose', '--skills', skills, '--root', root,
  ], { encoding: 'utf8' }).trim()
  const prompt = [guidance, brief, instructions].join('\n\n---\n\n')
  const sha256 = createHash('sha256').update(prompt).digest('hex')
  console.log(JSON.stringify({ task, skills, sha256, prompt }))
}

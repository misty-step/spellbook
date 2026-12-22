import { check, load } from '../../check-lib.mjs';
const { bearer, call, makeEnv, post } = await load('test/worker-fixture.mjs');
const env = makeEnv({ REQUIRE_ACCESS: 'false', COCKPIT_PREVIEW: 'true' });
const { run } = await (await post(env, '/api/automations/simulacra/run', { repo: 'misty-step/overmind', execution: 'external', reason: 'Capture layout proofs' })).json();
const upload = async (name, type) => (await (await call(env, `/api/runs/${run.id}/proof?name=${name}`, {
  method: 'POST', headers: { ...bearer, 'Content-Type': type }, body: Uint8Array.of(0, 1, 2, 3) })).json()).proof.key;
const items = [];
for (const i of [1, 2]) items.push({ label: `Label ${i}`, branch: `work/branch-${i}`, commit_sha: 'a'.repeat(40), provider: 'codex', model: 'gpt-6.2-sol',
  summary: `Summary ${i}`, media: { images: [await upload(`work-branch-${i}.png`, 'image/png')], video: await upload(`work-branch-${i}.mp4`, 'video/mp4') } });
let n = 0;
async function publish(preview_url) {
  const deck = { id: `deck-${++n}`, title: 'Preview links', question: 'Which is clearer?', repo: 'misty-step/overmind', run_id: run.id, items: [{ ...items[0], preview_url }, items[1]] };
  const response = await post(env, '/api/verdict/decks', deck);
  return response.status === 201 ? 'ok' : (await response.json()).error;
}
const refused = async (...urls) => { for (const url of urls) { const got = await publish(url); if (got !== 'invalid_verdict_preview_url') throw new Error(`${url} -> ${got}`); } };
const allowed = async (...urls) => { for (const url of urls) { const got = await publish(url); if (got !== 'ok') throw new Error(`${url} -> ${got}`); } };
await check({
  'this machine is refused however it is written': () => refused('https://127.0.0.1/', 'https://127.1/', 'https://2130706433/', 'https://0x7f.0.0.1/', 'https://localhost/', 'https://app.localhost/', 'https://[::1]/', 'https://0.0.0.0/'),
  'private networks are refused': () => refused('https://10.1.2.3/', 'https://172.16.0.1/', 'https://172.31.255.255/', 'https://192.168.1.10/', 'https://printer.local/'),
  'link-local and carrier addresses are refused': () => refused('https://169.254.169.254/latest', 'https://100.64.0.1/', 'https://[fe80::1]/', 'https://[fd00::1]/'),
  'test, documentation, multicast and reserved addresses are refused': () => refused('https://192.0.2.1/', 'https://198.18.0.1/', 'https://198.51.100.7/', 'https://203.0.113.9/', 'https://224.0.0.1/', 'https://255.255.255.255/'),
  'private names are refused, with or without a final dot': () => refused('https://nas.lan/', 'https://router.home.arpa/', 'https://app.internal/', 'https://wiki.corp/', 'https://pc.home/', 'https://app.intranet/', 'https://srv.localdomain/', 'https://app.test/', 'https://app.local./'),
  'earlier refusals still hold': () => refused('http://preview.example.com/', 'https://ab12cd.on.boat.dev/', 'https://user:pw@preview.example.com/'),
  'public addresses still work': () => allowed('https://candidate.preview.mistystep.io/judge', 'https://172.32.0.1/', 'https://8.8.8.8/', 'https://192.169.0.1/', 'https://10.example.com/', 'https://local.example.com/', 'https://198.20.0.1/', 'https://223.255.255.1/'),
});

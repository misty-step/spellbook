import { check, load } from '../../check-lib.mjs';
const { verifyAccessJwt } = await load('packages/verdict/src/access.mjs');
const team = 'fixture.cloudflareaccess.com', A = 'aud-tag-primary', B = 'aud-tag-secondary';
const rsa = { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' };
const { publicKey, privateKey } = await crypto.subtle.generateKey(rsa, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', publicKey)), kid: 'k1' };
const fetchImpl = async () => new Response(JSON.stringify({ keys: [jwk] }));
const b64 = (value) => Buffer.from(value).toString('base64url');
const now = Math.floor(Date.now() / 1000);
async function accepted(aud, setting, extra = {}) {
  const claims = { aud, iss: `https://${team}`, exp: now + 600, iat: now, email: 'judge@example.test', ...extra };
  const body = `${b64(JSON.stringify({ alg: 'RS256', kid: 'k1', typ: 'JWT' }))}.${b64(JSON.stringify(claims))}`;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(body));
  return Boolean(await verifyAccessJwt(`${body}.${b64(signature)}`, { team, aud: setting, fetchImpl }));
}
const both = `${A},${B}`;
await check({
  'either configured app signs in': async () => await accepted([A], both) && await accepted([B], both) && await accepted(B, both),
  'one configured app still works': () => accepted([A], A),
  'another app is refused': async () => !await accepted(['someone-else'], both) && !await accepted([B], A),
  'part of a tag is refused': async () => !await accepted(['aud-tag'], both) && !await accepted([A], A.slice(0, -1)),
  'the unsplit setting is not itself a tag': async () => !await accepted([both], both),
  'an empty audience is refused even with a stray comma': async () => !await accepted([''], `${A},,${B},`) && !await accepted('', `${A},`),
  'expired and foreign tokens are refused': async () => !await accepted([A], both, { exp: now - 5 }) && !await accepted([A], both, { iss: 'https://evil.example' }),
});

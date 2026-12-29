import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { handleContact, buildNotification } from '../worker/contact.js';
import { validateContact } from '../lib/contactRules.js';

class EmailMessage { constructor(from, to, raw) { this.from = from; this.to = to; this.raw = raw; } }
const sent = [];
const baseEnv = (over = {}) => ({ TURNSTILE_SECRET_KEY: 'secret', CONTACT_NOTIFY_TO: 'inbox@example.test', CONTACT_FROM: 'contact@mrkinoow.shop', EMAIL: { send: async m => { sent.push(m); } }, ...over });
const good = { name: 'Ayesha Khan', email: 'Ayesha@Example.com', phone: '+92 300 1234567', subject: 'Question about Royal box', message: 'Hello, do you deliver to Lahore? Thanks!', turnstileToken: 'tok' };
const verifyOk = async () => new Response(JSON.stringify({ success: true }));
const verifyBad = async () => new Response(JSON.stringify({ success: false }));
const req = (body, { method = 'POST', origin = 'https://mrkinoow.shop', type = 'application/json', raw } = {}) => new Request('https://mrkinoow.shop/api/contact', { method, headers: { 'content-type': type, ...(origin ? { origin } : {}), 'cf-connecting-ip': '203.0.113.9' }, body: method === 'GET' ? undefined : (raw ?? JSON.stringify(body)) });
const run = (request, env = baseEnv(), fetchImpl = verifyOk) => handleContact(request, env, { EmailMessage, fetchImpl, now: () => new Date('2027-01-05T10:00:00Z') });

let res = await run(req(good)); assert.equal(res.status, 200); assert.equal((await res.json()).ok, true);
assert.equal(sent.length, 1); const mail = sent[0];
assert.equal(mail.from, 'contact@mrkinoow.shop'); assert.equal(mail.to, 'inbox@example.test');
const rawMail = mail.raw;
assert(/^Reply-To: =\?UTF-8\?B\?[^?]+\?= <ayesha@example\.com>$/m.test(rawMail), 'Reply-To is the customer');
assert(/^From: .* <contact@mrkinoow\.shop>$/m.test(rawMail), 'From stays the site sender');
assert(!/^From:.*ayesha/im.test(rawMail), 'customer address never used as From');
const body = Buffer.from(rawMail.split('\r\n\r\n')[1].replace(/\r\n/g, ''), 'base64').toString('utf8');
for (const part of ['Ayesha Khan', 'ayesha@example.com', '+92 300 1234567', 'Question about Royal box', 'do you deliver to Lahore', '2027-01-05T10:00:00.000Z']) assert(body.includes(part), `body has ${part}`);

res = await run(req(good, { method: 'GET' })); assert.equal(res.status, 405);
res = await run(req(good, { origin: 'https://evil.example' })); assert.equal(res.status, 403);
res = await run(req(good, { origin: null })); assert.equal(res.status, 403);
res = await run(req(good, { type: 'text/plain' })); assert.equal(res.status, 415);
res = await run(req(null, { raw: '{bad' })); assert.equal(res.status, 400);
res = await run(req({ ...good, message: 'x'.repeat(9000) })); assert.equal(res.status, 413);
res = await run(req({ ...good, email: 'nope' })); assert.equal(res.status, 400);
res = await run(req({ ...good, turnstileToken: '' })); assert.equal(res.status, 400);
res = await run(req(good), baseEnv(), verifyBad); assert.equal(res.status, 400);
res = await run(req(good), baseEnv({ TURNSTILE_SECRET_KEY: '' })); assert.equal(res.status, 503);
res = await run(req(good), baseEnv({ CONTACT_LIMITER: { limit: async () => ({ success: false }) } })); assert.equal(res.status, 429);
const before = sent.length;
res = await run(req({ ...good, website: 'http://spam' })); assert.equal(res.status, 200); assert.equal(sent.length, before, 'honeypot sends nothing');
res = await run(req(good), baseEnv({ EMAIL: { send: async () => { throw new Error('boom'); } } })); assert.equal(res.status, 502, 'send failure is never reported as success');
res = await run(req({ ...good, name: 'Evil\r\nBcc: spam@example.com', subject: 'Hi\r\nBcc: x@y.z' }));
assert.equal(res.status, 200); assert(!/^Bcc:/im.test(sent.at(-1).raw), 'header injection blocked');

const v = validateContact({ name: 'A', email: 'x', subject: '', message: 'short' });
assert.deepEqual(Object.keys(v.errors).sort(), ['email', 'message', 'name', 'subject']);
assert(!validateContact({ ...good }).errors.phone && validateContact({ ...good, phone: 'abc' }).errors.phone);

// No private inbox or secrets in anything that ships to the browser or git.
const scan = dir => readdirSync(dir).flatMap(name => { const p = `${dir}/${name}`; return statSync(p).isDirectory() ? scan(p) : [p]; });
if (statSync('out', { throwIfNoEntry: false })) for (const file of scan('out').filter(f => /\.(html|js|txt|json)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  assert(!/mrkinoow@gmail\.com/i.test(text), `private inbox leaked in ${file}`);
  assert(!/TURNSTILE_SECRET/.test(text), `secret name in ${file}`);
}
for (const file of ['wrangler.jsonc', 'lib/siteConfig.js', '.env.production', 'worker/contact.js']) assert(!/mrkinoow@gmail\.com/i.test(readFileSync(file, 'utf8')), `private inbox in ${file}`);
const wrangler = readFileSync('wrangler.jsonc', 'utf8');
assert(wrangler.includes('"run_worker_first": ["/api/*"]') && wrangler.includes('"send_email"'));
console.log('Contact form checks passed: validation, origin/size/content-type limits, Turnstile, rate limit, honeypot, header-injection, Reply-To/From, real send failure, no private inbox in build.');

// Pure request handling for POST /api/contact. Dependencies are injected so it can be tested in Node.
import { CONTACT_LIMITS, validateContact } from '../lib/contactRules.js';

const DEFAULT_ORIGINS = ['https://mrkinoow.shop', 'https://www.mrkinoow.shop'];
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const json = (status, body, extra = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extra },
});

const b64 = text => {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
};
const wrap76 = text => text.replace(/(.{76})/g, '$1\r\n');
const encodedWord = text => `=?UTF-8?B?${b64(text)}?=`;

export function buildNotification({ data, ip, country, now = new Date(), from, to, domain = 'mrkinoow.shop' }) {
  const stamp = `${now.toISOString()} (${now.toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' })} Pakistan time)`;
  const body = [
    'New message from the Mr. Kinoow website contact form.',
    '',
    `Name:      ${data.name}`,
    `Email:     ${data.email}`,
    `Phone:     ${data.phone || 'Not provided'}`,
    `Subject:   ${data.subject}`,
    `Submitted: ${stamp}`,
    '',
    'Message:',
    data.message,
    '',
    '--',
    'Reply to this email to answer the customer directly (Reply-To is set to their address).',
  ].join('\r\n');
  const raw = [
    `From: ${encodedWord('Mr. Kinoow Website')} <${from}>`,
    `To: <${to}>`,
    `Reply-To: ${encodedWord(data.name)} <${data.email}>`,
    `Subject: ${encodedWord(`[Website contact] ${data.subject}`)}`,
    `Date: ${now.toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${domain}>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap76(b64(body)),
    '',
  ].join('\r\n');
  return raw;
}

async function verifyTurnstile(token, env, ip, fetchImpl) {
  const form = new FormData();
  form.set('secret', env.TURNSTILE_SECRET_KEY);
  form.set('response', token);
  if (ip) form.set('remoteip', ip);
  try {
    const response = await fetchImpl(SITEVERIFY, { method: 'POST', body: form });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true;
  } catch { return false; }
}

export async function handleContact(request, env, { EmailMessage, fetchImpl = fetch, now = () => new Date() } = {}) {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'Method not allowed.' }, { allow: 'POST' });

  const allowed = String(env.ALLOWED_ORIGINS || '').split(',').map(item => item.trim()).filter(Boolean);
  const origins = allowed.length ? allowed : DEFAULT_ORIGINS;
  if (!origins.includes(request.headers.get('origin') || '')) return json(403, { ok: false, error: 'Request not allowed.' });
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return json(415, { ok: false, error: 'Unsupported content type.' });
  if (Number(request.headers.get('content-length') || 0) > CONTACT_LIMITS.body) return json(413, { ok: false, error: 'Request too large.' });

  const ip = request.headers.get('cf-connecting-ip') || '';
  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip || 'unknown' });
    if (!success) return json(429, { ok: false, error: 'Too many messages. Please wait a minute and try again.' }, { 'retry-after': '60' });
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).length > CONTACT_LIMITS.body) return json(413, { ok: false, error: 'Request too large.' });
  let input;
  try { input = JSON.parse(text); } catch { return json(400, { ok: false, error: 'Invalid request.' }); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return json(400, { ok: false, error: 'Invalid request.' });

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (typeof input.website === 'string' && input.website.trim()) return json(200, { ok: true });

  const { data, errors } = validateContact(input);
  if (Object.keys(errors).length) return json(400, { ok: false, error: 'Please check the highlighted fields.', errors });

  if (!env.TURNSTILE_SECRET_KEY || !env.CONTACT_NOTIFY_TO || !env.EMAIL || !EmailMessage) {
    console.error('contact: service not configured');
    return json(503, { ok: false, error: 'The contact form is temporarily unavailable. Please email us or message us on WhatsApp.' });
  }
  const token = typeof input.turnstileToken === 'string' ? input.turnstileToken.slice(0, 2048) : '';
  if (!token) return json(400, { ok: false, error: 'Please complete the security check and try again.' });
  if (!(await verifyTurnstile(token, env, ip, fetchImpl))) return json(400, { ok: false, error: 'Security check failed or expired. Please try again.' });

  const from = env.CONTACT_FROM || 'contact@mrkinoow.shop';
  const to = env.CONTACT_NOTIFY_TO;
  try {
    const raw = buildNotification({ data, ip, now: now(), from, to, domain: from.split('@')[1] });
    await env.EMAIL.send(new EmailMessage(from, to, raw));
  } catch (error) {
    console.error('contact: email send failed', error?.name || 'Error');
    return json(502, { ok: false, error: 'We could not send your message. Please email us or message us on WhatsApp.' });
  }
  return json(200, { ok: true });
}

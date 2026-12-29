import { EmailMessage } from 'cloudflare:email';
import { handleContact } from './contact.js';

// Static site is served by the ASSETS binding; only /api/contact reaches this code (see wrangler.jsonc run_worker_first).
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') return handleContact(request, env, { EmailMessage });
    if (pathname.startsWith('/api/')) return new Response(JSON.stringify({ ok: false, error: 'Not found.' }), { status: 404, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    return env.ASSETS.fetch(request);
  },
};

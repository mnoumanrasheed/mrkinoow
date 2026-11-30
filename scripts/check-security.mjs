import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  MAX_ORDER_QUANTITY,
  generateWhatsAppOrderMessage,
  getWhatsAppOrderUrl,
  normalizeCustomerDetails,
  normalizeOrderEntries,
  siteConfig,
} from '../lib/siteConfig.js';

const [royal] = siteConfig.products;
const normalizedEntries = normalizeOrderEntries([
  { id: royal.id, qty: 500, price: 1, title: 'Forged product' },
  { id: '__proto__', qty: 10 },
  { id: 'unknown', qty: -2 },
]);
assert.equal(normalizedEntries.length, 1);
assert.equal(normalizedEntries[0].qty, MAX_ORDER_QUANTITY);
assert.equal(normalizedEntries[0].price, royal.price);
assert.equal(normalizedEntries[0].title, royal.title);

const customer = normalizeCustomerDetails({
  fullName: '*Test*\u202E Customer',
  phone: '+92 (300) 123-4567<script>',
  city: 'Lahore\u0000',
  address: '12 Orchard Road\n'.repeat(40),
  notes: '_Do not_ run `code`',
});
assert.equal(customer.fullName, 'Test Customer');
assert.equal(customer.phone, '923001234567');
assert(customer.address.length <= 240);
assert(!/[*_`\u0000\u202E]/.test(Object.values(customer).join('')));

const message = generateWhatsAppOrderMessage([{ id: royal.id, qty: 1, price: 1, title: 'Forged product' }], 1, { customer });
assert(message.includes(royal.title));
assert(message.includes(`Rs. ${royal.price.toLocaleString('en-PK')}`));
assert(!message.includes('Forged product'));
assert(message.includes('Pending Advance Verification'));
const orderUrl = new URL(getWhatsAppOrderUrl(message));
assert.equal(orderUrl.protocol, 'https:');
assert.equal(orderUrl.hostname, 'wa.me');
assert.equal(orderUrl.pathname, `/${siteConfig.whatsapp}`);

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const headers = new Map(vercel.headers[0].headers.map(({ key, value }) => [key, value]));
for (const name of ['Content-Security-Policy','Strict-Transport-Security','X-Content-Type-Options','X-Frame-Options','Referrer-Policy','Permissions-Policy']) assert(headers.has(name), `Missing ${name}`);
const csp = headers.get('Content-Security-Policy');
assert(!csp.includes("'unsafe-eval'"));
assert(!/(^|[ ;])\*(?:[ ;]|$)/.test(csp));
assert(csp.includes("frame-ancestors 'none'"));

const analytics = readFileSync('components/Analytics.jsx', 'utf8');
assert(analytics.includes('/^G-[A-Z0-9]{4,20}$/'));
assert(!analytics.includes('item_name:'));
assert(analytics.includes('allow_ad_personalization_signals: false'));

console.log('Security regression checks passed: trusted catalog totals, bounded customer data, WhatsApp URL, analytics privacy and required headers.');

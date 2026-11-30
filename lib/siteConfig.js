/**
 * BRAND & STOREFRONT CONFIGURATION
 * Verified luxury orchard launch details for Mr. Kinoow.
 * Static website architecture: orders are directed via verified WhatsApp conversation.
 */
export const ORDER_ADVANCE_PAYMENT = 499;
export const MAX_ORDER_QUANTITY = 99;
export const CUSTOMER_FIELD_LIMITS = Object.freeze({
  fullName: 80,
  phone: 20,
  city: 80,
  address: 240,
  notes: 240,
});

export const siteConfig = {
  brand: 'Mr. Kinoow',
  slogan: 'From Our Farm to Your Doorstep.',
  email: 'mrkinoow@gmail.com',
  whatsapp: '923130468211', // Verified WhatsApp number (03130468211) in international format
  whatsappDisplay: '0313 0468211',
  whatsappDirectUrl: 'https://wa.me/923130468211',
  instagram: 'https://www.instagram.com/mr.kinoow/',
  facebook: 'https://www.facebook.com/profile.php?id=61596274775405',
  tiktok: 'https://www.tiktok.com/@mr..kinoow?lang=en',
  linkedin: 'https://www.linkedin.com/company/mr-kinoow',
  location: 'Sargodha, Pakistan',

  courier: {
    partner: '',
    heading: 'Complimentary Nationwide Delivery',
    description: 'Free delivery across Pakistan.',
    freeDelivery: true,
  },

  checkout: {
    advancePayment: ORDER_ADVANCE_PAYMENT,
    confirmationPolicy: 'A fixed Rs. 499 advance per order is compulsory. Your order will be confirmed and dispatched only after the advance has been received and verified.',
  },

  farming: {
    heading: 'From Our Own Farm',
    description: 'Grown and selected at our own farm, without artificial polishing or added preservatives.',
    promise: 'From our own farm. Thoughtfully selected and packed.',
  },

  transparency: {
    heading: 'See Your Order Prepared',
    description: 'A harvesting and packing video is shared with every order via WhatsApp.',
  },

  cta: {
    heading: 'Bring Home the Harvest',
    supporting: 'Thoughtfully selected on our own farm, carefully packed, and delivered to your doorstep.',
    buttonText: 'Explore Our Selections',
  },

  products: [
    {
      id: 'premium-kinnow-10kg',
      collectionNumber: '01',
      title: 'The Royal Kinnow Collection',
      categoryEyebrow: 'LARGER FRUIT SELECTION',
      weight: '10 KG',
      netWeightNotice: '10 KG NET FRUIT WEIGHT',
      packagingNote: 'Packaging weight excluded.',
      weightLabel: '10kg Royal Kinnow Collection Box',
      compareAtPrice: 3999,
      price: 2499,
      image: '/images/products/box-10kg.svg',
      imageAlt: 'The Royal Kinnow Collection 10 kg box',
      description: 'For those who prefer a larger kinnow. Our Royal Collection brings together carefully selected, generously sized fruit from our own farm, packed with care and delivered to your doorstep.',
      highlights: ['10 KG Net Fruit', 'Larger Kinnows', 'Free Delivery'],
      sizeDescription: 'Larger kinnows compared with the Golden Collection.',
    },
    {
      id: 'orchard-select-10kg',
      collectionNumber: '02',
      title: 'The Golden Kinnow Collection',
      categoryEyebrow: 'CLASSIC FRUIT SELECTION',
      weight: '10 KG',
      netWeightNotice: '10 KG NET FRUIT WEIGHT',
      packagingNote: 'Packaging weight excluded.',
      weightLabel: '10kg Golden Kinnow Collection Box',
      compareAtPrice: 2999,
      price: 2399,
      image: '/images/products/golden-kinnow-10kg.svg',
      imageAlt: 'The Golden Kinnow Collection 10 kg box',
      description: 'A classic choice for everyday enjoyment. Our Golden Collection features comparatively smaller kinnows from the same farm, selected and packed with the same attention to care and freshness.',
      highlights: ['10 KG Net Fruit', 'Classic Size Kinnows', 'Free Delivery'],
      sizeDescription: 'Comparatively smaller kinnows from the same farm.',
    }
  ],

  founders: [
    {
      name: 'Dr. Ebbad Nazir',
      role: 'Founder & CEO',
      image: '/images/people/founder.webp',
      bio: 'An MBBS student with a strong interest in healthcare and surgery, Ebbad brings discipline, empathy and careful decision-making to Mr. Kinoow. He focuses on building an honest, people-first experience from the farm to every customer.',
      initials: 'EN',
      portfolio: 'https://dr-ebbadnazir.vercel.app/',
      portfolioLabel: 'Portfolio',
    },
    {
      name: 'M. Nouman',
      role: 'Co-Founder & Managing Director',
      image: '/images/people/co-founder.webp',
      bio: 'A Software Engineering student, web developer and machine-learning enthusiast, Nouman turns ideas into clear and dependable digital experiences. At Mr. Kinoow, he connects technology, orchard operations and the customer journey.',
      initials: 'MN',
      portfolio: 'https://mnoumanrasheed.netlify.app/',
      portfolioLabel: 'Portfolio',
    },
  ],
};

// Keeps bags saved by the earlier collection naming compatible with the current product.
export const productIdAliases = { 'malta-10kg': 'orchard-select-10kg' };

export const formatPrice = (value) => `Rs. ${Number(value).toLocaleString('en-PK')}`;

function normalizePlainText(value, maxLength, multiline = false) {
  const normalized = String(value || '').normalize('NFKC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, '')
    .replace(/[*_~`]/g, '');
  const whitespaceSafe = multiline
    ? normalized.replace(/\r\n?/g, '\n').replace(/[\t ]+/g, ' ').replace(/\n{3,}/g, '\n\n')
    : normalized.replace(/\s+/g, ' ');
  return whitespaceSafe.trim().slice(0, maxLength);
}

export function normalizeCustomerDetails(customer = {}) {
  const digits = String(customer.phone || '').replace(/\D/g, '').slice(0, 15);
  return {
    fullName: normalizePlainText(customer.fullName, CUSTOMER_FIELD_LIMITS.fullName),
    phone: digits,
    city: normalizePlainText(customer.city, CUSTOMER_FIELD_LIMITS.city),
    address: normalizePlainText(customer.address, CUSTOMER_FIELD_LIMITS.address, true),
    notes: normalizePlainText(customer.notes, CUSTOMER_FIELD_LIMITS.notes, true),
  };
}

export function normalizeOrderEntries(entries = []) {
  const quantities = new Map();
  for (const entry of Array.isArray(entries) ? entries : []) {
    const product = siteConfig.products.find(item => item.id === entry?.id);
    const quantity = Number(entry?.qty);
    if (!product || !Number.isInteger(quantity) || quantity < 1) continue;
    quantities.set(product.id, Math.min(MAX_ORDER_QUANTITY, (quantities.get(product.id) || 0) + quantity));
  }
  return siteConfig.products
    .filter(product => quantities.has(product.id))
    .map(product => ({ ...product, qty: quantities.get(product.id) }));
}

export function getWhatsAppOrderUrl(message = '') {
  const phone = String(siteConfig.whatsapp || '').replace(/\D/g, '');
  if (!/^[1-9]\d{7,14}$/.test(phone)) return '';
  const url = new URL(`https://wa.me/${phone}`);
  const safeMessage = String(message || '').slice(0, 6000);
  if (safeMessage) url.searchParams.set('text', safeMessage);
  return url.toString();
}

/**
 * Builds a WhatsApp-ready order request. Generating this message never changes
 * the order status; confirmation happens only after advance verification.
 */
export function generateWhatsAppOrderMessage(entries, total, options = {}) {
  const { customer = {}, orderId = '' } = options;
  const safeEntries = normalizeOrderEntries(entries);
  const safeCustomer = normalizeCustomerDetails(customer);
  const orderTotal = safeEntries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const advancePayment = ORDER_ADVANCE_PAYMENT;
  const remainingBalance = Math.max(0, orderTotal - advancePayment);
  const productLines = safeEntries.map((item, index) => {
    const quantity = item.qty;
    const boxLabel = quantity === 1 ? 'box' : 'boxes';
    const lineTotal = item.price * quantity;
    return `${index + 1}. *${item.title}* (${quantity} ${boxLabel})\n   ${quantity} × ${formatPrice(item.price)} = *${formatPrice(lineTotal)}*`;
  }).join('\n');

  const recipientLines = [
    safeCustomer.fullName && `Name: ${safeCustomer.fullName}`,
    safeCustomer.phone && `Phone: ${safeCustomer.phone}`,
    safeCustomer.city && `City: ${safeCustomer.city}`,
    safeCustomer.address && `Address: ${safeCustomer.address}`,
    safeCustomer.notes && `Note: ${safeCustomer.notes}`,
  ].filter(Boolean);

  return `*MR. KINOOW — ORDER REQUEST*
_Sargodha Farms · From Our Farm to Your Doorstep_
────────────────────
Ref: *${orderId || 'Pending'}*
Status: Pending Advance Verification

*ORDER SUMMARY*
${productLines}
_10 KG net fruit per box (packaging excluded)_

*PAYMENT BREAKDOWN*
• Order Total: *${formatPrice(orderTotal)}*
• Delivery: *Complimentary (Nationwide)*
• Advance Due Now: *${formatPrice(advancePayment)} (fixed per order)*
• Balance on Delivery: *${formatPrice(remainingBalance)}*

*RECIPIENT & DELIVERY*
${recipientLines.length ? recipientLines.join('\n') : 'Details to be shared on WhatsApp'}
_Includes harvesting & packing video before dispatch_
────────────────────
Kindly confirm my order and share your payment details for the ${formatPrice(advancePayment)} advance.`;
}

/**
 * BRAND & STOREFRONT CONFIGURATION
 * Verified luxury orchard launch details for Mr. Kinoow.
 * Static website architecture: orders are directed via verified WhatsApp conversation.
 */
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
  location: 'Punjab, Pakistan',

  courier: {
    partner: 'Leopards Courier',
    heading: 'Complimentary Nationwide Delivery',
    description: 'Free delivery across Pakistan via Leopards Courier.',
    freeDelivery: true,
  },

  checkout: {
    advancePayment: 499,
    confirmationPolicy: 'Order is confirmed after the advance payment is received.',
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
      image: '/images/people/founder.png',
      bio: 'Medical training and surgery-focused clinical learning shape his disciplined, people-first approach to leadership. He guides Mr. Kinoow with the same respect for detail, integrity and human care that defines his path in medicine.',
      initials: 'EN',
      portfolio: 'https://dr-ebbadnazir.vercel.app/',
      portfolioLabel: 'Explore Dr. Ebbad’s profile',
    },
    {
      name: 'M. Nouman',
      role: 'Co-Founder & Managing Director',
      image: '/images/people/co-founder.png',
      bio: 'A software engineer, modern web developer and machine-learning enthusiast, he turns complex operations into clear digital systems. At Mr. Kinoow, he connects orchard execution, technology and customer experience into one dependable journey.',
      initials: 'MN',
      portfolio: 'https://mnoumanrasheed.netlify.app/',
      portfolioLabel: 'Explore Nouman’s portfolio',
    },
  ],
};

// Keeps bags saved by the earlier collection naming compatible with the current product.
export const productIdAliases = { 'malta-10kg': 'orchard-select-10kg' };

export const formatPrice = (value) => `Rs. ${Number(value).toLocaleString('en-PK')}`;

/**
 * Builds the verified WhatsApp order message for cart entries.
 * Meets exact Phase 8 business requirements.
 */
export function generateWhatsAppOrderMessage(entries, total, options = {}) {
  const { customer = {}, orderId = '' } = options;
  const itemsText = entries.map(p =>
    `- ${p.title} (${p.weight}) x ${p.qty}\n  ${formatPrice(p.price)} each | ${formatPrice(p.price * p.qty)}`
  ).join('\n');

  const customerText = customer.fullName ? `CUSTOMER & DELIVERY

Name: ${customer.fullName}
Contact: ${customer.phone || ''}
City: ${customer.city || ''}
Full Address: ${customer.address || ''}${customer.notes ? `\nOrder Note: ${customer.notes}` : ''}` : `CUSTOMER DETAILS

Name:
Contact:
City:
Full Address:`;

  return `Hello Mr. Kinoow!

I would like to place an order.
${orderId ? `\nOrder Reference: ${orderId}` : ''}

ORDER DETAILS

${itemsText}

ORDER TOTAL: ${formatPrice(total)}

ADVANCE REQUIRED TO CONFIRM: ${formatPrice(siteConfig.checkout.advancePayment)}
REMAINING BALANCE: ${formatPrice(Math.max(0, total - siteConfig.checkout.advancePayment))}
Order status: Pending until advance payment is received.

Delivery: FREE across Pakistan via ${siteConfig.courier.partner}
Net Fruit Weight: 10 KG per box (packaging excluded)
Harvesting and packing reference video: Included

${customerText}

Please share the advance payment details. I understand that my order will be confirmed after the ${formatPrice(siteConfig.checkout.advancePayment)} advance is received.

Thank you!`;
}

/**
 * BRAND & STOREFRONT CONFIGURATION
 * Verified luxury orchard launch details for Mr. Kinoow.
 * Static website architecture: orders are directed via verified WhatsApp conversation.
 */
export const ORDER_ADVANCE_PAYMENT = 499;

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
    partner: '',
    heading: 'Complimentary Nationwide Delivery',
    description: 'Free delivery across Pakistan.',
    freeDelivery: true,
  },

  checkout: {
    advancePayment: ORDER_ADVANCE_PAYMENT,
    confirmationPolicy: 'The Rs. 499 advance payment is compulsory. Your order will be confirmed and dispatched only after the advance has been received and verified.',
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
      bio: 'An MBBS student with a strong interest in healthcare and surgery, Ebbad brings discipline, empathy and careful decision-making to Mr. Kinoow. He focuses on building an honest, people-first experience from the farm to every customer.',
      initials: 'EN',
      portfolio: 'https://dr-ebbadnazir.vercel.app/',
      portfolioLabel: 'Explore Dr. Ebbad’s profile',
    },
    {
      name: 'M. Nouman',
      role: 'Co-Founder & Managing Director',
      image: '/images/people/co-founder.png',
      bio: 'A Software Engineering student, web developer and machine-learning enthusiast, Nouman turns ideas into clear and dependable digital experiences. At Mr. Kinoow, he connects technology, orchard operations and the customer journey.',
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
 * Builds a WhatsApp-ready order request. Generating this message never changes
 * the order status; confirmation happens only after advance verification.
 */
export function generateWhatsAppOrderMessage(entries, total, options = {}) {
  const { customer = {}, orderId = '' } = options;
  const calculatedTotal = entries.reduce((sum, item) => {
    const quantity = Math.max(0, Number(item.qty) || 0);
    return sum + (Number(item.price) || 0) * quantity;
  }, 0);
  const orderTotal = entries.length ? calculatedTotal : Math.max(0, Number(total) || 0);
  const remainingBalance = Math.max(0, orderTotal - ORDER_ADVANCE_PAYMENT);
  const separator = '━━━━━━━━━━━━━━━━━━━━';

  const productLines = entries.map((item, index) => {
    const quantity = Math.max(0, Number(item.qty) || 0);
    const boxLabel = quantity === 1 ? 'box' : 'boxes';
    return `${index + 1}. *${item.title}*\n${quantity} ${boxLabel} × ${formatPrice(item.price)}\n${item.weight || '10 KG'} net fruit per box · packaging excluded\nLine total: *${formatPrice((Number(item.price) || 0) * quantity)}*`;
  }).join('\n\n');

  const customerLines = [
    customer.fullName && `Name: ${customer.fullName}`,
    customer.phone && `Phone: ${customer.phone}`,
  ].filter(Boolean);

  const deliveryLines = [
    customer.city && `City: ${customer.city}`,
    customer.address && `Address: ${customer.address}`,
    customer.notes && `Order note: ${customer.notes}`,
    'Delivery: Free across Pakistan',
    'Weight: 10 KG net fruit per box · packaging excluded',
    'Order video: Harvesting and packing videos included',
  ];

  return `*MR. KINOOW*
_From Our Farm to Your Doorstep._

${separator}

*ORDER REQUEST*
Reference: ${orderId || 'To be assigned'}
Status: *Pending Advance Payment*

*ADVANCE PAYMENT — REQUIRED*
*${formatPrice(ORDER_ADVANCE_PAYMENT)} advance is compulsory.*
The order will be confirmed and dispatched only after the advance payment has been received and verified.

${separator}
*YOUR SELECTION*
${productLines}

${separator}
*PAYMENT SUMMARY*
Order total: *${formatPrice(orderTotal)}*
Compulsory advance: *${formatPrice(ORDER_ADVANCE_PAYMENT)}*
Remaining balance: *${formatPrice(remainingBalance)}*

${separator}
*CUSTOMER DETAILS*
${customerLines.length ? customerLines.join('\n') : 'To be provided on WhatsApp'}

*DELIVERY INFORMATION*
${deliveryLines.join('\n')}

${separator}
*NEXT STEP*
Please share the advance payment details so I can confirm my order.`;
}

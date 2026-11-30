import { ORDER_ADVANCE_PAYMENT, formatPrice, siteConfig } from '../siteConfig.js';

export const OFFICIAL_HANDOVER_TEXT = 'This detail is not published on our website. Our WhatsApp team can help you with the latest information.';

export function getConciergeKnowledge() {
  const [royal, golden] = siteConfig.products;
  return {
    brand: siteConfig.brand,
    slogan: siteConfig.slogan,
    products: siteConfig.products,
    royal,
    golden,
    advance: ORDER_ADVANCE_PAYMENT,
    advanceFormatted: formatPrice(ORDER_ADVANCE_PAYMENT),
    whatsapp: siteConfig.whatsappDisplay,
    whatsappUrl: siteConfig.whatsappDirectUrl,
    email: siteConfig.email,
    freeDelivery: siteConfig.courier.freeDelivery,
    origin: siteConfig.farming.description,
    video: siteConfig.transparency.description,
  };
}

export const PRODUCT_ALIASES = {
  royal: ['royal', 'royel', 'raoyal', 'رائل', 'روئل', 'bari kinnow', 'bara kinnow', 'large kinnow'],
  golden: ['golden', 'goldan', 'goden', 'گولڈن', 'چھوٹے کنو', 'چھوٹے کینو', 'choti kinnow', 'chota kinnow', 'small kinnow'],
};

export const SUPPORTED_TOPICS = [
  'prices', 'collection comparison', 'fruit sizes', 'net weight', 'packaging',
  'farm origin', 'natural presentation', 'delivery', 'advance payment',
  'checkout', 'WhatsApp ordering', 'order videos', 'contact details',
  'founders', 'product recommendations', 'order calculations',
];


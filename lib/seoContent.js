import { formatPrice, siteConfig } from './siteConfig.js';

// Editorial page intent only. Approved product specifications live in siteConfig.js.
export const citrusPages = {
  oranges: {
    title: 'Buy Kinnow 10 KG Boxes Online in Pakistan',
    description: 'Buy fresh kinnow (mandarin) online in Pakistan. Compare the Royal (larger) and Golden (classic-size) 10 KG boxes from our Sargodha farm. Prices in PKR, free delivery.',
    heading: 'Sunshine, beautifully boxed.',
    intro: 'Two thoughtfully selected kinnow collections, grown on our own farm and delivered fresh to your doorstep.',
    sections: [
      { heading: 'Two collections, distinguished by size', text: 'The Royal Kinnow Collection contains larger kinnows. The Golden Kinnow Collection contains comparatively smaller kinnows from the same farm. Both receive the same attention to selection, packing and presentation.' },
      { heading: 'A full 10 KG of fruit', text: 'Each box contains 10 KG net fruit weight. The box and all other packaging are excluded from that weight. Because fruit size varies naturally, Mr. Kinoow does not publish or guarantee an exact number of kinnows per box.' },
      { heading: 'From our own farm', text: 'Both collections are grown and selected at our own farm. The fruit is presented without artificial polishing or added preservatives.' },
      { heading: 'Looking for oranges? This is kinnow', text: 'Many shoppers in Pakistan search for fresh oranges when they mean kinnow. Kinnow is a mandarin hybrid, and it is the only citrus Mr. Kinoow sells. We do not currently sell other oranges, Malta or other citrus varieties.' },
      { heading: 'Ordering and delivery', text: 'Add your preferred collection to the bag to prepare a WhatsApp order enquiry. Delivery is free across Pakistan, and a harvesting and packing video is shared with every order via WhatsApp.' },
    ],
    sources: [],
    productIds: ['premium-kinnow-10kg', 'orchard-select-10kg'],
  },
  kinnow: {
    title: 'Sargodha Kinnow: Royal vs Golden Explained',
    description: 'Understand Royal and Golden kinnow from our Sargodha farm: the difference is fruit size. Learn what 10 KG net fruit means and how to choose your box.',
    heading: 'Sargodha’s winter',
    headingAccent: 'sunshine, boxed.',
    intro: 'Two considered fruit-size selections from Sargodha farms, naturally presented and packed as a full 10 KG of fruit for delivery across Pakistan.',
    heroFacts: [
      ['Origin', 'Sargodha Farms'],
      ['Net fruit', '10 KG per box'],
      ['Presentation', 'No artificial wax'],
      ['Delivery', 'Complimentary nationwide'],
    ],
    sections: [
      { heading: 'One harvest. Two considered sizes.', text: 'Choose Royal when you prefer generously sized kinnows, or Golden for the familiar classic size. Both selections come from the same Sargodha harvest and follow the same standards of care; the distinction is fruit size, not a claim of different sweetness or quality.' },
      { heading: 'Ten kilograms means fruit.', text: 'Every collection box contains 10 KG net fruit weight. The carton, protective liner and other packing materials are excluded, keeping the promise simple and the weight honest. Natural variation means the number of kinnows in each box can differ.' },
      { heading: 'Natural peel. Honest character.', text: 'We do not use artificial polishing, synthetic wax or added preservatives. Natural pores, subtle marks and seasonal variations remain visible, the character of orchard-grown fruit, thoughtfully selected rather than cosmetically manufactured.' },
      { heading: 'A journey you can follow.', text: 'Your order is reviewed through WhatsApp and confirmed with a compulsory Rs. 499 advance. A harvesting and packing reference video is shared in the same conversation, followed by complimentary nationwide delivery.' },
    ],
    sources: [],
    productIds: ['premium-kinnow-10kg', 'orchard-select-10kg'],
  },
  // Legacy public URL retained as a clear collection notice; it is not linked or indexed.
  malta: {
    title: 'Current Mr. Kinoow Collection Update',
    description: 'Mr. Kinoow currently offers Royal and Golden Kinnow Collections. Malta is not part of the current collection.',
    heading: 'Our current collection is kinnow.',
    intro: 'Malta is not part of the current Mr. Kinoow collection. This page is retained only so an older link does not lead to an error.',
    sections: [
      { heading: 'Explore the current collection', text: 'Choose the Royal Kinnow Collection for larger kinnows or the Golden Kinnow Collection for comparatively smaller kinnows. Both contain 10 KG net fruit weight, excluding packaging.' },
      { heading: 'Order through WhatsApp', text: 'Current availability and the compulsory Rs. 499 confirmation advance are handled through WhatsApp. Delivery is free across Pakistan.' },
    ],
    sources: [],
    productIds: [],
    legacy: true,
  },
};

export const productDetails = {
  'premium-kinnow-10kg': {
    guide: 'kinnow',
    title: 'Buy Royal Kinnow 10 KG Box Online',
    description: `Buy larger Sargodha kinnows online. The Royal Kinnow Collection is a 10 KG net fruit box from our own farm for ${formatPrice(siteConfig.products.find(product => product.id === 'premium-kinnow-10kg').price)}. Free delivery across Pakistan.`,
    use: 'Choose Royal when you prefer larger kinnows. The distinction from Golden is fruit size; no exact fruit count is published or guaranteed.',
    imageNote: 'Illustration of the Royal Kinnow Collection 10 KG box.',
  },
  'orchard-select-10kg': {
    guide: 'kinnow',
    title: 'Buy Golden Kinnow 10 KG Box Online',
    description: `Buy classic-size Sargodha kinnows online. The Golden Kinnow Collection is a 10 KG net fruit box from our own farm for ${formatPrice(siteConfig.products.find(product => product.id === 'orchard-select-10kg').price)}. Free delivery across Pakistan.`,
    use: 'Choose Golden when you prefer comparatively smaller kinnows. The distinction from Royal is fruit size; no exact fruit count is published or guaranteed.',
    imageNote: 'Illustration of the Golden Kinnow Collection 10 KG box.',
  },
};

const priceOf = id => formatPrice(siteConfig.products.find(product => product.id === id).price);
const advance = formatPrice(siteConfig.checkout.advancePayment);

// Visible answer-first copy. Every statement restates approved facts from siteConfig.js; nothing is hidden or AI-only.
export const homeAnswers = {
  eyebrow: 'QUICK ANSWERS',
  heading: 'Buying kinnow online from Mr. Kinoow',
  intro: 'Short, direct answers to what customers ask before ordering.',
  items: [
    { q: 'Where does Mr. Kinoow kinnow come from?', a: 'From our own farm in Sargodha, Pakistan. The fruit is grown and selected there, and presented without artificial polishing or added preservatives.', link: ['Read our story', '/our-story'] },
    { q: 'What is the difference between Royal and Golden kinnow?', a: 'Fruit size. The Royal Kinnow Collection has larger kinnows; the Golden Kinnow Collection has comparatively smaller, classic-size kinnows from the same farm. We do not claim that one tastes better than the other.', link: ['Compare Royal and Golden', '/kinnow'] },
    { q: 'How much does a box cost and how much fruit is in it?', a: `Each box holds 10 KG of net fruit, with the box and packing excluded from that weight. Royal is ${priceOf('premium-kinnow-10kg')} and Golden is ${priceOf('orchard-select-10kg')} per box. Because fruit size varies naturally, we do not publish or guarantee a number of kinnows per box.`, link: ['See both 10 KG boxes', '/oranges'] },
    { q: 'How do I order?', a: `Add a box to your bag and send the prepared order on WhatsApp. A fixed ${advance} advance per order is compulsory; your order is confirmed and dispatched only after the advance is received and verified.`, link: ['Read the buying guide', '/guides#buy-sargodha-kinnow-online'] },
    { q: 'Is delivery really free, and when will it arrive?', a: 'Delivery is free across Pakistan. We do not publish a fixed delivery time, so please confirm timing with us on WhatsApp when you order.', link: ['Delivery information', '/delivery'] },
    { q: 'Can I buy oranges online from Mr. Kinoow?', a: 'We sell kinnow, a mandarin hybrid that many people in Pakistan buy as their winter orange. We do not currently sell other oranges, Malta or other citrus. Choose the Royal (larger) or Golden (classic-size) 10 KG box.', link: ['See the 10 KG boxes', '/oranges'] },
    { q: 'How is the kinnow packed?', a: 'Each box holds 10 KG of net fruit, with the carton, liner and packing excluded from that weight. We do not use artificial polishing, synthetic wax or added preservatives, and a harvesting and packing video is shared on WhatsApp with every order.', link: ['How we select and pack kinnow', '/guides#selection-and-packing'] },
    { q: 'Is kinnow the same as an orange?', a: 'No. Kinnow is a mandarin hybrid, developed from a cross of King and Willow Leaf mandarins, and is widely grown in Pakistan. Mr. Kinoow sells kinnow only, not other oranges.', link: ['Is kinnow an orange?', '/guides#is-kinnow-an-orange'] },
    { q: 'Who is behind Mr. Kinoow, and how do I reach you?', a: `Mr. Kinoow was founded by Dr. Ebbad Nazir, with M. Nouman as Managing Director. Reach us on WhatsApp at ${siteConfig.whatsappDisplay} or by email at ${siteConfig.email}.`, link: ['Meet the founders', '/our-story#founders'] },
  ],
};

export const collectionAnswers = {
  eyebrow: 'ABOUT THE 10 KG BOXES',
  heading: 'What you receive in each kinnow box',
  items: [
    ...citrusPages.oranges.sections.map(({ heading, text }) => ({ q: heading, a: text })),
    { q: 'Not sure which size to choose?', a: 'Royal and Golden differ only in fruit size. Our comparison explains how to choose.', link: ['Royal vs Golden Kinnow', '/kinnow'] },
  ],
};

export const deliveryAnswers = {
  eyebrow: 'DELIVERY QUESTIONS',
  heading: 'Delivery, payment and contact',
  items: [
    { q: 'Is delivery free?', a: 'Yes. Delivery is free across Pakistan for Mr. Kinoow collections; no separate delivery charge is added to the box price.' },
    { q: 'How long does delivery take?', a: 'We do not publish a fixed delivery time or guarantee one. Ask us on WhatsApp when you place your order and we will confirm for your city.' },
    { q: 'How do I pay?', a: `A fixed ${advance} advance per order is compulsory and is non-refundable. The remaining balance is shown in your WhatsApp order summary.`, link: ['Privacy and payment policy', '/privacy'] },
    { q: 'How do I contact Mr. Kinoow about my order?', a: `Message us on WhatsApp at ${siteConfig.whatsappDisplay} or email ${siteConfig.email}.` },
  ],
};

export const productAnswers = id => {
  const royal = id === 'premium-kinnow-10kg';
  return {
    eyebrow: 'GOOD TO KNOW',
    heading: 'Questions about this box',
    items: [
      { q: 'What is in the box?', a: `${siteConfig.products.find(product => product.id === id).title} is a 10 KG box of net fruit. Packaging weight is excluded, and no exact fruit count is published or guaranteed.` },
      { q: 'How do I buy it?', a: `Choose Order via WhatsApp to send this box as an order request. A fixed ${advance} advance per order is compulsory before confirmation and dispatch. Delivery is free across Pakistan.`, link: ['Delivery information', '/delivery'] },
      { q: royal ? 'How is Royal different from Golden?' : 'How is Golden different from Royal?', a: 'Only in fruit size: Royal is larger, Golden is comparatively smaller. Both come from the same Sargodha farm.', link: [royal ? 'View the Golden Kinnow Collection' : 'View the Royal Kinnow Collection', `/products/${royal ? 'orchard-select-10kg' : 'premium-kinnow-10kg'}`] },
    ],
  };
};

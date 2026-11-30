import { formatPrice, siteConfig } from './siteConfig.js';

// Editorial page intent only. Approved product specifications live in siteConfig.js.
export const citrusPages = {
  oranges: {
    title: 'Buy Fresh Kinnow Online in Pakistan',
    description: 'Explore Royal and Golden Kinnow collections from Mr. Kinoow. Choose larger or classic-size kinnows in 10 kg boxes, with free delivery across Pakistan.',
    heading: 'Sunshine, beautifully boxed.',
    intro: 'Two thoughtfully selected kinnow collections, grown on our own farm and delivered fresh to your doorstep.',
    sections: [
      { heading: 'Two collections, distinguished by size', text: 'The Royal Kinnow Collection contains larger kinnows. The Golden Kinnow Collection contains comparatively smaller kinnows from the same farm. Both receive the same attention to selection, packing and presentation.' },
      { heading: 'A full 10 KG of fruit', text: 'Each box contains 10 KG net fruit weight. The box and all other packaging are excluded from that weight. Because fruit size varies naturally, Mr. Kinoow does not publish or guarantee an exact number of kinnows per box.' },
      { heading: 'From our own farm', text: 'Both collections are grown and selected at our own farm. The fruit is presented without artificial polishing or added preservatives.' },
      { heading: 'Ordering and delivery', text: 'Add your preferred collection to the bag to prepare a WhatsApp order enquiry. Delivery is free across Pakistan, and a harvesting and packing video is shared with every order via WhatsApp.' },
    ],
    sources: [],
    productIds: ['premium-kinnow-10kg', 'orchard-select-10kg'],
  },
  kinnow: {
    title: 'Fresh Sargodha Kinnow Collection | 10 KG Boxes',
    description: 'Discover Royal and Golden kinnow selections from Sargodha farms: 10 KG net fruit boxes, naturally presented and delivered free across Pakistan.',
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
      { heading: 'Natural peel. Honest character.', text: 'We do not use artificial polishing, synthetic wax or added preservatives. Natural pores, subtle marks and seasonal variations remain visible—the character of orchard-grown fruit, thoughtfully selected rather than cosmetically manufactured.' },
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
    title: 'The Royal Kinnow Collection: 10 KG Box',
    description: `Choose larger kinnows in the Royal Kinnow Collection: 10 kg net fruit weight for ${formatPrice(siteConfig.products.find(product => product.id === 'premium-kinnow-10kg').price)}, with free delivery across Pakistan.`,
    use: 'Choose Royal when you prefer larger kinnows. The distinction from Golden is fruit size; no exact fruit count is published or guaranteed.',
    imageNote: 'Royal Kinnow Collection packaging illustration.',
  },
  'orchard-select-10kg': {
    guide: 'kinnow',
    title: 'The Golden Kinnow Collection: 10 KG Box',
    description: `Choose classic-size kinnows in the Golden Kinnow Collection: 10 kg net fruit weight for ${formatPrice(siteConfig.products.find(product => product.id === 'orchard-select-10kg').price)}, with free delivery across Pakistan.`,
    use: 'Choose Golden when you prefer comparatively smaller kinnows. The distinction from Royal is fruit size; no exact fruit count is published or guaranteed.',
    imageNote: 'Golden Kinnow Collection packaging illustration.',
  },
};

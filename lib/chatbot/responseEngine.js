import { formatPrice, siteConfig } from '../siteConfig.js';
import { analyzeMessage } from './intentEngine.js';
import { getConciergeKnowledge, OFFICIAL_HANDOVER_TEXT } from './knowledgeBase.js';

const RESTRICTION = "I'm your dedicated Mr. Kinoow Concierge. I can assist you with our collections, ordering, delivery and farm-related information.";

const copy = {
  en: {
    welcome: 'Welcome to Mr. Kinoow. I can help you choose a collection, calculate an order, or explain delivery and advance payment.',
    restriction: RESTRICTION,
    unsupported: `${OFFICIAL_HANDOVER_TEXT} Would you like to contact us on WhatsApp?`,
    clarify: 'Would you like details for the Royal or Golden Kinnow Collection?',
    thanks: 'You’re welcome. I’m here whenever you need help with your Mr. Kinoow order.',
  },
  roman: {
    welcome: 'Mr. Kinoow mein khush aamdeed. Main collection choose karne, order total, delivery aur advance payment mein help kar sakta hoon.',
    restriction: 'Main Mr. Kinoow Concierge hoon. Main collections, ordering, delivery aur farm information mein help kar sakta hoon.',
    unsupported: 'Yeh information website par available nahi hai. Latest details ke liye official WhatsApp team se rabta kar lein.',
    clarify: 'Aap Royal ya Golden Kinnow Collection mein se kis ki detail chahte hain?',
    thanks: 'Khushi hui. Mr. Kinoow order ke liye jab chahein pooch sakte hain.',
  },
  ur: {
    welcome: 'مسٹر کینو میں خوش آمدید۔ میں کلیکشن کے انتخاب، آرڈر کی رقم، ڈیلیوری اور ایڈوانس ادائیگی میں مدد کر سکتا ہوں۔',
    restriction: 'میں مسٹر کینو کنسیئرژ ہوں۔ میں کلیکشن، آرڈر، ڈیلیوری اور فارم سے متعلق معلومات میں مدد کر سکتا ہوں۔',
    unsupported: 'یہ معلومات ویب سائٹ پر موجود نہیں۔ تازہ تفصیل کے لیے ہماری آفیشل واٹس ایپ ٹیم سے رابطہ کریں۔',
    clarify: 'آپ رائل یا گولڈن کینو کلیکشن میں سے کس کی تفصیل چاہتے ہیں؟',
    thanks: 'خوشی ہوئی۔ مسٹر کینو آرڈر سے متعلق جب چاہیں پوچھیں۔',
  },
};

const productHref = product => `/products/${product.id}`;
const productKey = (analysis, knowledge) => analysis.product === 'golden' ? knowledge.golden : analysis.product === 'royal' ? knowledge.royal : null;
const actionsFor = products => products.filter(Boolean).map(product => ({ label: product.title.replace('The ', ''), href: productHref(product), kind: 'product' }));

function respondToIntent(id, analysis, knowledge) {
  const lang = analysis.language;
  const product = productKey(analysis, knowledge);
  const both = `${knowledge.royal.title}: *${formatPrice(knowledge.royal.price)}*\n${knowledge.golden.title}: *${formatPrice(knowledge.golden.price)}*`;
  switch (id) {
    case 'price':
      if (product) return { text: `${product.title} is ${formatPrice(product.price)} per ${product.weight} net-fruit box. Delivery across Pakistan is free.`, actions: actionsFor([product]) };
      return { text: `Current collection prices:\n${both}\nBoth boxes contain 10 KG net fruit, excluding packaging.`, actions: actionsFor(knowledge.products) };
    case 'comparison':
      return { text: `Royal contains larger kinnows; Golden contains comparatively smaller kinnows. Both come from the same farm, contain 10 KG net fruit, and receive the same selection and packing care.`, actions: actionsFor(knowledge.products) };
    case 'size':
      return { text: product ? `${product.title} contains ${product.sizeDescription.toLowerCase()}` : 'Choose Royal for larger kinnows or Golden for comparatively smaller kinnows. Fruit size is the only collection distinction.', actions: actionsFor(product ? [product] : knowledge.products) };
    case 'weight': return { text: 'Every box contains 10 KG net fruit. The carton, liner and other packaging are excluded from this weight.' };
    case 'packaging': return { text: 'Packaging is excluded from the stated weight. Each box contains a full 10 KG of fruit.' };
    case 'origin': return { text: 'Both collections are grown and selected at our own farm in Sargodha, then thoughtfully packed for delivery across Pakistan.' };
    case 'natural': return { text: 'Our kinnows are presented in their natural orchard skin, without artificial polishing or added preservatives.' };
    case 'delivery': return { text: 'Delivery is free across Pakistan. Dispatch takes place after the compulsory Rs. 499 advance has been received and verified.' };
    case 'advance': return { text: `A fixed ${knowledge.advanceFormatted} advance is compulsory per order. Your order is confirmed and dispatched only after that payment is received and verified. We do not process payments inside this chat.` };
    case 'checkout': return { text: 'Choose a collection, add the required boxes to your bag, enter the delivery details, review the summary, then send the prepared order on WhatsApp. A fixed Rs. 499 advance is required to confirm the order.', actions: [{ label: 'Explore Collections', href: '/oranges' }] };
    case 'whatsapp': return { text: `You can order or speak with our team on WhatsApp at ${knowledge.whatsapp}.`, actions: [{ label: 'Open WhatsApp', href: knowledge.whatsappUrl, external: true }] };
    case 'video': return { text: 'A harvesting and packing video is included with every order and shared through the official WhatsApp conversation.' };
    case 'contact': return { text: `WhatsApp: ${knowledge.whatsapp}\nEmail: ${knowledge.email}`, actions: [{ label: 'Open WhatsApp', href: knowledge.whatsappUrl, external: true }] };
    case 'founders': return { text: `${siteConfig.founders[0].name} is Founder & CEO, and ${siteConfig.founders[1].name} is Co-Founder & Managing Director. You can read their introductions on Our Story.`, actions: [{ label: 'Meet the Founders', href: '/our-story#founders' }] };
    case 'offerings': return { text: `We currently offer two 10 KG collections:\n${both}\nRoyal is the larger-fruit selection; Golden is comparatively smaller.`, actions: actionsFor(knowledge.products) };
    case 'recommendation':
      if (product) return { text: `${product.title} is the right match if you prefer ${analysis.product === 'royal' ? 'larger' : 'comparatively smaller'} kinnows.`, actions: actionsFor([product]) };
      return { text: 'Choose Royal if you prefer larger kinnows. Choose Golden if you prefer comparatively smaller kinnows. Both have the same 10 KG net weight and farm standard.', actions: actionsFor(knowledge.products) };
    case 'calculation': {
      if (!analysis.quantity) return { text: 'Tell me the collection and number of boxes—for example, “2 Royal boxes”—and I’ll calculate the total and remaining balance.' };
      if (!product) return { text: copy[lang].clarify, suggestions: ['Royal', 'Golden'] };
      const total = product.price * analysis.quantity;
      return { text: `${analysis.quantity} ${analysis.quantity === 1 ? 'box' : 'boxes'} of ${product.title}:\nTotal: *${formatPrice(total)}*\nAdvance: *${knowledge.advanceFormatted}* per order\nRemaining balance: *${formatPrice(Math.max(0, total - knowledge.advance))}*`, actions: actionsFor([product]) };
    }
    default: return null;
  }
}

function localizeSimple(result, analysis, knowledge) {
  if (!result || analysis.language === 'en') return result;
  const product = result.actions?.[0]?.label || '';
  const translations = {
    roman: {
      price: productKey(analysis, knowledge) ? `${productKey(analysis, knowledge).title} ki price ${formatPrice(productKey(analysis, knowledge).price)} per 10 KG net-fruit box hai. Pakistan bhar delivery free hai.` : `Royal Collection ${formatPrice(knowledge.royal.price)} aur Golden Collection ${formatPrice(knowledge.golden.price)} per 10 KG box hai.`,
      comparison: 'Royal mein larger kinnows hain, jab ke Golden mein comparatively smaller kinnows. Dono same farm se, 10 KG net fruit aur same care standard ke saath hain.',
      delivery: 'Pakistan bhar mein delivery free hai. Order Rs. 499 compulsory advance receive aur verify hone ke baad confirm aur dispatch hota hai.',
      weight: 'Har box mein 10 KG net fruit hota hai. Carton aur packaging ka weight is mein shamil nahi.',
      packaging: 'Har box mein poora 10 KG fruit hota hai; carton aur doosri packaging ka weight alag hai.',
      origin: 'Dono collections hamare apne Sargodha farm mein grow aur select hoti hain.',
      natural: 'Kinnow natural orchard skin ke saath hotay hain—artificial polishing aur added preservatives ke baghair.',
      advance: 'Har order par fixed Rs. 499 advance compulsory hai. Payment receive aur verify hone ke baad order confirm aur dispatch hota hai.',
      checkout: 'Collection choose karke bag mein add karein, delivery details fill karein, summary review karein aur WhatsApp par order send kar dein.',
      video: 'Har order ke saath harvesting aur packing video official WhatsApp conversation mein share ki jati hai.',
      contact: `WhatsApp: ${knowledge.whatsapp}\nEmail: ${knowledge.email}`,
    },
    ur: {
      price: productKey(analysis, knowledge) ? `${productKey(analysis, knowledge).title} کی قیمت ${formatPrice(productKey(analysis, knowledge).price)} فی 10 کلو خالص پھل کا ڈبہ ہے۔` : `رائل کلیکشن ${formatPrice(knowledge.royal.price)} اور گولڈن کلیکشن ${formatPrice(knowledge.golden.price)} فی 10 کلو ڈبہ ہے۔`,
      comparison: 'رائل میں بڑے کینو جبکہ گولڈن میں نسبتاً چھوٹے کینو ہوتے ہیں۔ دونوں ایک ہی فارم، 10 کلو خالص وزن اور ایک ہی معیار کے ساتھ ہیں۔',
      delivery: 'پورے پاکستان میں ڈیلیوری مفت ہے۔ آرڈر 499 روپے کا لازمی ایڈوانس موصول اور تصدیق ہونے کے بعد کنفرم اور ڈسپیچ ہوتا ہے۔',
      weight: 'ہر ڈبے میں 10 کلو خالص پھل ہوتا ہے۔ کارٹن اور پیکجنگ کا وزن اس میں شامل نہیں۔',
      packaging: 'ہر ڈبے میں پورا 10 کلو پھل ہوتا ہے؛ کارٹن اور دوسری پیکجنگ کا وزن الگ ہے۔',
      origin: 'دونوں کلیکشن ہمارے اپنے سرگودھا فارم میں اگائی اور منتخب کی جاتی ہیں۔',
      natural: 'کینو قدرتی چھلکے کے ساتھ پیش کیے جاتے ہیں، بغیر مصنوعی پالش اور اضافی پریزرویٹوز کے۔',
      advance: 'ہر آرڈر پر 499 روپے کا فکسڈ ایڈوانس لازمی ہے۔ ادائیگی موصول اور تصدیق ہونے کے بعد آرڈر کنفرم اور ڈسپیچ ہوتا ہے۔',
      checkout: 'کلیکشن منتخب کر کے بیگ میں شامل کریں، ڈیلیوری کی تفصیل بھریں، خلاصہ دیکھیں اور آرڈر واٹس ایپ پر بھیج دیں۔',
      video: 'ہر آرڈر کے ساتھ ہارویسٹنگ اور پیکنگ ویڈیو آفیشل واٹس ایپ گفتگو میں شیئر کی جاتی ہے۔',
      contact: `واٹس ایپ: ${knowledge.whatsapp}\nای میل: ${knowledge.email}`,
    },
  };
  const intent = analysis.intents[0]?.id;
  if (translations[analysis.language]?.[intent]) return { ...result, text: translations[analysis.language][intent] };
  return result;
}

// Everyday chat that is not about a product still deserves a real reply.
const SMALL_TALK = [
  [/\b(how are you|how r u)\b/, 'en', 'I’m doing well, thank you for asking! How can I help with your Mr. Kinoow order today?'],
  [/\b(kaise ho|kese ho|kaisay ho|kya haal|kia haal|kaise hain)\b/, 'roman', 'Alhamdulillah, main theek hoon! Mr. Kinoow ke order mein aap ki kya madad karun?'],
  [/کیسے ہو|کیسے ہیں|کیا حال/, 'ur', 'الحمدللہ، میں ٹھیک ہوں! مسٹر کینو کے آرڈر میں آپ کی کیا مدد کروں؟'],
  [/\b(who are you|what is your name|your name|are you a bot|are you human)\b/, 'en', 'I’m the Mr. Kinoow Concierge, an automated assistant for our collections, orders and delivery. For a person, use WhatsApp.'],
  [/\b(aap kaun|ap kon|aap kon|tum kon|kon ho|kaun ho|tumhara naam)\b/, 'roman', 'Main Mr. Kinoow Concierge hoon, ek automated assistant. Collections, order aur delivery mein madad karta hoon. Team se baat ke liye WhatsApp karein.'],
  [/آپ کون|تم کون/, 'ur', 'میں مسٹر کینو کنسیئرژ ہوں، ایک خودکار اسسٹنٹ۔ ٹیم سے بات کرنے کے لیے واٹس ایپ کریں۔'],
  [/\b(bye|goodbye|see you)\b/, 'en', 'Goodbye, and thank you for visiting Mr. Kinoow!'],
  [/\b(allah hafiz|khuda hafiz)\b|اللہ حافظ|خدا حافظ/, 'roman', 'Allah Hafiz! Mr. Kinoow par aane ka shukriya.'],
  [/^(ok|okay|great|nice|good|cool)$/, 'en', 'Great! Ask me about prices, delivery or how to order whenever you like.'],
  [/^(acha|achha|theek hai|thik hai|ji|jee|hmm)$/, 'roman', 'Ji zaroor! Price, delivery ya order ke bare mein jo chahein poochein.'],
  [/^(help|help me|madad|madad chahiye)$/, 'en', 'Of course. I can share prices, compare collections, total up your boxes, and explain delivery, the advance and ordering.'],
];

const NOT_UNDERSTOOD = {
  en: 'Sorry, I didn’t quite get that. I’m the Mr. Kinoow Concierge, so try asking about price, fruit size, delivery, advance or ordering, or message our team on WhatsApp.',
  roman: 'Maaf kijiye, main yeh samajh nahi saka. Main Mr. Kinoow Concierge hoon: price, size, delivery, advance ya order ke bare mein poochein, ya WhatsApp par team ko message karein.',
  ur: 'معذرت، میں یہ سمجھ نہیں سکا۔ مسٹر کینو کے بارے میں قیمت، سائز، ڈیلیوری یا آرڈر پوچھیں، یا واٹس ایپ پر ہماری ٹیم کو پیغام بھیجیں۔',
};

export function generateConciergeResponse(message, context = {}) {
  const knowledge = getConciergeKnowledge();
  const analysis = analyzeMessage(message, context);
  const languageCopy = copy[analysis.language];
  const intentIds = analysis.intents.map(item => item.id);
  const supportedIds = intentIds.filter(id => !['greeting','thanks'].includes(id));

  if (analysis.overrideAttempt && !analysis.relevant) return { text: languageCopy.restriction, suggestions: defaultSuggestions(analysis.language), context, intentIds: ['restricted'] };
  if (analysis.unsupported) {
    const supportedPart = supportedIds.length ? respondToIntent(supportedIds[0], analysis, knowledge) : null;
    return { text: supportedPart ? `${supportedPart.text}\n\n${languageCopy.unsupported}` : languageCopy.unsupported, actions: [{ label: 'WhatsApp Team', href: knowledge.whatsappUrl, external: true }], suggestions: defaultSuggestions(analysis.language), context: { ...context, product: analysis.product || context.product || null }, intentIds: [...supportedIds, 'unsupported'] };
  }
  const smallTalk = !analysis.offTopic && !analysis.relevant && SMALL_TALK.find(([pattern]) => pattern.test(analysis.normalized));
  if (smallTalk) return { text: smallTalk[2], suggestions: defaultSuggestions(smallTalk[1]), context, intentIds: [...intentIds, 'smalltalk'] };
  if (analysis.offTopic && !intentIds.includes('greeting') && !intentIds.includes('thanks')) return { text: languageCopy.restriction, suggestions: defaultSuggestions(analysis.language), context, intentIds: ['unrelated'] };
  if (!analysis.relevant && !intentIds.includes('greeting') && !intentIds.includes('thanks')) return { text: NOT_UNDERSTOOD[analysis.language], actions: [{ label: 'WhatsApp Team', href: knowledge.whatsappUrl, external: true }], suggestions: defaultSuggestions(analysis.language), context, intentIds: ['unrelated'] };
  if (intentIds.includes('greeting') && supportedIds.length === 0) return { text: languageCopy.welcome, suggestions: defaultSuggestions(analysis.language), context, intentIds };
  if (intentIds.includes('thanks') && supportedIds.length === 0) return { text: languageCopy.thanks, suggestions: defaultSuggestions(analysis.language), context, intentIds };

  const primary = supportedIds[0] || intentIds[0];
  const responseParts = supportedIds.slice(0, 2).map(id => respondToIntent(id, analysis, knowledge)).filter(Boolean);
  let result = responseParts[0] || respondToIntent(primary, analysis, knowledge);
  if (responseParts.length > 1) {
    const actionMap = new Map();
    responseParts.flatMap(part => part.actions || []).forEach(action => actionMap.set(`${action.label}-${action.href}`, action));
    result = { ...result, text: responseParts.map(part => part.text).join('\n\n'), actions: [...actionMap.values()] };
  }
  if (!result && analysis.product) result = respondToIntent('recommendation', analysis, knowledge);
  if (!result) result = { text: languageCopy.restriction };
  result = responseParts.length > 1 ? result : localizeSimple(result, analysis, knowledge);
  return {
    ...result,
    suggestions: result.suggestions || followUps(primary, analysis.language),
    context: { ...context, product: analysis.product || context.product || null, lastIntent: primary },
    intentIds: supportedIds.length ? supportedIds : intentIds,
  };
}

export function getWelcomeMessage(language = 'en') { return copy[language]?.welcome || copy.en.welcome; }

function defaultSuggestions(language) {
  if (language === 'ur') return ['قیمت کیا ہے؟', 'ڈیلیوری کہاں ہوتی ہے؟', 'رائل اور گولڈن میں فرق؟'];
  if (language === 'roman') return ['Price kya hai?', 'Delivery kahan hoti hai?', 'Royal aur Golden mein farq?'];
  return ['View prices', 'Compare collections', 'How does delivery work?'];
}

function followUps(intent, language) {
  if (language !== 'en') return defaultSuggestions(language);
  if (['price','comparison','size','offerings','recommendation'].includes(intent)) return ['Calculate 2 Royal boxes', 'What is the advance?', 'How do I order?'];
  if (intent === 'advance') return ['How do I order?', 'Is delivery free?', 'Contact on WhatsApp'];
  return defaultSuggestions(language);
}


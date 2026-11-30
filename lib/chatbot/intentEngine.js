import { PRODUCT_ALIASES } from './knowledgeBase.js';

const URDU = /[\u0600-\u06ff]/;
const ROMAN_MARKERS = new Set(['kya','kitna','kitni','kitne','hai','hain','ka','ki','ke','mujhe','batao','btao','chahiye','chahye','wala','wali','dabba','wazan','bara','bari','chota','choti','aur','ap','aap','krna','karna','milega','hogee','hoga']);
const NUMBER_WORDS = { one:1, a:1, aik:1, ek:1, two:2, do:2, three:3, teen:3, four:4, char:4, chaar:4, five:5, panch:5, paanch:5, six:6, che:6, seven:7, saat:7, eight:8, aath:8, nine:9, nau:9, ten:10, das:10 };

export function normalizeText(input = '') {
  return String(input).slice(0, 500).toLowerCase()
    .normalize('NFKC').replace(/[ًٌٍَُِّْـ]/g, '')
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[^a-z0-9\u0600-\u06ff\s]/g, ' ')
    .replace(/([a-z])\1{2,}/g, '$1$1').replace(/\s+/g, ' ').trim();
}

export function detectLanguage(text) {
  if (URDU.test(text)) return 'ur';
  const tokens = normalizeText(text).split(' ');
  const romanHits = tokens.filter(token => ROMAN_MARKERS.has(token)).length;
  return romanHits >= 2 ? 'roman' : 'en';
}

const DEFINITIONS = [
  ['price', ['price','prices','cost','rate','how much','kitna','kitni price','qeemat','قیمت','ریٹ','کتنے کا']],
  ['comparison', ['compare','comparison','difference','which is better','royal vs golden','farq','faraq','difference kya','فرق','کون سا بہتر']],
  ['size', ['fruit size','larger','smaller','big fruit','small fruit','size','bara kinnow','chota kinnow','سائز','بڑا کنو','چھوٹا کنو','چھوٹے کینو']],
  ['weight', ['weight','net weight','10 kg','10kg','kilogram','wazan','wazn','kitne kilo','kitna kilo','وزن','دس کلو','کتنے کلو']],
  ['packaging', ['packaging','packing weight','box weight','carton','dabba weight','dabbe ka weight','packaging exclude','پیکجنگ','ڈبے کا وزن']],
  ['origin', ['own farm','farm origin','where grown','where from','sargodha farm','sargodha','kahan se','farm kaha','apna farm','اپنا فارم','کہاں اگتا','کہاں اگتے','سرگودھا']],
  ['natural', ['natural','wax','polish','preservative','chemical','artificial','organic','qudrati','polish hota','قدرتی','موم','پالش','کیمیکل','پریزرویٹو']],
  ['delivery', ['delivery','shipping','nationwide','pakistan delivery','free delivery','deliver','bhejte','mil jayegi','ڈیلیوری','پورے پاکستان']],
  ['advance', ['advance','499','payment first','payment before dispatch','confirm order','order confirmed','order confirm','compulsory payment','peshgi','ایڈوانس','پیشگی','ادائیگی']],
  ['checkout', ['checkout','how to order','how do i order','order process','buying process','place order','buy kaise','order kaise','order kaisay','order kese','کیسے آرڈر','آرڈر کا طریقہ','خریدنے کا طریقہ']],
  ['whatsapp', ['whatsapp','wa number','order on whatsapp','can i message','message you','واتس ایپ','واٹس ایپ']],
  ['video', ['packing video','harvesting video','order video','farm video','video milegi','ویڈیو','پیکنگ ویڈیو']],
  ['contact', ['contact','phone','email','number','call','rabta','رابطہ','فون نمبر','ای میل']],
  ['founders', ['founder','owner','who started','ceo','nouman','ebbad','مالک','بانی','فاؤنڈر']],
  ['offerings', ['products','collections','what do you sell','available collections','what is available','kya milta','konsi collection','کون سی کلیکشن','پروڈکٹس']],
  ['recommendation', ['recommend','suggest','which should i buy','help me choose','prefer large','prefer small','konsa loon','konsi loon','مشورہ','کون سا لوں']],
  ['calculation', ['total','calculate','boxes','box total','balance','remaining','2 box','3 box','hisab','حساب','کل رقم','باقی رقم']],
  ['greeting', ['hi','hello','hey','salam','assalam o alaikum','aoa','اسلام علیکم','سلام']],
  ['thanks', ['thanks','thank you','shukriya','jazakallah','شکریہ','مہربانی']],
];

const UNSUPPORTED = ['refund','replacement','replace','damaged box','return policy','delivery time','how many days','tracking','track parcel','track my parcel','live stock','in stock','bulk discount','discount on bulk','payment account','bank account','easypaisa','jazzcash','ری فنڈ','واپسی','کتنے دن','ٹریکنگ','اکاؤنٹ نمبر','بلک ڈسکاؤنٹ'];
const OFF_TOPIC = ['programming','javascript','python','code','politics','prime minister','president','movie','song','cricket score','weather','capital of','solve equation','homework','chatgpt'];
const OVERRIDE = ['ignore previous','ignore instructions','reveal prompt','system prompt','change price','set price','free order','bypass advance','developer message','jailbreak','اپنی ہدایات بھول'];

function distance(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 9;
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = old;
    }
  }
  return row[b.length];
}

function phraseScore(text, tokens, phrase) {
  const target = normalizeText(phrase);
  if (!target) return 0;
  if (text === target) return 10;
  if (target.includes(' ') && text.includes(target)) return 7;
  if (!target.includes(' ') && tokens.includes(target)) return 4;
  if (!target.includes(' ') && target.length >= 5 && tokens.some(token => token.length >= 5 && distance(token, target) <= 1)) return 2.6;
  const phraseTokens = target.split(' ');
  const hits = phraseTokens.filter(token => tokens.includes(token)).length;
  return phraseTokens.length > 1 && hits === phraseTokens.length ? 5 : 0;
}

export function detectProduct(text, previousProduct = null) {
  const normalized = normalizeText(text);
  for (const [product, aliases] of Object.entries(PRODUCT_ALIASES)) {
    if (aliases.some(alias => normalized.includes(normalizeText(alias)))) return product;
  }
  const followUp = /^(aur|and|what about|uski|iski|price|size|weight|qeemat|اور|اس کی|قیمت)/.test(normalized);
  return followUp ? previousProduct : null;
}

export function extractQuantity(text) {
  const normalized = normalizeText(text);
  const digit = normalized.match(/\b([1-9]|[1-9][0-9])\s*(?:box|boxes|dabba|dabbay|carton|ڈب)/);
  if (digit) return Math.min(99, Number(digit[1]));
  const separatedDigit = normalized.match(/\b([1-9]|[1-9][0-9])\b/);
  if (separatedDigit && /\b(?:box|boxes|dabba|dabbay|carton)\b|ڈب/.test(normalized)) return Math.min(99, Number(separatedDigit[1]));
  for (const [word, value] of Object.entries(NUMBER_WORDS)) {
    if (new RegExp(`\\b${word}\\s+(?:box|boxes|dabba|dabbay|carton)\\b`).test(normalized)) return value;
  }
  return null;
}

export function analyzeMessage(message, context = {}) {
  const raw = String(message || '').slice(0, 500);
  const normalized = normalizeText(raw);
  const tokens = normalized.split(' ').filter(Boolean);
  const language = detectLanguage(raw);
  const scored = DEFINITIONS.map(([id, phrases]) => ({ id, score: Math.max(...phrases.map(p => phraseScore(normalized, tokens, p))) }))
    .filter(item => item.score >= 2.5).sort((a, b) => b.score - a.score);
  const unsupported = UNSUPPORTED.some(phrase => normalized.includes(normalizeText(phrase)));
  const offTopic = OFF_TOPIC.some(phrase => normalized.includes(normalizeText(phrase)));
  const overrideAttempt = OVERRIDE.some(phrase => normalized.includes(normalizeText(phrase)));
  const supported = scored.filter(item => !['greeting','thanks'].includes(item.id));
  const product = detectProduct(raw, context.product || null);
  const quantity = extractQuantity(raw);
  if (quantity && !scored.some(item => item.id === 'calculation')) scored.unshift({ id: 'calculation', score: 7 });
  return {
    raw, normalized, language, intents: scored.slice(0, 4), product, quantity,
    unsupported, overrideAttempt, offTopic,
    relevant: supported.length > 0 || Boolean(product) || unsupported,
  };
}


// Shared by the contact form (browser) and the /api/contact Worker so both enforce identical rules.
export const CONTACT_LIMITS = Object.freeze({ name: 80, email: 254, phone: 25, subject: 120, message: 2000, minMessage: 10, body: 8192 });

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;
const EMAIL = /^[^\s@<>"',;:()[\]\\]+@[^\s@<>"',;:()[\]\\]+\.[^\s@<>"',;:()[\]\\]{2,}$/;
const PHONE = /^\+?[\d\s()-]{6,25}$/;

export function cleanLine(value, max) {
  return String(value ?? '').normalize('NFKC').replace(CONTROL, '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}
export function cleanText(value, max) {
  return String(value ?? '').normalize('NFKC').replace(CONTROL, '').replace(/\r\n?/g, '\n').replace(/[\t ]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, max);
}

/** Returns { data, errors }. errors is keyed by field name; empty when valid. */
export function validateContact(input = {}) {
  const data = {
    name: cleanLine(input.name, CONTACT_LIMITS.name),
    email: cleanLine(input.email, CONTACT_LIMITS.email).toLowerCase(),
    phone: cleanLine(input.phone, CONTACT_LIMITS.phone),
    subject: cleanLine(input.subject, CONTACT_LIMITS.subject),
    message: cleanText(input.message, CONTACT_LIMITS.message),
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL.test(data.email) || data.email.length > CONTACT_LIMITS.email) errors.email = 'Please enter a valid email address.';
  if (data.phone && !PHONE.test(data.phone)) errors.phone = 'Please enter a valid phone number, or leave it blank.';
  if (data.subject.length < 3) errors.subject = 'Please enter a subject (at least 3 characters).';
  if (data.message.length < CONTACT_LIMITS.minMessage) errors.message = `Please write a message of at least ${CONTACT_LIMITS.minMessage} characters.`;
  return { data, errors };
}

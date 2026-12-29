'use client';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { CONTACT_LIMITS, validateContact } from '@/lib/contactRules';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import Icon from './Icons';
import styles from './ContactPage.module.css';

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';
const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', website: '' };

export default function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [notice, setNotice] = useState('');
  const [token, setToken] = useState('');
  const widgetRef = useRef(null);
  const widgetId = useRef(null);
  const errorSummary = useRef(null);

  const renderWidget = useCallback(() => {
    if (!SITE_KEY || !widgetRef.current || !window.turnstile || widgetId.current !== null) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: SITE_KEY, theme: 'dark', action: 'contact',
      callback: value => setToken(value),
      'expired-callback': () => setToken(''),
      'error-callback': () => setToken(''),
    });
  }, []);

  useEffect(() => {
    if (!SITE_KEY) return undefined;
    if (window.turnstile) { renderWidget(); return undefined; }
    window.__onTurnstileReady = renderWidget;
    let script = document.querySelector('script[data-turnstile]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__onTurnstileReady';
      script.async = true; script.defer = true; script.dataset.turnstile = 'true';
      document.head.appendChild(script);
    }
    return () => { if (window.turnstile && widgetId.current !== null) { window.turnstile.remove(widgetId.current); widgetId.current = null; } };
  }, [renderWidget]);

  const resetWidget = () => { setToken(''); if (window.turnstile && widgetId.current !== null) window.turnstile.reset(widgetId.current); };
  const update = field => event => {
    setValues(current => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }));
  };

  const submit = async event => {
    event.preventDefault();
    if (status === 'sending') return;
    const { data, errors: found } = validateContact(values);
    if (Object.keys(found).length) {
      setErrors(found); setStatus('error'); setNotice('Please check the highlighted fields.');
      window.setTimeout(() => document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus(), 0);
      return;
    }
    if (!token) { setErrors({}); setStatus('error'); setNotice('Please complete the security check below, then send again.'); return; }
    setErrors({}); setNotice(''); setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, website: values.website, turnstileToken: token }),
      });
      let result = null;
      try { result = await response.json(); } catch { /* not JSON */ }
      if (response.ok && result?.ok === true) { setStatus('sent'); setValues(EMPTY); return; }
      if (result?.errors) setErrors(result.errors);
      setNotice(result?.error || 'We could not send your message. Please email us or message us on WhatsApp.');
      setStatus('error'); resetWidget();
    } catch {
      setNotice('Network problem. Please check your connection and try again, or email us or message us on WhatsApp.');
      setStatus('error'); resetWidget();
    }
  };

  const whatsapp = getWhatsAppOrderUrl('Assalam o Alaikum! I have a question about Mr. Kinoow.');

  if (status === 'sent') return <div className={styles.success} role="status" aria-live="polite">
    <span className={styles.successIcon} aria-hidden="true"><Icon name="check" size={26} /></span>
    <h2>Thank you. Your message has been sent.</h2>
    <p>We have received your message and will reply by email. For anything about an existing order, WhatsApp is usually the quickest way to reach us.</p>
    <div className={styles.successActions}>
      <button type="button" className="btn btn-outline" onClick={() => { setStatus('idle'); resetWidget(); }}>Send another message</button>
      {whatsapp && <a className="btn btn-solid" href={whatsapp} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>}
    </div>
  </div>;

  if (!SITE_KEY) return <div className={styles.unavailable} role="status">
    <h2>Our contact form is being set up.</h2>
    <p>Please email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or message us on WhatsApp for now.</p>
  </div>;

  const field = (name, label, props = {}, hint) => {
    const id = `${uid}-${name}`;
    const describedBy = [errors[name] && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
    const Tag = props.as || 'input';
    const { as, optional, ...rest } = props;
    return <div className={`${styles.field} ${errors[name] ? styles.invalid : ''}`}>
      <label htmlFor={id}>{label}{optional ? <span className={styles.optional}> (optional)</span> : <span className={styles.req} aria-hidden="true"> *</span>}</label>
      <Tag id={id} name={name} value={values[name]} onChange={update(name)} aria-invalid={errors[name] ? 'true' : undefined} aria-describedby={describedBy} aria-required={optional ? undefined : 'true'} {...rest} />
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {errors[name] && <span className={styles.error} id={`${id}-error`}>{errors[name]}</span>}
    </div>;
  };

  return <form className={styles.form} onSubmit={submit} noValidate aria-label="Contact Mr. Kinoow">
    {status === 'error' && notice && <div className={styles.alert} role="alert" ref={errorSummary}>{notice}</div>}
    <div className={styles.row}>
      {field('name', 'Full name', { type: 'text', autoComplete: 'name', maxLength: CONTACT_LIMITS.name })}
      {field('email', 'Email address', { type: 'email', autoComplete: 'email', inputMode: 'email', maxLength: CONTACT_LIMITS.email })}
    </div>
    <div className={styles.row}>
      {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', maxLength: CONTACT_LIMITS.phone, optional: true })}
      {field('subject', 'Subject', { type: 'text', maxLength: CONTACT_LIMITS.subject })}
    </div>
    {field('message', 'Message', { as: 'textarea', rows: 6, maxLength: CONTACT_LIMITS.message }, `${values.message.length}/${CONTACT_LIMITS.message}`)}
    <div className={styles.trap} aria-hidden="true"><label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} /></label></div>
    <div className={styles.turnstile} ref={widgetRef} />
    <button className={`btn btn-solid ${styles.submit}`} type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
      {status === 'sending' ? <><span className={styles.spinner} aria-hidden="true" /> Sending…</> : <>Send message <Icon name="arrow" size={18} /></>}
    </button>
    <p className={styles.fine}>Your details are used only to reply to you. See our <Link href="/privacy#contact-form">privacy policy</Link>.</p>
  </form>;
}

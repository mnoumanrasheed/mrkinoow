'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import { generateConciergeResponse, getWelcomeMessage } from '@/lib/chatbot/responseEngine';
import styles from './KinoowConcierge.module.css';

const INITIAL_SUGGESTIONS = ['View prices', 'Compare collections', 'How does delivery work?'];
const MAX_MESSAGES = 24;

function initialMessages() {
  return [{ id: 'welcome', role: 'assistant', text: getWelcomeMessage(), suggestions: INITIAL_SUGGESTIONS }];
}

function MessageText({ text }) {
  return <>{String(text).replaceAll('*', '').split('\n').map((line, index) => <span className={styles.line} key={`${line}-${index}`}>{line}</span>)}</>;
}

function safeAction(action) {
  const label = String(action?.label || '').trim().slice(0, 60);
  const href = String(action?.href || '');
  if (!label) return null;
  if (action?.external) {
    try {
      const url = new URL(href);
      const trustedPhone = String(siteConfig.whatsapp || '').replace(/\D/g, '');
      return url.protocol === 'https:' && url.hostname === 'wa.me' && url.pathname === `/${trustedPhone}`
        ? { label, href: url.toString(), external: true }
        : null;
    } catch { return null; }
  }
  const internal = href.match(/^\/(oranges|our-story(?:#founders)?|products\/([a-z0-9-]+))$/);
  if (!internal || (internal[2] && !siteConfig.products.some(product => product.id === internal[2]))) return null;
  return { label, href, external: false };
}

export default function KinoowConcierge() {
  const panelId = useId();
  const [view, setView] = useState('closed');
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [context, setContext] = useState({});
  const inputRef = useRef(null);
  const endRef = useRef(null);

  const open = view === 'open';
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    endRef.current?.scrollIntoView({ block: 'nearest' });
    const onKeyDown = event => { if (event.key === 'Escape') setView('closed'); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, messages.length]);

  const clearConversation = () => {
    setMessages(initialMessages());
    setContext({});
    setInput('');
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const send = value => {
    const safeText = String(value || '').trim().slice(0, 400);
    if (!safeText) return;
    const response = generateConciergeResponse(safeText, context);
    const stamp = Date.now();
    setMessages(current => [...current, { id: `u-${stamp}`, role: 'user', text: safeText }, { id: `a-${stamp}`, role: 'assistant', ...response }].slice(-MAX_MESSAGES));
    setContext(response.context || context);
    setInput('');
  };

  const submit = event => { event.preventDefault(); send(input); };

  if (view === 'closed') return <button className={styles.launcher} type="button" aria-expanded="false" aria-controls={panelId} onClick={() => setView('open')}>
    <span className={styles.launcherMark}><img src="/images/brand/mr-kinoow-mark.webp" alt="" width="46" height="46" /></span>
    <span><strong>Ask Mr. Kinoow</strong><small>Concierge</small></span>
  </button>;

  if (view === 'minimized') return <div className={styles.minimized}>
    <button type="button" onClick={() => setView('open')}><img src="/images/brand/mr-kinoow-mark.webp" alt="" width="36" height="36" /><span><strong>Mr. Kinoow Concierge</strong><small>Continue conversation</small></span></button>
    <button className={styles.miniClose} type="button" aria-label="Close concierge" onClick={() => setView('closed')}><Icon name="close" size={17} /></button>
  </div>;

  return <section id={panelId} className={styles.panel} role="dialog" aria-label="Mr. Kinoow Concierge" aria-live="polite">
    <header className={styles.header}>
      <div className={styles.identity}>
        <img src="/images/brand/mr-kinoow-mark.webp" alt="" width="44" height="44" />
        <span><small>MR. KINOOW</small><strong>Orchard Concierge</strong></span>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={clearConversation} aria-label="Clear conversation">Clear</button>
        <button type="button" onClick={() => setView('minimized')} aria-label="Minimize concierge"><Icon name="minus" size={17} /></button>
        <button type="button" onClick={() => setView('closed')} aria-label="Close concierge"><Icon name="close" size={17} /></button>
      </div>
    </header>

    <div className={styles.status}><span aria-hidden="true" /> Product guidance · Orders · Delivery</div>

    <div className={styles.messages} aria-label="Conversation">
      {messages.map(message => <article className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`} key={message.id}>
        <div className={styles.bubble}><MessageText text={message.text} /></div>
        {message.actions?.map(safeAction).filter(Boolean).length > 0 && <div className={styles.actions}>
          {message.actions.map(safeAction).filter(Boolean).map(action => action.external
            ? <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer">{action.label}</a>
            : <Link key={action.label} href={action.href}>{action.label}</Link>)}
        </div>}
        {message.role === 'assistant' && message.suggestions?.length > 0 && message.id === messages[messages.length - 1]?.id && <div className={styles.suggestions}>
          {message.suggestions.slice(0, 3).map(suggestion => <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}
        </div>}
      </article>)}
      <div ref={endRef} />
    </div>

    <form className={styles.composer} onSubmit={submit}>
      <label className="sr-only" htmlFor={`${panelId}-input`}>Ask about Mr. Kinoow</label>
      <input ref={inputRef} id={`${panelId}-input`} value={input} onChange={event => setInput(event.target.value)} maxLength={400} autoComplete="off" placeholder="Ask about price, delivery or an order…" />
      <button type="submit" disabled={!input.trim()} aria-label="Send message"><Icon name="arrow" size={18} /></button>
    </form>
    <footer className={styles.footer}>
      <span>Information only · Payments are not processed here</span>
      <a href={getWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={14} /> Human support</a>
    </footer>
  </section>;
}


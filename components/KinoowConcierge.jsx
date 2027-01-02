'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icons';
import ConciergeMark from './ConciergeMark';
import useDraggable from './useDraggable';
import { getWhatsAppOrderUrl, siteConfig } from '@/lib/siteConfig';
import { generateConciergeResponse, getWelcomeMessage } from '@/lib/chatbot/responseEngine';
import styles from './KinoowConcierge.module.css';

const INITIAL_SUGGESTIONS = ['View prices', 'Compare collections', 'How does delivery work?'];
const MAX_MESSAGES = 24;
const NUDGE_DELAY = 10000;
const NUDGE_KEY = 'mrkinoow-concierge-nudge';

function initialMessages() {
  return [{ id: 'welcome', role: 'assistant', text: `Hi, I'm the Mr. Kinoow AI assistant. ${getWelcomeMessage()} You can type your question in English, Roman Urdu or Urdu.`, suggestions: INITIAL_SUGGESTIONS }];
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

const WA_MESSAGE = 'Assalam o Alaikum! I would like to order Mr. Kinoow kinnow.';

export default function KinoowConcierge() {
  const panelId = useId();
  const chatDrag = useDraggable('mrkinoow-fab-chat');
  const waDrag = useDraggable('mrkinoow-fab-whatsapp');
  const waUrl = getWhatsAppOrderUrl(WA_MESSAGE);
  const whatsappFab = waUrl ? <a {...waDrag.bind} className={`${styles.waFab} ${waDrag.dragging ? styles.dragging : ''}`} href={waUrl} target="_blank" rel="noopener noreferrer" aria-label="Order on WhatsApp" title="Order on WhatsApp"><Icon name="whatsapp" size={28} /></a> : null;
  const [view, setView] = useState('closed');
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [context, setContext] = useState({});
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const [pending, setPending] = useState(0);
  const timers = useRef(new Set());
  const lastId = messages[messages.length - 1]?.id;

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const open = view === 'open';
  const [nudge, setNudge] = useState(false);

  // After 10 quiet seconds, invite the visitor to chat. Shown once per visit.
  useEffect(() => {
    if (view !== 'closed') return;
    try { if (sessionStorage.getItem(NUDGE_KEY)) return; } catch {}
    const activity = ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'];
    let timer;
    const stop = () => {
      window.clearTimeout(timer);
      activity.forEach(name => window.removeEventListener(name, restart));
    };
    const show = () => {
      stop();
      setNudge(true);
      try { sessionStorage.setItem(NUDGE_KEY, '1'); } catch {}
    };
    function restart() {
      window.clearTimeout(timer);
      timer = window.setTimeout(show, NUDGE_DELAY);
    }
    activity.forEach(name => window.addEventListener(name, restart, { passive: true }));
    restart();
    return stop;
  }, [view]);

  // The invitation tucks itself away so it does not keep covering the page.
  useEffect(() => {
    if (!nudge) return;
    const timer = window.setTimeout(() => setNudge(false), 12000);
    return () => window.clearTimeout(timer);
  }, [nudge]);

  const openChat = () => {
    setNudge(false);
    try { sessionStorage.setItem(NUDGE_KEY, '1'); } catch {}
    setView('open');
  };
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    endRef.current?.scrollIntoView({ block: 'nearest' });
    const onKeyDown = event => { if (event.key === 'Escape') setView('closed'); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, lastId, pending]);

  const clearConversation = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current.clear();
    setPending(0);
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
    setMessages(current => [...current, { id: `u-${stamp}`, role: 'user', text: safeText }].slice(-MAX_MESSAGES));
    // A short "typing" pause before the reply appears.
    setPending(count => count + 1);
    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      setPending(count => count - 1);
      setMessages(current => [...current, { id: `a-${stamp}`, role: 'assistant', ...response }].slice(-MAX_MESSAGES));
    }, 360);
    timers.current.add(timer);
    setContext(response.context || context);
    setInput('');
  };

  const submit = event => { event.preventDefault(); send(input); };

  if (view === 'closed') return <>
    {nudge && !chatDrag.shifted && <aside className={styles.nudge} aria-label="Message from the concierge">
      <button type="button" className={styles.nudgeClose} aria-label="Dismiss message" onClick={() => setNudge(false)}><Icon name="close" size={14} /></button>
      <button type="button" className={styles.nudgeBody} onClick={openChat}>
        <small>MR. KINOOW AI ASSISTANT</small>
        <strong>Looking for the perfect box?</strong>
        <span>I can share prices, help you pick a size, or explain how to order.</span>
        <em>Chat with me <Icon name="arrow" size={13} /></em>
      </button>
    </aside>}
    <button {...chatDrag.bind} className={`${styles.launcher} ${chatDrag.dragging ? styles.dragging : ''}`} type="button" aria-expanded="false" aria-controls={panelId} aria-label="Chat with the Mr. Kinoow AI assistant" title="Chat with our AI assistant" onClick={openChat}>
    <span className={styles.launcherMark}><ConciergeMark size={52} /><i aria-hidden="true" /><b className={styles.aiTag}>AI</b></span>
  </button>
  {whatsappFab}
  </>;

  if (view === 'minimized') return <><div className={styles.minimized}>
    <button type="button" onClick={() => setView('open')}><ConciergeMark size={36} /><span><strong>Mr. Kinoow AI Assistant</strong><small>Continue conversation</small></span></button>
    <button className={styles.miniClose} type="button" aria-label="Close concierge" onClick={() => setView('closed')}><Icon name="close" size={17} /></button>
  </div>{whatsappFab}</>;

  return <section id={panelId} className={styles.panel} role="dialog" aria-label="Mr. Kinoow AI Assistant" aria-live="polite">
    <header className={styles.header}>
      <div className={styles.identity}>
        <span className={styles.logoRing}><ConciergeMark size={48} /><i aria-hidden="true" /></span>
        <span><small>MR. KINOOW</small><strong>AI Assistant <b className={styles.aiBadge}>AI</b></strong><em className={styles.online}>Online now</em></span>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={clearConversation} aria-label="Clear conversation">Clear</button>
        <button type="button" onClick={() => setView('minimized')} aria-label="Minimize concierge"><Icon name="minus" size={17} /></button>
        <button type="button" onClick={() => setView('closed')} aria-label="Close concierge"><Icon name="close" size={17} /></button>
      </div>
    </header>

    <div className={styles.status}><span aria-hidden="true" /> Prices · Orders · Delivery · Roman Urdu</div>

    <div className={styles.messages} aria-label="Conversation">
      {messages.map(message => <article className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`} key={message.id}>
        <div className={styles.row}>
          {message.role === 'assistant' && <ConciergeMark size={28} className={styles.avatar} />}
          <div className={styles.bubble}><MessageText text={message.text} /></div>
        </div>
        {message.actions?.map(safeAction).filter(Boolean).length > 0 && <div className={styles.actions}>
          {message.actions.map(safeAction).filter(Boolean).map(action => action.external
            ? <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer">{action.label}</a>
            : <Link key={action.label} href={action.href}>{action.label}</Link>)}
        </div>}
        {message.role === 'assistant' && message.suggestions?.length > 0 && message.id === messages[messages.length - 1]?.id && <div className={styles.suggestions}>
          {message.suggestions.slice(0, 3).map(suggestion => <button type="button" key={suggestion} onClick={() => send(suggestion)}>{suggestion}</button>)}
        </div>}
      </article>)}
      {pending > 0 && <div className={styles.typingRow}><ConciergeMark size={28} className={styles.avatar} /><div className={styles.typing} role="status" aria-label="Concierge is typing"><i /><i /><i /></div></div>}
      <div ref={endRef} />
    </div>

    <form className={styles.composer} onSubmit={submit}>
      <label className="sr-only" htmlFor={`${panelId}-input`}>Ask about Mr. Kinoow</label>
      <input ref={inputRef} id={`${panelId}-input`} value={input} onChange={event => setInput(event.target.value)} maxLength={400} autoComplete="off" placeholder="Type your question to the AI assistant…" />
      <button type="submit" disabled={!input.trim()} aria-label="Send message"><Icon name="arrow" size={18} /></button>
    </form>
    <footer className={styles.footer}>
      <span>You are chatting with an AI assistant · Payments are not processed here</span>
      <a href={getWhatsAppOrderUrl()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={14} /> Human support</a>
    </footer>
  </section>;
}


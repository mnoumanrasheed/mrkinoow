'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';
import {
  CUSTOMER_FIELD_LIMITS,
  MAX_ORDER_QUANTITY,
  formatPrice,
  generateWhatsAppOrderMessage,
  getWhatsAppOrderUrl,
  normalizeCustomerDetails,
  siteConfig,
} from '@/lib/siteConfig';

const emptyCustomer = { fullName: '', phone: '', city: '', address: '', notes: '' };

function createOrderId() {
  const now = new Date();
  const date = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('');
  const bytes = new Uint8Array(3);
  globalThis.crypto?.getRandomValues?.(bytes);
  const suffix = Array.from(bytes, byte => byte.toString(36).padStart(2, '0')).join('').slice(0, 6).toUpperCase();
  return `MK-${date}-${suffix || 'ORDER'}`;
}

export default function CartDrawer({ open, setOpen, cart, setCart }) {
  const [step, setStep] = useState('bag');
  const [customer, setCustomer] = useState(emptyCustomer);
  const [invoiceId, setInvoiceId] = useState('');
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);

  const entries = siteConfig.products.filter(p => cart[p.id] > 0).map(p => ({ ...p, qty: cart[p.id] }));
  const total = entries.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = entries.reduce((sum, item) => sum + item.qty, 0);
  const advancePayment = siteConfig.checkout.advancePayment;
  const remainingBalance = Math.max(0, total - advancePayment);
  const savings = entries.reduce((sum, item) => sum + Math.max(0, (item.compareAtPrice || item.price) - item.price) * item.qty, 0);
  const orderText = generateWhatsAppOrderMessage(entries, total, { customer, orderId: invoiceId });
  const whatsappUrl = getWhatsAppOrderUrl(orderText);

  useEffect(() => {
    if (!open) return;
    setStep('bag');
    previousFocusRef.current = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, setOpen]);

  useEffect(() => {
    if (!count && step !== 'bag') setStep('bag');
  }, [count, step]);

  const setQty = (id, value) => {
    if (!siteConfig.products.some(product => product.id === id)) return;
    const quantity = Number.isInteger(value) ? Math.min(MAX_ORDER_QUANTITY, Math.max(0, value)) : 0;
    setCart(previous => ({ ...previous, [id]: quantity }));
  };
  const updateCustomer = event => {
    const { name, value } = event.target;
    if (!(name in CUSTOMER_FIELD_LIMITS)) return;
    setCustomer(current => ({ ...current, [name]: value.slice(0, CUSTOMER_FIELD_LIMITS[name]) }));
  };

  const createBill = event => {
    event.preventDefault();
    const normalized = normalizeCustomerDetails(customer);
    if (!normalized.fullName || normalized.phone.length < 7 || !normalized.city || !normalized.address) return;
    setCustomer(normalized);
    setInvoiceId(createOrderId());
    setStep('bill');
  };

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy your order summary:', orderText);
    }
  };

  const title = step === 'details' ? 'Delivery details' : step === 'bill' ? 'Order preview' : 'Your harvest';

  return <>
    {open && <button className="cart-overlay" type="button" aria-label="Close shopping bag" onClick={() => setOpen(false)} />}
    <aside className={`cart-drawer cart-step-${step} ${open ? 'drawer-open' : ''}`} role="dialog" aria-modal={open} aria-hidden={!open} aria-label="Order checkout" inert={!open ? true : undefined}>
      <div className="cart-heading">
        <div><span className="eyebrow">MR. KINOOW CONCIERGE</span><h2>{title} <em>{step === 'bag' ? `(${count})` : ''}</em></h2></div>
        <button ref={closeRef} className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close checkout"><Icon name="close" /></button>
      </div>

      {count > 0 && <div className="cart-progress" aria-label="Checkout progress">
        {[["bag", "Selection"], ["details", "Delivery"], ["bill", "Summary"]].map(([key, label], index) => {
          const currentIndex = ['bag', 'details', 'bill'].indexOf(step);
          return <div className={`${key === step ? 'active' : ''} ${index < currentIndex ? 'complete' : ''}`} key={key}><span>{index < currentIndex ? <Icon name="check" size={12} /> : index + 1}</span><b>{label}</b></div>;
        })}
      </div>}

      <div className="cart-content">
        {!count ? <div className="cart-empty">
          <Icon name="shopping" size={40} /><h3>Your harvest bag is empty.</h3><p>Select a box from our Sargodha orchard to begin your order.</p>
          <button className="btn btn-solid" type="button" onClick={() => { setOpen(false); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore Collection</button>
        </div> : step === 'bag' ? <>
          <div className="cart-products">{entries.map(item => <article className="cart-item" key={item.id}>
            <div className="cart-item-thumb"><img src={item.image} alt="" width="120" height="100" loading="lazy" decoding="async" /></div>
            <div className="cart-item-meta">
              <span className="cart-item-kicker">{item.weight} NET FRUIT</span>
              <h3>{item.title}</h3>
              <div className="cart-line-price">
                {item.compareAtPrice > item.price && <del>{formatPrice(item.compareAtPrice)}</del>}
                <span>{formatPrice(item.price)} / box</span>
              </div>
              <div className="stepper" aria-label={`Quantity for ${item.title}`}>
                <button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label={`Remove one ${item.weightLabel}`}><Icon name="minus" size={14} /></button>
                <span aria-live="polite">{item.qty}</span>
                <button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label={`Add one ${item.weightLabel}`}><Icon name="plus" size={14} /></button>
              </div>
            </div>
            <strong>{formatPrice(item.price * item.qty)}</strong>
          </article>)}</div>
          <div className="cart-perks">
            <span><Icon name="truck" size={14} /> Free nationwide delivery</span>
            <span><Icon name="check" size={13} /> Harvest &amp; packing video</span>
          </div>
        </> : step === 'details' ? <form className="checkout-form" id="checkout-details" onSubmit={createBill}>
          <p className="checkout-lead">Enter recipient details for your orchard dispatch slip.</p>
          <label><span>Full Name</span><input name="fullName" value={customer.fullName} onChange={updateCustomer} autoComplete="name" placeholder="Recipient's full name" maxLength={CUSTOMER_FIELD_LIMITS.fullName} required /></label>
          <div className="checkout-fields-row">
            <label><span>Phone Number</span><input name="phone" type="tel" value={customer.phone} onChange={updateCustomer} autoComplete="tel" inputMode="tel" placeholder="03XX XXXXXXX" minLength="7" maxLength={CUSTOMER_FIELD_LIMITS.phone} pattern="[+0-9 ()-]{7,20}" required /></label>
            <label><span>City</span><input name="city" value={customer.city} onChange={updateCustomer} autoComplete="address-level2" placeholder="e.g. Lahore" maxLength={CUSTOMER_FIELD_LIMITS.city} required /></label>
          </div>
          <label><span>Delivery Address</span><textarea name="address" value={customer.address} onChange={updateCustomer} autoComplete="street-address" placeholder="House, street, area &amp; nearby landmark" rows="3" maxLength={CUSTOMER_FIELD_LIMITS.address} required /></label>
          <label><span>Order Note <small>Optional</small></span><textarea name="notes" value={customer.notes} onChange={updateCustomer} placeholder="Gift note or delivery instruction" rows="2" maxLength={CUSTOMER_FIELD_LIMITS.notes} /></label>
          <div className="checkout-privacy"><Icon name="check" size={13} /><span>Details are formatted into your private WhatsApp order — nothing is stored online.</span></div>
        </form> : <div className="order-bill">
          <div className="bill-head">
            <div><small>DISPATCH REFERENCE</small><strong>{invoiceId}</strong></div>
            <span className="bill-badge">Advance {formatPrice(advancePayment)}</span>
          </div>
          <div className="bill-customer">
            <small>RECIPIENT</small>
            <strong>{customer.fullName}</strong>
            <span>{customer.phone} · {customer.city}</span>
            <p>{customer.address}</p>
            {customer.notes && <em>“{customer.notes}”</em>}
          </div>
          <div className="bill-lines">{entries.map(item => <div key={item.id}><span><b>{item.qty} ×</b> {item.title}<small>{item.weight} net · {formatPrice(item.price)} each</small></span><strong>{formatPrice(item.price * item.qty)}</strong></div>)}</div>
          <div className="bill-totals">
            <div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
            <div><span>Nationwide delivery</span><strong>Complimentary</strong></div>
            {savings > 0 && <div className="bill-savings"><span>Seasonal saving</span><strong>−{formatPrice(savings)}</strong></div>}
            <div className="bill-grand-total"><span>Order Total</span><strong>{formatPrice(total)}</strong></div>
            <div className="bill-split">
              <div><small>ADVANCE DUE NOW</small><strong>{formatPrice(advancePayment)}</strong></div>
              <div><small>BALANCE ON DELIVERY</small><strong>{formatPrice(remainingBalance)}</strong></div>
            </div>
          </div>
          <p className="bill-note">{siteConfig.checkout.confirmationPolicy} This browser-generated summary is an unverified order request; the merchant must verify products, quantities, prices and payment.</p>
        </div>}
      </div>

      {count > 0 && <div className="cart-bottom">
        {step === 'bag' && <>
          <div className="cart-summary-rows">
            {savings > 0 && <div className="cart-saving-row"><span>Seasonal saving</span><strong>You save {formatPrice(Math.floor(savings / 100) * 100)}</strong></div>}
            <div className="total-row"><span>Order total</span><strong>{formatPrice(total)}</strong></div>
            <div className="cart-advance-line"><span>Fixed order advance: <strong>{formatPrice(advancePayment)}</strong></span><span>Balance: {formatPrice(remainingBalance)}</span></div>
          </div>
          <button className="btn btn-solid checkout-btn" type="button" onClick={() => setStep('details')}>Continue to Delivery <Icon name="arrow" size={16} /></button>
        </>}
        {step === 'details' && <div className="checkout-footer-actions"><button className="cart-back-button" type="button" onClick={() => setStep('bag')}>← Back to bag</button><button className="btn btn-solid checkout-btn" type="submit" form="checkout-details">Review Order <Icon name="arrow" size={16} /></button></div>}
        {step === 'bill' && <>{whatsappUrl ? <a className="btn btn-solid checkout-btn whatsapp-checkout" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={17} /> Send Order on WhatsApp</a> : <button className="btn btn-solid checkout-btn" type="button" onClick={copyOrder}>Copy order bill</button>}<div className="bill-footer-links"><button type="button" onClick={() => setStep('details')}>Edit details</button><button type="button" onClick={copyOrder}><Icon name={copied ? 'check' : 'copy'} size={13} /> {copied ? 'Copied' : 'Copy slip'}</button></div></>}
      </div>}
    </aside>
  </>;
}

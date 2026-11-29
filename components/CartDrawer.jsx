'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icons';
import { siteConfig, formatPrice, generateWhatsAppOrderMessage } from '@/lib/siteConfig';

const emptyCustomer = { fullName: '', phone: '', city: '', address: '', notes: '' };

function createOrderId() {
  const now = new Date();
  const date = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('');
  return `MK-${date}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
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
  const advancePayment = siteConfig.checkout.advancePayment;
  const remainingBalance = Math.max(0, total - advancePayment);
  const savings = entries.reduce((sum, item) => sum + Math.max(0, (item.compareAtPrice || item.price) - item.price) * item.qty, 0);
  const count = entries.reduce((sum, item) => sum + item.qty, 0);
  const orderText = generateWhatsAppOrderMessage(entries, total, { customer, orderId: invoiceId });
  const phone = (siteConfig.whatsapp || '').replace(/\D/g, '');
  const whatsappUrl = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(orderText)}` : '';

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

  const setQty = (id, value) => setCart(previous => ({ ...previous, [id]: Math.min(99, Math.max(0, value)) }));
  const updateCustomer = event => setCustomer(current => ({ ...current, [event.target.name]: event.target.value }));

  const createBill = event => {
    event.preventDefault();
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

  const title = step === 'details' ? 'Delivery details' : step === 'bill' ? 'Your order bill' : 'Shopping bag';

  return <>
    {open && <button className="cart-overlay" type="button" aria-label="Close shopping bag" onClick={() => setOpen(false)} />}
    <aside className={`cart-drawer ${open ? 'drawer-open' : ''}`} role="dialog" aria-modal={open} aria-hidden={!open} aria-label="Order checkout" inert={!open ? true : undefined}>
      <div className="cart-heading">
        <div><span className="eyebrow">MR. KINOOW CONCIERGE</span><h2>{title} <em>{step === 'bag' ? `(${count})` : ''}</em></h2></div>
        <button ref={closeRef} className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close checkout"><Icon name="close" /></button>
      </div>

      {count > 0 && <div className="cart-progress" aria-label="Checkout progress">
        {[["bag", "Bag"], ["details", "Details"], ["bill", "Bill"]].map(([key, label], index) => {
          const currentIndex = ['bag', 'details', 'bill'].indexOf(step);
          return <div className={`${key === step ? 'active' : ''} ${index < currentIndex ? 'complete' : ''}`} key={key}><span>{index < currentIndex ? <Icon name="check" size={12} /> : index + 1}</span><b>{label}</b></div>;
        })}
      </div>}

      <div className="cart-content">
        {!count ? <div className="cart-empty">
          <Icon name="shopping" size={44} /><h3>A little empty in here.</h3><p>Discover the taste of sunshine. Your next favourite box is waiting.</p>
          <button className="btn btn-solid" type="button" onClick={() => { setOpen(false); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore the collection</button>
        </div> : step === 'bag' ? <>
          <div className="cart-products">{entries.map(item => <article className="cart-item" key={item.id}>
            <img src={item.image} alt="" width="120" height="100" loading="lazy" decoding="async" />
            <div className="cart-item-meta">
              <span className="cart-item-kicker">{item.weight} NET FRUIT</span><h3>{item.title}</h3>
              <div className="cart-line-price"><del>{formatPrice(item.compareAtPrice)}</del><span>{formatPrice(item.price)} each</span></div>
              <div className="stepper" aria-label={`Quantity for ${item.title}`}><button type="button" onClick={() => setQty(item.id, item.qty - 1)} aria-label={`Remove one ${item.weightLabel}`}><Icon name="minus" size={15} /></button><span aria-live="polite">{item.qty}</span><button type="button" onClick={() => setQty(item.id, item.qty + 1)} aria-label={`Add one ${item.weightLabel}`}><Icon name="plus" size={15} /></button></div>
            </div>
            <strong>{formatPrice(item.price * item.qty)}</strong>
          </article>)}</div>
          <div className="cart-assurance-row"><span><Icon name="truck" size={15} /> Free Pakistan delivery</span><span><Icon name="check" size={14} /> Packing video included</span></div>
          <div className="advance-policy"><span><Icon name="check" size={14} /></span><div><strong>{formatPrice(advancePayment)} advance required</strong><p>Your order is confirmed only after the advance payment is received.</p></div></div>
        </> : step === 'details' ? <form className="checkout-form" id="checkout-details" onSubmit={createBill}>
          <div className="checkout-form-intro"><span className="checkout-secure-mark"><Icon name="check" size={14} /></span><div><h3>Where should we deliver?</h3><p>Enter the recipient details exactly as they should appear on the order.</p></div></div>
          <label><span>Full name</span><input name="fullName" value={customer.fullName} onChange={updateCustomer} autoComplete="name" placeholder="Recipient's full name" required /></label>
          <div className="checkout-fields-row">
            <label><span>Phone number</span><input name="phone" type="tel" value={customer.phone} onChange={updateCustomer} autoComplete="tel" inputMode="tel" placeholder="03XX XXXXXXX" minLength="7" required /></label>
            <label><span>City</span><input name="city" value={customer.city} onChange={updateCustomer} autoComplete="address-level2" placeholder="e.g. Lahore" required /></label>
          </div>
          <label><span>Complete delivery address</span><textarea name="address" value={customer.address} onChange={updateCustomer} autoComplete="street-address" placeholder="House / street / area and nearby landmark" rows="3" required /></label>
          <label><span>Order note <small>Optional</small></span><textarea name="notes" value={customer.notes} onChange={updateCustomer} placeholder="Gift note or delivery instruction" rows="2" /></label>
          <div className="checkout-privacy"><Icon name="check" size={13} /><span>Your details are only added to the WhatsApp order message. Nothing is submitted online.</span></div>
        </form> : <div className="order-bill">
          <div className="bill-status bill-status-pending"><span>!</span><div><small>AWAITING ADVANCE</small><strong>{invoiceId}</strong></div></div>
          <div className="bill-brand"><span>MR. KINOOW</span><small>From our farm to your doorstep</small></div>
          <div className="bill-customer"><small>DELIVER TO</small><strong>{customer.fullName}</strong><span>{customer.phone} · {customer.city}</span><p>{customer.address}</p>{customer.notes && <em>Note: {customer.notes}</em>}</div>
          <div className="bill-lines">{entries.map(item => <div key={item.id}><span><b>{item.qty} ×</b> {item.title}<small>{item.weight} box · {formatPrice(item.price)} each</small></span><strong>{formatPrice(item.price * item.qty)}</strong></div>)}</div>
          <div className="bill-totals">
            <div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><div><span>Nationwide delivery</span><strong>Complimentary</strong></div>
            {savings > 0 && <div className="bill-savings"><span>Your total saving</span><strong>{formatPrice(savings)}</strong></div>}
            <div className="bill-grand-total"><span>Order total</span><strong>{formatPrice(total)}</strong></div>
            <div className="bill-advance"><span>Advance required now</span><strong>{formatPrice(advancePayment)}</strong></div>
            <div><span>Remaining balance</span><strong>{formatPrice(remainingBalance)}</strong></div>
          </div>
          <p className="bill-note">This bill is awaiting confirmation. Your order is confirmed only after the {formatPrice(advancePayment)} advance is received.</p>
        </div>}
      </div>

      {count > 0 && <div className="cart-bottom">
        {step === 'bag' && <><div className="cart-saving-row"><span>Seasonal saving</span><strong>You save {formatPrice(savings)}</strong></div><div className="total-row"><span>Order total</span><strong>{formatPrice(total)}</strong></div><div className="cart-advance-summary"><span>Advance to confirm</span><strong>{formatPrice(advancePayment)}</strong></div><button className="btn btn-solid checkout-btn" type="button" onClick={() => setStep('details')}>Continue to delivery</button><p className="helper-message">Advance payment details will be shared on WhatsApp</p></>}
        {step === 'details' && <div className="checkout-footer-actions"><button className="cart-back-button" type="button" onClick={() => setStep('bag')}>Back to bag</button><button className="btn btn-solid checkout-btn" type="submit" form="checkout-details">Review & create bill</button></div>}
        {step === 'bill' && <>{whatsappUrl ? <a className="btn btn-solid checkout-btn whatsapp-checkout" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> Pay {formatPrice(advancePayment)} via WhatsApp</a> : <button className="btn btn-solid checkout-btn" type="button" onClick={copyOrder}>Copy order bill</button>}<div className="bill-footer-links"><button type="button" onClick={() => setStep('details')}>Edit details</button><button type="button" onClick={copyOrder}><Icon name={copied ? 'check' : 'copy'} size={13} /> {copied ? 'Bill copied' : 'Copy bill'}</button></div></>}
      </div>}
    </aside>
  </>;
}

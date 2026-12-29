'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import Icon from './Icons';
import OrchardJourney from './OrchardJourney';
import CartDrawer from './CartDrawer';
import CollectionShowcase from './CollectionShowcase';
import AnswerSections from './AnswerSections';
import {useStorefrontCart} from './useStorefrontCart';
import {Header,Footer} from './BrandShell';
import {siteConfig} from '@/lib/siteConfig';
import {portraitAttributes} from '@/lib/portraitAssets';
import {homeAnswers} from '@/lib/seoContent';

// Mouse only: the photograph drifts gently against the pointer.
let heroFrame=0;
function handleHeroMove(event){
  if(event.pointerType!=='mouse'||heroFrame)return;
  const el=event.currentTarget,x=event.clientX,y=event.clientY;
  heroFrame=requestAnimationFrame(()=>{
    heroFrame=0;
    const rect=el.getBoundingClientRect();
    el.style.setProperty('--hero-x',((x-rect.left)/rect.width-.5).toFixed(3));
    el.style.setProperty('--hero-y',((y-rect.top)/rect.height-.5).toFixed(3));
  });
}

// Sections that are off screen stop their looping animations, which keeps scrolling light.
function usePauseOffscreen(){
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return;
    const sections=[...document.querySelectorAll('main > section, main > div > section')];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting)entry.target.removeAttribute('data-offscreen');
      else entry.target.setAttribute('data-offscreen','');
    }),{rootMargin:'80px 0px'});
    sections.forEach(section=>observer.observe(section));
    return ()=>{observer.disconnect();sections.forEach(section=>section.removeAttribute('data-offscreen'));};
  },[]);
}

function Hero(){
  return <section className="hero" id="home" onPointerMove={handleHeroMove}>
    <div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
    <img className="hero-background" src="/images/editorial/hero-home.webp" alt="" width="1672" height="941" fetchPriority="high" decoding="async"/>
    <div className="hero-sunbeam" aria-hidden="true"/>
    <div className="hero-light-sweep" aria-hidden="true"/>
    <div className="hero-live-orbit" aria-hidden="true"><i/><b/></div>
    <div className="hero-live-shimmer" aria-hidden="true"/>
    <div className="hero-particles" aria-hidden="true">{Array.from({length:9},(_,i)=><span className="particle" key={i} style={{left:`${52+(i*7)%45}%`,top:`${12+(i*13)%67}%`,animationDelay:`${(i%9)*-.8}s`,animationDuration:`${5.5+(i%5)*.7}s`}}/>)}</div>
    <div className="shell hero-inner"><div className="hero-content">
      <span className="eyebrow hero-eyebrow"><span className="eyebrow-stroke"/>FROM OUR ORCHARDS TO YOUR DOORSTEP</span>
      <h1><span className="hero-title-main">Mr. Kinoow</span><span className="hero-title-italic">Fresh Sargodha kinnow, delivered.</span></h1>
      <p className="hero-description">Buy farm-fresh Royal and Golden kinnow online. 10 KG boxes from our own Sargodha farm, delivered free across Pakistan.</p>
      <div className="hero-buttons"><a className="btn btn-solid" href="#collection">Explore Collection <Icon name="arrow" size={20}/></a><Link className="btn btn-outline" href="/our-story">Our Story <Icon name="arrow" size={20}/></Link></div>
    </div></div>
    <a className="hero-scroll" href="#the-experience"><span className="scroll-circle"><Icon name="arrowDown" size={17}/></span><span>SCROLL TO EXPERIENCE</span><i/></a>

    <div className="hero-frame-number" aria-hidden="true">01</div>
  </section>;
}

const featureList=[
  {icon:'leaf',title:'From Our Own Farm',text:'Grown and selected at our own farm.'},
  {icon:'sun',title:'Complimentary Delivery',text:'Free delivery across Pakistan.'},
  {icon:'star',title:'Farm Transparency',text:'Every order includes a harvesting & packing reference video shared through WhatsApp.'},
  {icon:'box',title:'Naturally Presented',text:'No artificial polishing or added preservatives.'}
];

function ValueCard({ feature, index }) {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 7}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 9}deg`);
    event.currentTarget.style.setProperty('--light-x', `${(x + .5) * 100}%`);
    event.currentTarget.style.setProperty('--light-y', `${(y + .5) * 100}%`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  return <article className="value-card" style={{ '--card-delay': `${index * -.8}s` }} onPointerMove={handleMove} onPointerLeave={resetTilt}>
    <div className="value-card-inner"><span className="value-orbit" aria-hidden="true"/><Icon name={feature.icon} size={32} strokeWidth={1.2}/><h3>{feature.title}</h3><p>{feature.text}</p></div>
  </article>;
}

function StoryTeaser(){
 return <section className="story-teaser"><div className="shell story-teaser-layout"><div><span className="eyebrow">05 / THE PEOPLE</span><h2>Two minds.<br/><em>One vision.</em></h2><p>Every remarkable journey begins with people who believe in it. Meet the two founders shaping Mr. Kinoow from a simple idea into a meaningful experience.</p><Link className="btn btn-outline" href="/our-story#founders">Meet Founders</Link></div><div className="story-teaser-visual"><span className="story-ghost-text">OUR STORY</span><div className="founder-tiles">{siteConfig.founders.map((p,i)=><div className="founder-tile" key={i}><div className="founder-portrait">{p.image?<img src={p.image} alt={p.name} loading="lazy" decoding="async" {...portraitAttributes(p.image, "(max-width: 760px) 42vw, 24vw")}/>:<><span className="founder-monogram">{p.initials}</span><span className="founder-photo-label">PORTRAIT COMING SOON</span></>}</div><div className="founder-tile-caption"><span className="founder-tile-name">{p.name}</span><span className="founder-tile-role">{p.role}</span><a className="founder-tile-portfolio" href={p.portfolio} target="_blank" rel="noopener noreferrer">See Portfolio</a></div></div>)}</div></div></div></section>
}

function Closing(){
 return <section className="closing-section"><div className="closing-photo"><img src="/images/editorial/citrus-splash.webp" alt="Citrus glowing in dramatic warm light" loading="lazy" decoding="async"/></div><div className="closing-shade"/><div className="shell closing-copy"><div className="closing-message"><span className="eyebrow">FROM OUR FARM TO YOUR DOORSTEP</span><h2>Bring home<br/><em>the harvest.</em></h2></div><div className="closing-action"><p className="closing-description">Selected on our own farm, thoughtfully packed, and delivered to your doorstep.</p><a href="#collection" className="btn btn-solid closing-button">Explore the collection <Icon name="arrow" size={18}/></a></div></div><div className="closing-watermark" aria-hidden="true">MR. KINOOW</div></section>
}

const revealSelector='.collection-section header>*,.collection-product,.collection-assurances,.values-intro,.value-card,.story-teaser-layout>div:first-child>*,.founder-tile,.closing-message>*,.closing-action>*';

// Fades each block up the first time it scrolls into view; siblings follow one another.
function useScrollReveal(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.dataset.reveal='in';
      observer.unobserve(entry.target);
    }),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    const elements=[...document.querySelectorAll(revealSelector)];
    elements.forEach(element=>{
      const order=[...element.parentElement.children].indexOf(element);
      element.style.setProperty('--reveal-delay',`${Math.min(order,4)*110}ms`);
      element.dataset.reveal='pending';
      observer.observe(element);
    });
    return ()=>{observer.disconnect();elements.forEach(element=>delete element.dataset.reveal);};
  },[]);
}

export default function HomeExperience(){
  useScrollReveal();
  usePauseOffscreen();
  const cart=useStorefrontCart();
  return <><Header count={cart.count} onOpenCart={()=>cart.setDrawerOpen(true)}/><main><Hero/><CollectionShowcase onAdd={cart.add}/><div id="the-experience"><OrchardJourney/></div><section className="values-section"><div className="shell values-row"><div className="values-intro"><span className="eyebrow">A LITTLE EXTRA CARE</span><h2>Nature is<br/><em>our luxury.</em></h2></div>{featureList.map((feature,index)=><ValueCard feature={feature} index={index} key={feature.title}/>)}</div></section><AnswerSections id="quick-answers" collapsible {...homeAnswers}/><StoryTeaser/><Closing/></main><Footer/><CartDrawer open={cart.drawerOpen} setOpen={cart.setDrawerOpen} cart={cart.cart} setCart={cart.setCart}/><div className="sr-only" aria-live="polite">{cart.announcement}</div></>;
}

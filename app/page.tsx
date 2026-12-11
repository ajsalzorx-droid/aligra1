'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Heart, Menu, MessageCircle, X } from 'lucide-react';
import { brand, products } from '@/lib/brand';

type Product = (typeof products)[number];
const photo = (path: string) => path;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [date, setDate] = useState('');
  const [place, setPlace] = useState('');
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1200);
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setDetail(null); setGalleryIndex(null); setMenuOpen(false); }
      if (galleryIndex !== null && event.key === 'ArrowRight') setGalleryIndex((galleryIndex + 1) % products.length);
      if (galleryIndex !== null && event.key === 'ArrowLeft') setGalleryIndex((galleryIndex + products.length - 1) % products.length);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKeyDown); };
  }, [galleryIndex]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = (text: string) => `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
  const toggleItem = (item: string) => setItems((list) => list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const submitHamper = () => {
    if (!occasion || !date || !place.trim() || !recipient.trim() || !budget || !items.length) return;
    const text = `Hi! I'd like to customize a gift from ${brand.name}.\n\nOccasion: ${occasion}\nRequired Date: ${date}\nDelivery Place: ${place}\nRecipient: ${recipient}\nPreferred Items: ${items.join(', ')}\nBudget: AED ${budget}\nPersonal Message: ${message || 'None'}`;
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  };

  return <>
    <div className={`intro-loader ${loaded ? 'intro-done' : ''}`} aria-hidden="true"><div className="loader-stage"><span className="loader-ring loader-ring-one"/><span className="loader-ring loader-ring-two"/><Image className="loader-logo" src="/images/ga-crown-transparent.png" alt="" width={260} height={184} priority /></div><span className="loader-wordmark">ALEGRA</span><span className="loader-caption">GIFTS · HAMPERS · SURPRISES</span><span className="loader-progress"><i/></span></div>
    <header className={`site-nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <a href="#home" className="nav-logo" aria-label="ALEGRA home"><Image className="nav-logo-mark" src="/images/ga-crown-transparent.png" alt="" width={62} height={44} /><span className="nav-brand">ALEGRA</span></a>
      <nav className="desktop-links" aria-label="Main navigation"><a href="#home">Home</a><a href="#collections">Collections</a><a href="#story">Our Story</a><a href="#customize">Customize</a></nav>
      <a className="nav-cta" href={whatsappUrl("Hi! I'd like to order a gift from ALEGRA. Can you help me?")} target="_blank" rel="noreferrer" aria-label="Order a gift on WhatsApp">Order a Gift <ArrowUpRight size={14} /></a>
      <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
    </header>
    <div className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`} aria-hidden={!menuOpen}>
      <div className="mobile-menu-head"><a href="#home" onClick={() => setMenuOpen(false)} className="nav-brand">ALEGRA</a><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div>
      <nav>{[['Home','#home'],['Collections','#collections'],['Our Story','#story'],['Customize','#customize']].map(([label, href], i) => <a key={label} href={href} style={{ transitionDelay: `${i * 70}ms` }} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={22} /></a>)}</nav>
      <a className="button button-gold" href={whatsappUrl("Hi! I'd like to order a gift from ALEGRA. Can you help me?")} target="_blank" rel="noreferrer" aria-label="Order a gift on WhatsApp">Order a Gift <ArrowRight size={15} /></a>
      <span className="mobile-menu-note">MADE WITH LOVE. GIVEN WITH MEANING.</span>
    </div>

    <main>
      <section className="hero" id="home">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> A GIFTING BOUTIQUE IN THE UAE</p><h1>Not just gifts.<br /><em>Beautiful feelings.</em></h1><p className="hero-subtitle">Thoughtfully curated gifts for<br className="desktop-break" /> the moments that matter.</p><div className="hero-actions"><a href="#collections" className="button button-gold">Find your perfect gift <ArrowRight size={15} /></a><a href="#customize" className="text-link">Customize a hamper <ArrowUpRight size={15} /></a></div><div className="hero-foot"><span>THOUGHTFULLY MADE, BEAUTIFULLY GIVEN.</span><a href="#marquee" aria-label="Scroll to explore"><ArrowDown size={18} /></a><span>25°12' N&nbsp;&nbsp; 55°16' E</span></div></div>
        <div className="hero-visual"><div className="hero-image-frame"><Image src={photo('/images/WhatsApp Image 2026-12-11 at 6.11.08 PM.jpeg')} alt="ALEGRA birthday collection with flowers, chocolates and a keepsake cake box" fill priority sizes="(max-width: 760px) 88vw, 48vw" style={{ objectFit: 'cover', objectPosition: 'center 46%' }} /></div><div className="hero-stamp"><span>GIFTED<br />WITH JOY</span><Heart size={14} strokeWidth={1.4} /></div><div className="hero-caption">THE ART OF GIVING&nbsp; · &nbsp;EST. WITH LOVE</div></div>
      </section>

      <section className="marquee" id="marquee"><div className="marquee-track" aria-label="Made with love — wrapped with care — gifted with joy">{Array.from({ length: 4 }, (_, i) => <span key={i}>MADE WITH LOVE <i>✳</i> WRAPPED WITH CARE <i>✳</i> GIFTED WITH JOY <i>✳</i>&nbsp;</span>)}</div></section>

      <section className="collections section-pad" id="collections"><div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> FIND YOUR FEELING</p><h2>A little something<br /><em>for everyone.</em></h2></div><p className="heading-aside">Every occasion has a feeling.<br />Let’s find the gift that says it best.</p></div>
        <div className="collection-grid">{products.map((product, i) => <article data-reveal="mask" className={`product product-${product.size} product-index-${i + 1}`} key={product.name}><button className="product-open" onClick={() => setDetail(product)} aria-label={`View ${product.name}`}><div className="product-image"><Image src={photo(product.image)} alt={product.alt} fill sizes="(max-width: 760px) 85vw, 40vw" style={{ objectFit: 'cover', objectPosition: product.position }} /><span className="product-view">VIEW GIFT <ArrowUpRight size={16} /></span><span className="product-number">0{i + 1}</span></div><div className="product-meta"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3></div><span className="product-arrow"><ArrowUpRight size={18} /></span></div></button><a className="product-enquire" href={whatsappUrl(`Hi! I'd like to enquire about “${product.name}” from ALEGRA. Could you share more details?`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name} on WhatsApp`}><MessageCircle size={14}/> ENQUIRE ON WHATSAPP <ArrowUpRight size={13}/></a></article>)}</div><div className="product-swipe-note" aria-hidden="true"><span>01 — 05</span><span>SWIPE TO EXPLORE&nbsp; <ArrowRight size={13}/></span></div>
        <div className="collection-bottom"><span>MADE FOR YOUR MOMENT. MADE A LITTLE MORE PERSONAL.</span><a href={brand.generalWhatsapp} target="_blank" rel="noreferrer" className="text-link">Ask us to create yours <ArrowUpRight size={15} /></a></div>
      </section>

      <section className="story" id="story"><div className="story-image" data-reveal="left"><Image src={photo(products[0].image)} alt="A thoughtful birthday gift arranged with chocolate, flowers and photographs" fill sizes="(max-width: 760px) 100vw, 48vw" style={{ objectFit: 'cover', objectPosition: 'center 57%' }} /><span className="story-image-note">A MOMENT, MADE TO KEEP&nbsp; · &nbsp;01</span></div><div className="story-copy" data-reveal="right"><p className="eyebrow"><span className="eyebrow-line" /> OUR LITTLE WORLD</p><h2>More than a gift.<br /><em>A memory.</em></h2><p>Every gift has a story, a feeling and someone special behind it. At ALEGRA, we bring those feelings together through thoughtfully curated hampers and personalized surprises.</p><p>Picked with care. Wrapped by hand. Made to feel like you.</p><a href="#customize" className="button button-outline">Get to know your gift <ArrowUpRight size={15} /></a><Image className="story-monogram" src="/images/ga-crown-transparent.png" alt="" width={200} height={140} /></div></section>

      <section className="moments section-pad"><div className="moments-head" data-reveal="up"><div><p className="eyebrow"><span className="eyebrow-line" /> LITTLE MOMENTS, BEAUTIFULLY WRAPPED</p><h2>Made to make<br /><em>them feel loved.</em></h2></div><p>Real gifts, made for<br />real people you love.</p></div><div className="moments-grid">{products.map((p, i) => <button data-reveal="mask" key={p.image} className={`moment moment-${i + 1}`} onClick={() => setGalleryIndex(i)} aria-label={`Open photograph: ${p.name}`}><Image src={photo(p.image)} alt={p.alt} fill sizes="(max-width: 760px) 48vw, 28vw" style={{ objectFit: 'cover', objectPosition: p.position }} /><span className="moment-open"><ArrowUpRight size={17} /></span></button>)}</div><p className="moments-caption">A LITTLE CARE GOES A LONG WAY <span>✳</span> EVERY GIFT, ONE OF A KIND</p></section>

      <section className="customize section-pad" id="customize"><div className="customize-intro" data-reveal="left"><p className="eyebrow"><span className="eyebrow-line" /> MADE A LITTLE MORE YOU</p><h2>Your gift.<br /><em>Your way.</em></h2><p>Tell us who it’s for, what they love and when you’d like it there. We’ll bring the little details together, beautifully.</p><div className="customize-note"><span>✳</span> YOUR BUDGET IS OUR STARTING POINT.<br />WE’LL MAKE IT FEEL LIKE SO MUCH MORE.</div></div><div className="builder" data-reveal="right"><div className="builder-top"><div><span className="eyebrow">YOUR PERSONAL GIFT STUDIO</span><p>Let’s make something lovely.</p></div><span className="builder-count">0{step} <i>/</i> 05</span></div><div className="step-progress">{[1,2,3,4,5].map((n)=><span key={n} className={step>=n?'step-active':''}/>)}</div>
        <div className="builder-content" key={step}>
          {step===1&&<><h3>What’s the occasion?</h3><p className="step-caption">We’ll start with the moment.</p><div className="option-grid">{['Birthday','Anniversary','Thank You','Congratulations','Just Because','Other'].map(x=><button key={x} className={`option ${occasion===x?'option-selected':''}`} onClick={()=>setOccasion(x)}>{x}{occasion===x&&<Check size={15}/>}</button>)}</div></>}
          {step===2&&<><h3>What do they love?</h3><p className="step-caption">Choose as many as you like.</p><div className="option-grid">{['Chocolates','Flowers','Personalized Photos','Accessories','Perfumes','Soft Toys','Other'].map(x=><button key={x} className={`option ${items.includes(x)?'option-selected':''}`} onClick={()=>toggleItem(x)}>{x}{items.includes(x)&&<Check size={15}/>}</button>)}</div></>}
          {step===3&&<><h3>Your budget, your way.</h3><p className="step-caption">We’ll make something lovely with what you have in mind.</p><label className="field-label" htmlFor="budget">YOUR BUDGET</label><div className="budget-field"><span>AED</span><input id="budget" type="number" min="1" placeholder="Enter an amount" value={budget} onChange={e=>setBudget(e.target.value)} /></div><p className="field-hint">No fixed packages. Just thoughtful ideas for your budget.</p></>}
          {step===4&&<><h3>Where should the magic go?</h3><p className="step-caption">A few details help us make the delivery special.</p><div className="field-stack"><label className="field-label">REQUIRED DATE<input type="date" value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().slice(0,10)} /></label><label className="field-label">DELIVERY PLACE<input placeholder="Area or address" value={place} onChange={e=>setPlace(e.target.value)} /></label><label className="field-label">RECIPIENT<input placeholder="Who is this lovely surprise for?" value={recipient} onChange={e=>setRecipient(e.target.value)} /></label><label className="field-label">A LITTLE NOTE <span className="optional">OPTIONAL</span><textarea placeholder="Something you’d like us to include…" value={message} onChange={e=>setMessage(e.target.value)} rows={2}/></label></div></>}
          {step===5&&<><h3>A gift that’s very you.</h3><p className="step-caption">Take a look, then send your request. We’ll help with the rest.</p><div className="review-list">{[['Occasion',occasion],['For',recipient],['Date',date],['Delivery',place],['Items',items.join(', ')],['Budget',`AED ${budget}`],['Your note',message||'—']].map(([k,v])=><div className="review-row" key={k}><span>{k}</span><strong>{v||'—'}</strong></div>)}</div></>}
        </div><div className="builder-error" id="builder-error" aria-live="polite"/><div className="builder-controls">{step>1?<button className="back-button" onClick={()=>setStep(step-1)}><ChevronLeft size={16}/> BACK</button>:<span className="privacy-note">JUST BETWEEN US AND WHATSAPP.</span>}{step<5?<button className="button button-dark" onClick={()=>{const valid=step===1?occasion:step===2?items.length>0:step===3?Number(budget)>0:true;if(!valid){document.getElementById('builder-error')!.textContent=step===1?'Choose an occasion to continue.':step===2?'Choose at least one thing they love.':'Add a budget greater than zero.';return;}document.getElementById('builder-error')!.textContent='';setStep(step+1)}}>CONTINUE <ArrowRight size={15}/></button>:<button className="button button-dark" onClick={()=>{const valid=date&&place.trim()&&recipient.trim();if(!valid){document.getElementById('builder-error')!.textContent='Add the date, delivery place and recipient before sending.';setStep(4);return;}submitHamper()}}>SEND VIA WHATSAPP <ArrowUpRight size={15}/></button>}</div>
      </div></section>

      <section className="how section-pad"><div className="how-title" data-reveal="up"><p className="eyebrow"><span className="eyebrow-line" /> A LITTLE LOVE, MADE SIMPLE</p><h2>From us to <em>them.</em></h2></div><div className="how-steps" data-reveal="up">{[['01','Choose your date.','Every special moment deserves its own day.'],['02','Share your location.','We’ll get your surprise to the right place.'],['03','Pick what they love.','Sweet treats, little keepsakes, all the good things.'],['04','Set your budget.','A little or a lot. It all comes from the heart.']].map(([n,title,copy])=><article className="how-step" key={n}><span className="how-number">{n}</span><span className="how-heart">✳</span><h3>{title}</h3><p>{copy}</p></article>)}</div><a href="#customize" className="button button-outline how-cta">Let’s create something special <ArrowRight size={15}/></a></section>

      <section className="closing"><div className="closing-ribbon ribbon-left"/><div className="closing-ribbon ribbon-right"/><div className="closing-content" data-reveal="up"><Image className="closing-monogram" src="/images/ga-crown-transparent.png" alt="" width={78} height={55}/><p className="eyebrow">THE LOVELIEST THINGS ARE MEANT TO BE SHARED</p><h2>Make someone<br /><em>feel special.</em></h2><a href={brand.generalWhatsapp} target="_blank" rel="noreferrer" className="button button-gold">Let’s make someone’s day <ArrowUpRight size={15}/></a><a href={brand.generalWhatsapp} target="_blank" rel="noreferrer" className="closing-phone">{brand.whatsapp}</a></div></section>
    </main>
    <footer className="footer"><div className="footer-top"><a href="#home" className="footer-wordmark">ALEGRA<span>®</span></a><p>Made with love.<br />Given with meaning.</p><a className="footer-contact" href={brand.generalWhatsapp} target="_blank" rel="noreferrer">SAY HELLO <ArrowUpRight size={14}/><br /><span>{brand.whatsapp}</span></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ALEGRA. ALL THE LOVELY THINGS RESERVED.</span><nav><a href="#collections">COLLECTIONS</a><a href="#story">OUR STORY</a><a href="#customize">CUSTOMIZE</a></nav><a href="#home">BACK TO TOP ↑</a></div></footer>

    {detail&&<div className="modal-backdrop" role="presentation" onClick={()=>setDetail(null)}><section className="product-modal" role="dialog" aria-modal="true" aria-label={detail.name} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setDetail(null)} aria-label="Close product details"><X/></button><div className="modal-image"><Image src={detail.image} alt={detail.alt} fill sizes="(max-width: 700px) 100vw, 48vw" style={{objectFit:'cover',objectPosition:detail.position}}/></div><div className="modal-copy"><p className="eyebrow"><span className="eyebrow-line"/> {detail.category.toUpperCase()}</p><h2>{detail.name}<em> — made with feeling.</em></h2><p>{detail.detail}</p><span className="field-label">WHAT’S INSIDE</span><p>{detail.contents}</p><span className="price-note">PRICE ON REQUEST <i>✳</i> CUSTOMIZE WITHIN YOUR BUDGET</span><a className="button button-dark" href={whatsappUrl(`Hi! I'd love to enquire about “${detail.name}” from ALEGRA. Could you tell me more?`)} target="_blank" rel="noreferrer">ENQUIRE ON WHATSAPP <ArrowUpRight size={15}/></a></div></section></div>}
    {galleryIndex!==null&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gift photo gallery"><button className="lightbox-close" onClick={()=>setGalleryIndex(null)} aria-label="Close gallery"><X/></button><button className="lightbox-arrow lightbox-prev" onClick={()=>setGalleryIndex((galleryIndex+products.length-1)%products.length)} aria-label="Previous photo"><ChevronLeft/></button><div className="lightbox-image"><Image src={products[galleryIndex].image} alt={products[galleryIndex].alt} fill sizes="90vw" style={{objectFit:'contain'}}/></div><div className="lightbox-caption">{products[galleryIndex].name}<span>{String(galleryIndex+1).padStart(2,'0')} / {String(products.length).padStart(2,'0')}</span></div><button className="lightbox-arrow lightbox-next" onClick={()=>setGalleryIndex((galleryIndex+1)%products.length)} aria-label="Next photo"><ChevronRight/></button></div>}
    <a className="sticky-whatsapp" href={brand.generalWhatsapp} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp"><Image src="/images/whatsapp-icon.webp" alt="" width={72} height={72} sizes="72px" /></a>
  </>;
}

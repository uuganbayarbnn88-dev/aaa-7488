import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Instagram, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { SiteSound } from '../components/site-sound';
import { image, money, products, store, type Product } from '../lib/catalog';

type Bag = Record<string, number>;
function useSaved<T,>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => { try { const data = localStorage.getItem(key); return data ? JSON.parse(data) as T : fallback; } catch { return fallback; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } }, [key, value]);
  return [value, setValue] as const;
}
function Dialog({ title, close, children, drawer = false }: { title: string; close: () => void; children: ReactNode; drawer?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = ref.current; if (!el) return; el.showModal(); const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { el.close(); document.body.style.overflow = old; }; }, []);
  return <dialog className={drawer ? 'dialog drawer' : 'dialog'} ref={ref} aria-label={title} onCancel={close} onClick={event => { if (event.target === ref.current) { const { left, right, top, bottom } = ref.current.getBoundingClientRect(); if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) close(); } }}><div className="dialog-head"><h2>{title}</h2><button className="circle-btn" aria-label="Хаах" onClick={close}><X size={20}/></button></div>{children}</dialog>;
}
function Logo() { return <a className="logo" href="#home" aria-label="Ethernyx home"><img src={image('ethernyx-wordmark')} alt="ETHERNYX"/></a>; }
function InstagramLink({ children, className }: { children: ReactNode; className?: string }) { return <a className={className} href={store.instagram} target="_blank" rel="noopener noreferrer">{children}</a>; }
function Index() {
  const [bag, setBag] = useSaved<Bag>('ethernyx-bag-v1', {});
  const [panel, setPanel] = useState(false);
  const [active, setActive] = useState<Product|null>(null);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const bagItems = products.filter(p => bag[p.id] > 0);
  const count = bagItems.reduce((sum, p) => sum + bag[p.id], 0);
  const total = bagItems.reduce((sum, p) => sum + bag[p.id] * p.price, 0);
  const change = (id: string, delta: number) => setBag(before => { const next = {...before}; const qty = (next[id] ?? 0) + delta; if (qty <= 0) delete next[id]; else next[id] = qty; return next; });
  const add = (p: Product) => { change(p.id, 1); setToast(`${p.short} сагсанд нэмэгдлээ`); clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToast(''), 3200); };
  const view = (p: Product) => { setSlide(0); setActive(p); };
  return <div id="home" className="storefront">
    <header className="site-header"><div className="wrap nav-inner"><Logo/><nav aria-label="Үндсэн цэс"><a href="#home">Home</a><a href="#collection">Shop</a><a href="#about">About</a><a href="#contact">Contact</a><button className="nav-bag" aria-label={`Сагс, ${count} бараа`} onClick={() => setPanel(true)}><ShoppingBag size={14}/>{count > 0 && <span>{count}</span>}</button></nav></div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Handmade audio jewelry</p><h1 id="hero-title"><img src={image('ethernyx-hero-mark')} width={826} height={384} alt="ETHERNYX"/></h1><p className="hero-tagline">Wired different</p><a className="btn primary" href="#collection">Shop now</a><SiteSound/></div></section>
      <section id="collection" className="collection"><div className="section-head"><p className="section-label">Discover</p><h2>The Collection</h2></div>
      <div className="product-grid">{products.map(p => <article className="product-card" key={p.id}><button className="product-image" onClick={() => view(p)} aria-label={`${p.name} — зураг үзэх`}><img src={image(p.images[0])} alt={p.name} loading="lazy"/></button><div className="card-info"><button className="product-name" onClick={() => view(p)}>ETHERNYX — {p.short}</button><strong>{money(p.price)}</strong><button className="btn quick-add" onClick={() => add(p)} aria-label={`${p.name} сагсанд нэмэх`}>Add to cart</button></div></article>)}</div></section>
      <section id="about" className="text-section about"><p className="section-label">About Ethernyx</p><h2>Wired Different.</h2><p className="about-copy">ETHERNYX is a handmade audio jewelry brand created for those who see sound as a part of their style.</p></section>
      <section id="contact" className="text-section contact">
        <h2>ETHERNYX</h2>
        <div className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-8">
          {[
            ['Instagram', store.instagram],
            ['TikTok', store.tiktok],
            ['Facebook', store.facebook],
          ].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label} <ArrowUpRight size={12} aria-hidden="true"/>
            </a>
          ))}
        </div>
      </section>
    </main>
    <footer><span>© {new Date().getFullYear()} ETHERNYX</span></footer>
    {panel && <Dialog title={`Таны сагс (${count})`} drawer close={() => setPanel(false)}><div className="cart-list">{bagItems.length ? bagItems.map(p => <div className="cart-row" key={p.id}><img src={image(p.images[0])} alt=""/><div><strong>{p.name}</strong><span>{money(p.price)}</span><div className="qty"><button aria-label="Тоо хасах" onClick={() => change(p.id, -1)}><Minus size={14}/></button><b>{bag[p.id]}</b><button aria-label="Тоо нэмэх" onClick={() => change(p.id, 1)}><Plus size={14}/></button></div></div><button className="circle-btn" onClick={() => change(p.id, -bag[p.id])} aria-label={`${p.name} сагснаас хасах`}><X size={17}/></button></div>) : <div className="empty"><ShoppingBag size={37}/><strong>Таны сагс хоосон байна</strong><button className="btn dark" onClick={() => { setPanel(false); document.getElementById('collection')?.scrollIntoView(); }}>Чихэвч үзэх <ArrowRight size={16}/></button></div>}</div>{count > 0 && <div className="cart-bottom"><p><span>Нийт</span><strong>{money(total)}</strong></p><InstagramLink className="btn dark"><Instagram size={16}/> Instagram-аар холбогдох <ArrowUpRight size={15}/></InstagramLink><small>Энд төлбөр авахгүй. Захиалгаа Instagram-аар лавлаарай.</small></div>}</Dialog>}
    {active && <Dialog title={active.name} close={() => setActive(null)}><div className="product-detail"><div className="gallery"><div className="gallery-main"><img src={image(active.images[slide])} alt={`${active.name} — зураг ${slide + 1}`}/><button className="gallery-prev circle-btn" aria-label="Өмнөх зураг" onClick={() => setSlide((slide + active.images.length - 1) % active.images.length)}><ChevronLeft size={20}/></button><button className="gallery-next circle-btn" aria-label="Дараагийн зураг" onClick={() => setSlide((slide + 1) % active.images.length)}><ChevronRight size={20}/></button></div><div className="thumbs">{active.images.map((src,i) => <button key={src} aria-label={`Зураг ${i+1}`} aria-pressed={slide === i} onClick={() => setSlide(i)}><img src={image(src)} alt=""/></button>)}</div></div><div className="detail-copy"><div className="section-label">ЗАГВАР {active.model}</div><strong>{money(active.price)}</strong><p>{active.description}</p><button className="btn dark" onClick={() => { add(active); setActive(null); setPanel(true); }}><ShoppingBag size={17}/> Сагсанд нэмэх</button></div></div></Dialog>}
    {toast && !panel && <div role="status" className="toast"><Check size={17}/>{toast}<button onClick={() => { setToast(''); setPanel(true); }}>Сагс харах <ArrowRight size={14}/></button></div>}
  </div>;
}
export default Index;

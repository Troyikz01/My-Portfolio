import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal${on ? ' in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Section({ id, title, lead, alt, extra = '', banner, children }:
  { id: string; title: string; lead: string; alt?: boolean; extra?: string; banner?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${alt ? 'alt ' : ''}${extra}`}>
      <div className="wrap">
        {banner && <Reveal><span className="jbanner">&#9733; {banner}</span></Reveal>}
        <Reveal><h2>{title}</h2><p className="lead">{lead}</p></Reveal>
        <Reveal delay={120}>{children}</Reveal>
      </div>
    </section>
  );
}

export function Lightbox({ src, alt, caption, onClose }: { src: string; alt: string; caption?: string; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button className="icon close" type="button" aria-label="Close" onClick={onClose}>&times;</button>
      <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
      {caption && <p className="lbcap" onClick={(e) => e.stopPropagation()}>{caption}</p>}
    </div>
  );
}

export function ScrollBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => { const h = document.documentElement; setP(h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)); };
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f);
  }, []);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { geo } from './geometry';
import { profile, techGroups } from './data';
import Helmet from './Helmet';

const B = import.meta.env.BASE_URL;
const techs = Object.values(techGroups).flat();

// Hero: Troy with a ring of tech logos spinning around him. The ID badge on his chest opens a bigger ID card.
export default function Halo() {
  const stage = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const sparks = useMemo(() => Array.from({ length: 20 }, () => ({ a: Math.random() * 6.283, k: 0.75 + Math.random() * 0.6, sp: 0.6 + Math.random() * 1.2 })), []);

  useEffect(() => {
    const st = stage.current; if (!st) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const draw = (t: number) => {
      const W = st.clientWidth, H = st.clientHeight;
      const cx = geo.halo.x / 100 * W, cy = geo.halo.y / 100 * H;
      const tl = -7 * Math.PI / 180, co = Math.cos(tl), si = Math.sin(tl);
      const put = (el: HTMLElement | null, th: number, k: number, spark: boolean) => {
        if (!el) return;
        const x = Math.cos(th) * 0.44 * W * k, y = Math.sin(th) * 0.44 * W * 0.18 * k, d = Math.sin(th);
        const px = cx + x * co - y * si, py = cy + x * si + y * co;
        el.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%) scale(${0.82 + 0.24 * d})`;
        el.style.zIndex = d > 0 ? '3' : '1';
        // logos fade out as they pass in front of the ID so the ID stays clean
        const nearId = Math.abs(px - W / 2) / W;
        const fade = !spark && d > 0 ? Math.min(1, Math.max(0, (nearId - 0.05) / 0.05)) : 1;
        el.style.opacity = d > 0 ? String(fade) : spark ? '.45' : '.62';
      };
      techs.forEach((_, i) => put(chips.current[i], (i / techs.length) * 6.283 + 0.00022 * t, 1, false));
      sparks.forEach((s, i) => put(dots.current[i], s.a - 0.00035 * t * s.sp, s.k, true));
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const rs = () => draw(performance.now());
    window.addEventListener('resize', rs);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', rs); };
  }, [sparks]);

  return (
    <>
      <div className="stage" ref={stage} style={{ aspectRatio: `${geo.w}/${geo.h}` }}>
        <div className="orb" style={{ left: `${geo.left.x}%`, top: `${geo.left.y}%` }} />
        <div className="orb" style={{ left: `${geo.right.x}%`, top: `${geo.right.y}%` }} />
        {techs.map((t, i) => (
          <div className="orbchip" key={t.name} title={t.name} ref={(el) => { chips.current[i] = el; }}>
            <img className={t.invert ? 'inv' : ''} src={`${B}logos/${t.logo}`} alt={t.name} />
          </div>
        ))}
        {sparks.map((_, i) => <div className="sp" key={i} ref={(el) => { dots.current[i] = el; }} />)}
        <img className="me" src={`${B}me.webp`} alt={`${profile.name} with open arms`} />
        <Helmet />
        <svg className="lan" viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
          <path d={`M${geo.neckL[0]} ${geo.neckL[1]} L${geo.badgeTop[0]} ${geo.badgeTop[1]} L${geo.neckR[0]} ${geo.neckR[1]}`} />
        </svg>
        <div className="badgewrap" style={{ left: `${geo.badgeTop[0] / geo.w * 100}%`, top: `${geo.badgeTop[1] / geo.h * 100}%` }}>
          <span className="clip" aria-hidden="true" />
          <button type="button" className="badge" onClick={() => setOpen(true)} aria-label="Open my ID card">
            <span className="s-head"><i>N</i><span>NORTHERN BUKIDNON<br />STATE COLLEGE</span></span>
            <img className="s-photo" src={`${B}photo.jpg`} alt="" />
            <span className="s-name">TROY M. ROJO</span>
            <span className="s-prog">BS Information Technology</span>
            <span className="s-year">4th Year</span>
            <span className="s-bar" />
          </button>
          <span className="tap">Tap my ID</span>
        </div>
      </div>
      {open && <IdModal onClose={() => setOpen(false)} />}
    </>
  );
}

function IdModal({ onClose }: { onClose: () => void }) {
  const [flip, setFlip] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const rows: [string, string][] = [
    ['Program', 'BS Information Technology'], ['Year level', '4th year'],
    ['School', 'Northern Bukidnon State College'], ['Based in', 'Manolo Fortich, Bukidnon'], ['Looking for', 'Internship'],
  ];
  const show = ['ESP32', 'C++', 'React', 'TypeScript', 'Supabase', 'Packet Tracer'];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="My ID card" onClick={onClose}>
      <button className="icon close" type="button" aria-label="Close" onClick={onClose}>&times;</button>
      <div className="idflip" onClick={(e) => e.stopPropagation()}>
        <div className={`idcard${flip ? ' f' : ''}`} onClick={() => setFlip(!flip)}>
          <div className="face front">
            <div className="f-head"><i className="f-seal">NBSC</i><span><b>Northern Bukidnon</b><b>State College</b><small>Philippines</small></span></div>
            <img className="f-photo" src={`${B}photo.jpg`} alt={`Portrait of ${profile.name}`} />
            <h3 className="f-name">{profile.fullName.toUpperCase()}</h3>
            <p className="f-prog">Bachelor of Science in Information Technology</p>
            <p className="f-year">4th Year</p>
            <span className="f-tag">STUDENT</span>
            <div className="f-sign"><em>{profile.name}</em><small>Signature</small></div>
            <span className="f-bar" />
          </div>
          <div className="face back">
            <div className="f-head slim"><b>About me</b></div>
            <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="mini big">{techs.filter((t) => show.includes(t.name)).map((t) => (
              <img key={t.name} className={t.invert ? 'inv' : ''} src={`${B}logos/${t.logo}`} alt={t.name} title={t.name} width={30} height={30} />))}</div>
            <div className="links" onClick={(e) => e.stopPropagation()}>
              <a className="pill real" href={`mailto:${profile.email}`}>Email me</a>
              <a className="pill real" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="pill real" href={profile.github} target="_blank" rel="noopener">GitHub</a>
              <a className="pill real" href={`${B}${profile.cv}`} download>Download CV</a>
            </div>
            <span className="f-bar" />
          </div>
        </div>
      </div>
      <button type="button" className="pill real flipbtn" onClick={(e) => { e.stopPropagation(); setFlip(!flip); }}>{flip ? 'Show front' : 'Flip card'}</button>
    </div>
  );
}
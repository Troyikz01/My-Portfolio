import { useEffect, useState } from 'react';
import type { FormEvent, PointerEvent, ReactNode } from 'react';
import { profile, roles, projects, techGroups, labs, education, certificates } from './data';
import type { Certificate } from './data';
import { Reveal, Section, ScrollBar } from './ui';
import Halo from './Halo';
import Journey from './Journey';
import Comments from './Comments';
import { LivePreview } from './Live';
const B = import.meta.env.BASE_URL;

const sections = ['about', 'skills', 'projects', 'journey', 'lab', 'education', 'certificates', 'comments', 'contact'];
const labels: Record<string, string> = {
  about: 'About', skills: 'Skills', projects: 'Projects', journey: 'Capstone Journey', lab: 'Labs',
  education: 'Education', certificates: 'Certificates', comments: 'Comments', contact: 'Contact',
};
type Theme = 'light' | 'dark';

function useActive(ids: string[]) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}


function Typing() {
  const [i, setI] = useState(0); const [n, setN] = useState(0);
  useEffect(() => {
    const w = roles[i]; let t: number;
    if (n < w.length) t = window.setTimeout(() => setN(n + 1), 90);
    else t = window.setTimeout(() => { setN(0); setI((i + 1) % roles.length); }, 1600);
    return () => clearTimeout(t);
  }, [i, n]);
  return <span className="typing">{roles[i].slice(0, n)}<i className="caret" /></span>;
}

function Tilt({ children, className }: { children: ReactNode; className: string }) {
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--rx', `${(((e.clientY - r.top) / r.height) - 0.5) * -6}deg`);
    e.currentTarget.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width) - 0.5) * 6}deg`);
  };
  const reset = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  return <article className={`${className} tilt`} onPointerMove={move} onPointerLeave={reset}>{children}</article>;
}

function Header({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  const active = useActive(sections);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top"><i />{profile.name}</a>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}
               onClick={() => setOpen(false)}>{labels[id]}</a>
          ))}
        </nav>
        <div className="tools">
          <button className="icon" onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>&#9680;</button>
          <button className="icon" id="menuBtn" aria-label="Open menu" aria-expanded={open}
            onClick={() => setOpen(!open)}>&#9776;</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <p className="hi">Hi, I'm {profile.name}.</p>
          <h1><Typing /></h1>
          <p>I build things that connect: sensors, code, and networks that people in our community can use.</p>
          <p className="where">BSIT student at Northern Bukidnon State College, from Manolo Fortich, Bukidnon.</p>
          <div className="btns">
            <a className="btn fill" href="#projects">See my projects</a>
            <a className="btn line" href="#contact">Contact me</a>
            <a className="btn line" href={`${B}${profile.cv}`} download>Download CV</a>
          </div>
        </div>
        <Halo />
      </div>
    </section>
  );
}

function About() {
  const facts: [string, string][] = [
    ['Age', '21'], ['Based in', profile.location], ['Studying', 'BS Information Technology'],
    ['School', 'Northern Bukidnon State College'], ['Focus', 'IoT, web, networking'],
  ];
  return (
    <Section id="about" title="About me" lead="A short story of who I am and what I like to build." alt>
      <div className="about">
        <div>
          <p>I'm Troy, a 21-year-old Information Technology student at Northern Bukidnon State College. I grew up in Tankulan, Manolo Fortich, and I like building tech that solves problems close to home.</p>
          <p>My main interest is IoT: connecting microcontrollers like the ESP32 to sensors and showing the data on web dashboards. I also build websites and practice networking basics, like IP addressing, in Cisco Packet Tracer.</p>
          <p>I'm still learning, and I'm working on my capstone and course projects right now.</p>
        </div>
        <div className="facts">
          {facts.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  const groups = Object.keys(techGroups);
  const [tab, setTab] = useState(groups[0]);
  return (
    <Section id="skills" title="Tech I use" lead="The tools and technologies I work with.">
      <div className="tabs" role="tablist" aria-label="Tech groups">
        {groups.map((g) => (
          <button key={g} type="button" role="tab" className="tab" aria-selected={tab === g} onClick={() => setTab(g)}>{g}</button>
        ))}
      </div>
      <div className="logos" role="tabpanel" key={tab}>
        {techGroups[tab].map((t, i) => (
          <div className="logo-card" key={t.name} style={{ animationDelay: `${i * 60}ms` }}>
            <img className={t.invert ? 'inv' : ''} src={`${B}logos/${t.logo}`} alt="" width={56} height={56} />
            <span>{t.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" lead="Live views of the real systems I built. Press Interact to try one right here." alt>
      <div className="grid">
        {projects.map((p, i) => {
          const url = p.preview.startsWith('http') ? p.preview : `${B}${p.preview}`;
          return (
            <Reveal key={p.name} className={p.wide ? 'wide-wrap' : ''} delay={i * 90}>
              <Tilt className={`card${p.wide ? ' wide' : ''}`}>
                <LivePreview url={url} title={`${p.name} live view`} />
                <div className="body">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="mini">{p.stack.map((k) => <img key={k} className={k === 'vercel' || k === 'github' ? 'inv' : ''} src={`${B}logos/${k}.svg`} alt={k} title={k} width={22} height={22} />)}</div>
                  <div className="links">
                    <a className="pill real" href={p.demo} target="_blank" rel="noopener">Live demo</a>
                    {p.prototype && <a className="pill real" href={`${B}${p.prototype}`} target="_blank" rel="noopener">Try prototype</a>}
                    {p.github && <a className="pill real" href={p.github} target="_blank" rel="noopener">GitHub</a>}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Lab() {
  const [zoom, setZoom] = useState('');
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setZoom('');
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <Section id="lab" title="Networking labs" lead="My hands-on practice with Cisco Packet Tracer.">
      <div className="grid">
        {labs.map((l) => (
          <article className="card labcard" key={l.file}>
            {l.image
              ? <button type="button" className="shot labshot" onClick={() => setZoom(l.image)} aria-label={`Enlarge ${l.title}`}>
                  <img src={`${B}${l.image}`} alt={`${l.title} topology`} /><span className="hint">Click to enlarge</span>
                </button>
              : <div className="shot"><img src={`${B}logos/packet-tracer.png`} alt="Packet Tracer" width={72} height={72} /></div>}
            <div className="body">
              <span className="tag">Cisco Packet Tracer</span>
              <h3>{l.title}</h3>
              <p>{l.description}</p>
              <div className="links"><a className="pill real" href={`${B}${l.file}`} download>Download .pkt file</a></div>
            </div>
          </article>
        ))}
      </div>
      {zoom && (
        <div className="lightbox big" role="dialog" aria-modal="true" aria-label="Network topology" onClick={() => setZoom('')}>
          <button className="icon close" type="button" aria-label="Close" onClick={() => setZoom('')}>&times;</button>
          <img src={`${B}${zoom}`} alt="Full network topology" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education" lead="Where I've studied so far.">
      <ol className="steps">
        {education.map((e) => (
          <li key={e.title}>{e.years && <span className="when">{e.years}</span>}<h3>{e.title}</h3><p>{e.school}</p></li>
        ))}
      </ol>
    </Section>
  );
}

function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <Section id="certificates" title="Certificates" lead="Trainings and webinars I've completed. Click one to see the full certificate." alt>
      <div className="certs">
        {certificates.map((c) => (
          <button type="button" className="cert filled" key={c.title} onClick={() => setOpen(c)}>
            <img src={`${B}certs/${c.image}`} alt={`Certificate: ${c.title}`} loading="lazy" />
            <b>{c.title}</b><span>{c.issuer}, {c.date}</span>
          </button>
        ))}
      </div>
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <button className="icon close" type="button" aria-label="Close" onClick={() => setOpen(null)}>&times;</button>
          <img src={`${B}certs/${open.image}`} alt={`Full certificate: ${open.title}`} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </Section>
  );
}

function Contact() {
  const [copied, setCopied] = useState('Copy');
  const [form, setForm] = useState({ name: '', mail: '', msg: '' });
  const [note, setNote] = useState('This opens your email app with your message ready to send.');
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied('Copied'); }
    catch { setCopied('Press Ctrl+C'); }
    setTimeout(() => setCopied('Copy'), 1800);
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const body = `${form.msg}\n\nFrom: ${form.name} (${form.mail})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + form.name)}&body=${encodeURIComponent(body)}`;
    setNote(`Thanks, ${form.name}! Your email app should open now. If it does not, email me directly at the address on the left.`);
  };
  const set = (k: 'name' | 'mail' | 'msg') => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  return (
    <Section id="contact" title="Let's talk" lead="Have a project, an internship, or a question? Send me a message.">
      <div className="contact">
        <div className="info">
          <div className="item"><div><small>Email</small><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <button className="copy" type="button" onClick={copy}>{copied}</button></div>
          <div className="item"><div><small>Phone</small><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></div></div>
          <div className="item"><div><small>Location</small><span>{profile.location}</span></div></div>
          <div className="item"><div><small>GitHub</small><a href={profile.github} target="_blank" rel="noopener">github.com/troyikz01</a></div></div>
          <div className="item"><div><small>LinkedIn</small><a href={profile.linkedin} target="_blank" rel="noopener">linkedin.com/in/troy-rojo</a></div></div>
        </div>
        <form onSubmit={send}>
          <label>Your name<input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
          <label>Your email<input type="email" required autoComplete="email" value={form.mail} onChange={set('mail')} /></label>
          <label>Message<textarea rows={5} required value={form.msg} onChange={set('msg')} /></label>
          <button className="btn fill" type="submit">Send message</button>
          <p className="note">{note}</p>
        </form>
      </div>
    </Section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try { const s = localStorage.getItem('theme'); if (s === 'dark' || s === 'light') return s; } catch { /* ignore */ }
    return 'light';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);

  return (
    <>
      <ScrollBar />
      <Header theme={theme} toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main id="top">
        <Hero /><About /><Skills /><Projects /><Journey /><Lab /><Education /><Certificates /><Comments /><Contact />
      </main>
      <footer><div className="wrap"><span>&copy; 2026 {profile.name}</span><span><a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a> &nbsp;|&nbsp; <a href={profile.github} target="_blank" rel="noopener">GitHub</a> &nbsp;|&nbsp; Manolo Fortich, Bukidnon</span></div></footer>
    </>
  );
}

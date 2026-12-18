import { useState } from 'react';
import { journey } from './data';
import type { Shot } from './data';
import { Lightbox, Reveal, Section } from './ui';

const B = import.meta.env.BASE_URL;
const groups: { key: 'present' | 'system' | 'build'; title: string }[] = [
  { key: 'present', title: 'Presenting AdlaWatt' },
  { key: 'system', title: 'The system: display and app' },
  { key: 'build', title: 'Behind the build' },
];

export default function Journey() {
  const [open, setOpen] = useState<Shot | null>(null);
  const all = journey.filter((j) => j.show !== false);
  const card = (s: Shot, i: number) => (
    <Reveal key={s.title} delay={i * 70}>
      <button type="button" className="jcard" onClick={() => setOpen(s)} aria-label={`Enlarge: ${s.title}`}>
        <img src={`${B}${s.image}`} alt={s.title} loading="lazy" />
        <span><b>{s.title}</b><small>{s.text}</small></span>
      </button>
    </Reveal>
  );
  return (
    <Section id="journey" extra="journey" title="Our Capstone Journey"
      lead="Our team, our system, and how AdlaWatt came together. Click any photo to see it bigger.">
      {groups.map((g) => {
        const items = all.filter((j) => (j.group ?? 'build') === g.key);
        return items.length === 0 ? null : (
          <div key={g.key}><h3 className="jsub">{g.title}</h3><div className="jgrid">{items.map(card)}</div></div>
        );
      })}
      {open && <Lightbox src={`${B}${open.image}`} alt={open.title} caption={`${open.title}: ${open.text}`} onClose={() => setOpen(null)} />}
    </Section>
  );
}

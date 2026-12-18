import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { supabase } from './data';
import { Section } from './ui';

interface Comment { id: number; name: string; message: string; created_at: string }
const ready = Boolean(supabase.url && supabase.anonKey);
const headers = { apikey: supabase.anonKey, Authorization: `Bearer ${supabase.anonKey}`, 'Content-Type': 'application/json' };

function ago(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hr ago`;
  return new Date(iso).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function Comments() {
  const [list, setList] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');

  const load = useCallback(async () => {
    if (!ready) return;
    try {
      const r = await fetch(`${supabase.url}/rest/v1/comments?select=id,name,message,created_at&order=created_at.desc&limit=50`, { headers });
      if (r.ok) setList(await r.json());
    } catch { /* ignore */ }
  }, []);
  useEffect(() => { load(); }, [load]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (trap || !ready) return;
    let last = 0;
    try { last = Number(localStorage.getItem('lastComment') || 0); } catch { /* ignore */ }
    if (Date.now() - last < 30000) { setNote('Please wait a few seconds before sending another comment.'); return; }
    setBusy(true); setNote('');
    try {
      const r = await fetch(`${supabase.url}/rest/v1/comments`, {
        method: 'POST', headers: { ...headers, Prefer: 'return=representation' },
        body: JSON.stringify({ name: name.trim().slice(0, 40), message: msg.trim().slice(0, 300) }),
      });
      if (!r.ok) throw new Error('failed');
      const [row] = await r.json();
      setList([row, ...list]); setName(''); setMsg(''); setNote('Thank you! Your comment is posted.');
      try { localStorage.setItem('lastComment', String(Date.now())); } catch { /* ignore */ }
    } catch { setNote('Sorry, your comment could not be sent. Please try again.'); }
    setBusy(false);
  };

  return (
    <Section id="comments" title="Leave a comment" lead="What do you think of my work? Tell me what you liked or what I can improve." alt>
      <div className="ccols">
        <form className="cform" onSubmit={send}>
          <label>Your name<input required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} disabled={!ready} autoComplete="name" /></label>
          <label>Your comment<textarea required rows={4} maxLength={300} value={msg} onChange={(e) => setMsg(e.target.value)} disabled={!ready} />
            <small>{msg.length}/300</small></label>
          <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
          <button className="btn fill" type="submit" disabled={!ready || busy}>{busy ? 'Sending...' : 'Post comment'}</button>
          <p className="note">{ready ? (note || 'Be kind and keep it respectful. Comments are public.') : 'The comment board is being connected. Please check back soon.'}</p>
        </form>
        <div className="clist" aria-live="polite">
          {list.length === 0 && <p className="note">{ready ? 'No comments yet. Be the first!' : 'Comments will show here.'}</p>}
          {list.map((c) => (
            <article className="cmt" key={c.id}>
              <span className="av">{c.name.slice(0, 1).toUpperCase()}</span>
              <div><b>{c.name}</b> <small>{ago(c.created_at)}</small><p>{c.message}</p></div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

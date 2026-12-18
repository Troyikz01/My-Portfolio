import { useState } from 'react';

// A small live window of the real system. It is locked by default so scrolling the page never changes the system.
export function LivePreview({ url, title }: { url: string; title: string }) {
  const [on, setOn] = useState(false);
  const host = url.startsWith('http') ? new URL(url).host : 'this site';
  return (
    <div className="live">
      <div className="livebar">
        <i className="dot" /><b>LIVE</b><span className="host">{host}</span>
        <button type="button" onClick={() => setOn(!on)} aria-pressed={on}>{on ? 'Lock' : 'Interact'}</button>
        <a href={url} target="_blank" rel="noopener">Open</a>
      </div>
      <div className={`frame${on ? ' on' : ''}`}>
        <iframe src={url} title={title} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms" />
      </div>
    </div>
  );
}

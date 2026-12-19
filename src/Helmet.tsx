import { useRef, useState } from 'react';
import { geo } from './geometry';

// Change these three colors to restyle the helmet. Logos and sponsor marks are left out on purpose.
const BASE = '#f2f5f6';   // shell
const ACCENT = '#00c9b7'; // teal band and vents
const DARK = '#14262b';   // chin guard

// A simple full-face racing helmet drawn in SVG. It drops onto your head when you hover your face (tap on phones).
export default function Helmet() {
  const { head, w, h } = geo;
  const [on, setOn] = useState(false);
  const pointer = useRef('mouse');
  const pos = { left: `${head.x / w * 100}%`, top: `${head.y / h * 100}%`, width: `${head.w / w * 100}%` };
  return (
    <>
    <button
      type="button"
      className="headhit"
      style={pos}
      aria-label="Put on the helmet"
      aria-pressed={on}
      onPointerDown={(e) => { pointer.current = e.pointerType; }}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(true); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOn(false); }}
      onClick={(e) => { if (pointer.current !== 'mouse' || e.detail === 0) setOn((v) => !v); }}
      onBlur={() => setOn(false)}
    />
    <svg
      className={'helmet' + (on ? ' on' : '')}
      viewBox="0 0 170 200"
      style={pos}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="hm-shell">
          <path d="M85 4C132 4 162 38 162 92V138C162 176 136 196 85 196C34 196 8 176 8 138V92C8 38 38 4 85 4Z" />
        </clipPath>
        <linearGradient id="hm-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={BASE} />
        </linearGradient>
        <linearGradient id="hm-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a1a22" stopOpacity=".34" />
          <stop offset="1" stopColor="#0a1a22" stopOpacity=".62" />
        </linearGradient>
      </defs>
      <ellipse cx="85" cy="198" rx="56" ry="3" fill="rgba(0,0,0,.18)" />
      <g clipPath="url(#hm-shell)">
        <path fillRule="evenodd" d="M85 4C132 4 162 38 162 92V138C162 176 136 196 85 196C34 196 8 176 8 138V92C8 38 38 4 85 4ZM22 80C22 68 32 62 46 62H124C138 62 148 68 148 80V108C148 122 138 130 124 130H46C32 130 22 122 22 108Z" fill="url(#hm-base)" />
        {/* center stripe: green, white, red */}
        <rect x="70" y="0" width="10" height="60" fill="#009246" />
        <rect x="80" y="0" width="10" height="60" fill="#ffffff" />
        <rect x="90" y="0" width="10" height="60" fill="#ce2b37" />
        {/* teal band across the forehead */}
        <path d="M0 50Q85 32 170 50V58Q85 40 0 58Z" fill={ACCENT} />
        {/* chin guard */}
        <path d="M0 146Q85 164 170 146V200H0Z" fill={DARK} />
        <path d="M0 146Q85 164 170 146" fill="none" stroke={ACCENT} strokeWidth="2.5" />
        <rect x="60" y="172" width="12" height="4" rx="2" fill={ACCENT} />
        <rect x="79" y="174" width="12" height="4" rx="2" fill={ACCENT} />
        <rect x="98" y="172" width="12" height="4" rx="2" fill={ACCENT} />
      </g>
      <path d="M85 4C132 4 162 38 162 92V138C162 176 136 196 85 196C34 196 8 176 8 138V92C8 38 38 4 85 4Z" fill="none" stroke="#9fb0b8" strokeWidth="2" />
      {/* smoked visor, see-through so your face still shows */}
      <path d="M22 80C22 68 32 62 46 62H124C138 62 148 68 148 80V108C148 122 138 130 124 130H46C32 130 22 122 22 108Z" fill="url(#hm-visor)" stroke="#0b1418" strokeWidth="3.5" />
      <path d="M40 66L74 66L52 126L34 126Z" fill="#fff" opacity=".16" />
    </svg>
    </>
  );
}
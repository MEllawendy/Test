// Shared UI primitives for ICRS

const { useState, useEffect, useRef, useMemo } = React;

// ————————————————————————————————————————————————————————————
// Logo
function RateLogo({ size = 22, color = 'var(--ink)' }) {
  // Reconstruction of the "rate" wordmark: heavy, blocky, slightly-squared sans
  return (
    <span style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size,
      letterSpacing: '-0.04em',
      color,
      lineHeight: 1,
      fontStretch: '125%',
      display: 'inline-block',
    }}>rate</span>
  );
}

// ————————————————————————————————————————————————————————————
// Status chip — uses brand accents
function Chip({ tone = 'neutral', children, dot = false, size = 'md' }) {
  const tones = {
    neutral: { bg: 'var(--surface-2)', fg: 'var(--ink-2)', border: 'var(--border)' },
    cream:   { bg: 'rgba(255, 253, 169, 0.45)', fg: '#6b5a00', border: 'rgba(180, 160, 0, 0.25)' },
    mint:    { bg: 'rgba(197, 242, 151, 0.4)', fg: '#355916', border: 'rgba(120, 160, 60, 0.3)' },
    sky:     { bg: 'rgba(179, 235, 255, 0.45)', fg: '#0d4a66', border: 'rgba(40, 120, 160, 0.25)' },
    maroon:  { bg: 'rgba(75, 28, 28, 0.08)', fg: 'var(--maroon)', border: 'rgba(75, 28, 28, 0.18)' },
    danger:  { bg: '#fbe9e6', fg: '#8a2817', border: '#e9bcb2' },
    solid:   { bg: 'var(--maroon)', fg: 'var(--cream)', border: 'var(--maroon)' },
  };
  const t = tones[tone] || tones.neutral;
  const pad = size === 'sm' ? '1px 7px' : '2px 9px';
  const fontSize = size === 'sm' ? 11 : 12;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: pad, fontSize, fontFamily: 'var(--font-mono)',
      background: t.bg, color: t.fg, border: `1px solid ${t.border}`,
      borderRadius: 3, lineHeight: 1.5, whiteSpace: 'nowrap',
      letterSpacing: '0.01em',
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 6, background: t.fg }} />}
      {children}
    </span>
  );
}

// Map stage → chip tone
function stageTone(stage) {
  if (/breach/i.test(stage)) return 'danger';
  if (/voting/i.test(stage)) return 'maroon';
  if (/approval|approved|publish/i.test(stage)) return 'mint';
  if (/additional|await/i.test(stage)) return 'cream';
  if (/review/i.test(stage)) return 'sky';
  return 'neutral';
}

// ————————————————————————————————————————————————————————————
// SLA bar
function SLABar({ pct, status = 'on-track', label }) {
  const colors = {
    'on-track': 'var(--mint-fg)',
    'at-risk': '#a8780a',
    'breached': '#a6301c',
  };
  const bg = {
    'on-track': 'rgba(197, 242, 151, 0.35)',
    'at-risk': 'rgba(255, 253, 169, 0.5)',
    'breached': '#f3dbd5',
  };
  const clampedPct = Math.min(100, pct);
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{
        height: 4, background: bg[status], borderRadius: 1,
        overflow: 'hidden', position: 'relative',
      }}>
        <div style={{
          width: `${clampedPct}%`, height: '100%',
          background: colors[status], transition: 'width .3s',
        }} />
        {status === 'breached' && <div style={{
          position: 'absolute', left: '100%', top: -1, width: 6, height: 6,
          background: colors[status], borderRadius: 6, transform: 'translateX(-50%)',
        }} />}
      </div>
      {label && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)' }}>
        {label}
      </div>}
    </div>
  );
}

// ————————————————————————————————————————————————————————————
// Section heading
function SectionHead({ label, title, actions, style }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
      borderBottom: '1px solid var(--border)', paddingBottom: 12, marginBottom: 20, ...style
    }}>
      <div>
        {label && <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase',
          letterSpacing: '0.1em', color: 'var(--ink-3)', marginBottom: 4,
        }}>{label}</div>}
        <h2 style={{ fontSize: 22, fontWeight: 500, margin: 0, letterSpacing: '-0.01em' }}>{title}</h2>
      </div>
      {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
    </div>
  );
}

// ————————————————————————————————————————————————————————————
// Buttons
function Button({ variant = 'secondary', size = 'md', children, onClick, icon, disabled, style, title }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontFamily: 'var(--font-sans)', fontSize: size === 'sm' ? 12 : 13,
    padding: size === 'sm' ? '5px 10px' : '7px 13px',
    border: '1px solid transparent', borderRadius: 4, cursor: 'pointer',
    fontWeight: 500, letterSpacing: '-0.005em',
    transition: 'background .12s, border-color .12s',
    opacity: disabled ? 0.5 : 1, pointerEvents: disabled ? 'none' : 'auto',
  };
  const variants = {
    primary: { background: 'var(--maroon)', color: 'var(--cream)', borderColor: 'var(--maroon)' },
    secondary: { background: 'var(--surface)', color: 'var(--ink)', borderColor: 'var(--border-strong)' },
    ghost: { background: 'transparent', color: 'var(--ink-2)', borderColor: 'transparent' },
    danger: { background: '#fff', color: '#8a2817', borderColor: '#e9bcb2' },
  };
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      style={{ ...base, ...variants[variant], ...style }}>
      {icon}{children}
    </button>
  );
}

// Small icon glyphs as inline SVG
const I = {
  search: <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  plus: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  chevRight: <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3.5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevDown: <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  bell: <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M4 7a4 4 0 118 0v3l1.5 2h-11L4 10V7z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6.5 13.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.3"/></svg>,
  doc: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M3 1h5l3 3v9H3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M8 1v3h3" stroke="currentColor" strokeWidth="1.2"/></svg>,
  check: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5L5 9l4.5-5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  x: <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  up: <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 2v6M2.5 4.5L5 2l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  down: <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 2v6M2.5 5.5L5 8l2.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  filter: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2 3h10M4 7h6M6 11h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  dots: <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="3" cy="7" r="1" fill="currentColor"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="11" cy="7" r="1" fill="currentColor"/></svg>,
  lock: <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="2.5" y="5.5" width="7" height="5" stroke="currentColor" strokeWidth="1.2"/><path d="M4 5.5V4a2 2 0 014 0v1.5" stroke="currentColor" strokeWidth="1.2"/></svg>,
  eye: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M1 7s2-4 6-4 6 4 6 4-2 4-6 4-6-4-6-4z" stroke="currentColor" strokeWidth="1.2"/><circle cx="7" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>,
  arrow: <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  grid: <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="2" y="2" width="4" height="4" stroke="currentColor" strokeWidth="1.2"/><rect x="8" y="2" width="4" height="4" stroke="currentColor" strokeWidth="1.2"/><rect x="2" y="8" width="4" height="4" stroke="currentColor" strokeWidth="1.2"/><rect x="8" y="8" width="4" height="4" stroke="currentColor" strokeWidth="1.2"/></svg>,
};

// ————————————————————————————————————————————————————————————
// Avatar
function Avatar({ initials, size = 26, color }) {
  const palette = ['#4B1C1C', '#355916', '#0d4a66', '#6b5a00', '#1a3a5c', '#5a2a5c'];
  const idx = initials ? (initials.charCodeAt(0) + initials.charCodeAt(1)) % palette.length : 0;
  return (
    <span style={{
      width: size, height: size, borderRadius: size,
      background: color || palette[idx], color: 'white',
      fontFamily: 'var(--font-mono)', fontSize: size * 0.38,
      fontWeight: 600, display: 'inline-flex', alignItems: 'center',
      justifyContent: 'center', letterSpacing: '0.02em', flexShrink: 0,
    }}>{initials}</span>
  );
}

// ————————————————————————————————————————————————————————————
// Card
function Card({ children, style, pad = 20 }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 5,
      padding: pad,
      ...style
    }}>{children}</div>
  );
}

// ————————————————————————————————————————————————————————————
// Metric tile
function Metric({ label, value, sub, tone = 'neutral', trend }) {
  const subColors = { up: 'var(--mint-fg)', down: '#a6301c', neutral: 'var(--ink-3)' };
  return (
    <div style={{
      padding: '14px 16px',
      borderRight: '1px solid var(--border)',
      flex: 1, minWidth: 0,
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
        letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6,
      }}>{label}</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500,
        letterSpacing: '-0.02em', lineHeight: 1, color: tone === 'maroon' ? 'var(--maroon)' : 'var(--ink)',
      }}>{value}</div>
      {sub && <div style={{
        fontSize: 11.5, color: subColors[trend || 'neutral'], marginTop: 6,
        fontFamily: 'var(--font-mono)',
      }}>{sub}</div>}
    </div>
  );
}

Object.assign(window, { RateLogo, Chip, SLABar, SectionHead, Button, I, Avatar, Card, Metric, stageTone });

// Shell: top nav, sidebar, main content area
import React, { useState } from 'react';
import { RateLogo, Chip, Avatar, I } from './ui.jsx';
import { NOTIFICATIONS, PERSONAS } from './data.jsx';

export function TopBar({ persona, onPersonaChange, route, onNav, onSearchFocus }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [personaOpen, setPersonaOpen] = useState(false);
  const unread = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <div style={{
      height: 52, borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', padding: '0 20px',
      background: 'var(--surface)', position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 24 }}>
        <RateLogo size={22} color="var(--maroon)" />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)',
          padding: '2px 6px', border: '1px solid var(--border-strong)', borderRadius: 3,
          letterSpacing: '0.08em', textTransform: 'uppercase', marginLeft: 2,
        }}>ICRS</span>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', gap: 2, flex: 1 }}>
        {getNavForPersona(persona).map(item => (
          <button key={item.id} onClick={() => onNav(item.id)}
            style={{
              fontFamily: 'var(--font-sans)', fontSize: 13,
              padding: '6px 11px', border: 'none', background: 'transparent',
              color: route === item.id ? 'var(--maroon)' : 'var(--ink-2)',
              fontWeight: route === item.id ? 600 : 400,
              cursor: 'pointer', borderRadius: 3,
              position: 'relative', letterSpacing: '-0.005em',
            }}>
            {item.label}
            {item.badge && <span style={{
              marginLeft: 6, fontFamily: 'var(--font-mono)', fontSize: 10,
              padding: '1px 5px', background: item.badgeTone === 'alert' ? '#a6301c' : 'var(--surface-2)',
              color: item.badgeTone === 'alert' ? 'white' : 'var(--ink-2)',
              borderRadius: 10, border: item.badgeTone === 'alert' ? 'none' : '1px solid var(--border)',
            }}>{item.badge}</span>}
            {route === item.id && <span style={{
              position: 'absolute', bottom: -13, left: '8%', right: '8%',
              height: 2, background: 'var(--maroon)',
            }} />}
          </button>
        ))}
      </nav>

      {/* Search */}
      <button onClick={onSearchFocus} style={{
        display: 'flex', alignItems: 'center', gap: 8,
        fontFamily: 'var(--font-sans)', fontSize: 12.5, color: 'var(--ink-3)',
        padding: '5px 10px 5px 10px', border: '1px solid var(--border)',
        background: 'var(--surface-2)', borderRadius: 4, cursor: 'pointer',
        width: 260, justifyContent: 'flex-start',
      }}>
        {I.search} <span>Search clients, cases, ratings…</span>
        <span style={{
          marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 10,
          padding: '1px 5px', background: 'white', border: '1px solid var(--border)',
          borderRadius: 2,
        }}>⌘K</span>
      </button>

      {/* Bell */}
      <div style={{ position: 'relative', marginLeft: 14 }}>
        <button onClick={() => setNotifOpen(o => !o)} style={{
          background: notifOpen ? 'var(--surface-2)' : 'transparent', border: '1px solid transparent',
          padding: 6, cursor: 'pointer', position: 'relative',
          color: 'var(--ink-2)', borderRadius: 3,
        }}>{I.bell}
          {unread > 0 && <span style={{
            position: 'absolute', top: 3, right: 3, width: 6, height: 6,
            borderRadius: 6, background: '#a6301c', border: '1.5px solid var(--surface)',
          }} />}
        </button>
        {notifOpen && <NotifPanel onClose={() => setNotifOpen(false)} />}
      </div>

      {/* Persona */}
      <div style={{ position: 'relative', marginLeft: 10 }}>
        <button onClick={() => setPersonaOpen(o => !o)} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: personaOpen ? 'var(--surface-2)' : 'transparent',
          border: '1px solid ' + (personaOpen ? 'var(--border)' : 'transparent'),
          padding: '4px 8px 4px 4px', cursor: 'pointer', borderRadius: 3,
        }}>
          <Avatar initials={PERSONAS[persona].initials} size={24} />
          <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{PERSONAS[persona].name}</div>
            <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>{PERSONAS[persona].role}</div>
          </div>
          <span style={{ color: 'var(--ink-3)', marginLeft: 2 }}>{I.chevDown}</span>
        </button>
        {personaOpen && (
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: 4,
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 4, boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
            minWidth: 260, zIndex: 50, overflow: 'hidden',
          }}>
            <div style={{ padding: '10px 14px 8px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--ink-3)' }}>Switch persona (demo)</div>
            </div>
            {Object.entries(PERSONAS).map(([key, p]) => (
              <button key={key} onClick={() => { onPersonaChange(key); setPersonaOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                  padding: '9px 14px', border: 'none',
                  background: persona === key ? 'var(--surface-2)' : 'transparent',
                  cursor: 'pointer', textAlign: 'left',
                  borderLeft: persona === key ? '2px solid var(--maroon)' : '2px solid transparent',
                }}>
                <Avatar initials={p.initials} size={26} />
                <div style={{ flex: 1, lineHeight: 1.25 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500 }}>{p.role}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{p.name} · {p.team}</div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--ink-3)' }}>{p.tier}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function NotifPanel({ onClose }) {
  return (
    <div style={{
      position: 'absolute', top: '100%', right: 0, marginTop: 4,
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 4, boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
      width: 380, zIndex: 50, overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Notifications</div>
        <button style={{ fontSize: 11, color: 'var(--ink-3)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-mono)' }}>Mark all read</button>
      </div>
      <div style={{ maxHeight: 440, overflowY: 'auto' }}>
        {NOTIFICATIONS.map((n, i) => (
          <div key={i} style={{
            padding: '10px 16px', borderBottom: '1px solid var(--border)',
            display: 'flex', gap: 10, cursor: 'pointer',
            background: n.unread ? 'rgba(255, 253, 169, 0.15)' : 'transparent',
          }}>
            <div style={{ width: 4, flexShrink: 0, background: n.unread ? 'var(--maroon)' : 'transparent', marginTop: 2, marginBottom: 2, borderRadius: 2 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                <Chip size="sm" tone={n.cat === 'SLA' ? 'danger' : n.cat === 'Committee' ? 'maroon' : 'neutral'}>{n.cat}</Chip>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)' }}>{n.ts}</span>
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 500, marginBottom: 2 }}>{n.title}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.45 }}>{n.body}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: '8px 16px', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <button onClick={onClose} style={{ fontSize: 12, color: 'var(--maroon)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>View all notifications →</button>
      </div>
    </div>
  );
}

function getNavForPersona(p) {
  const base = {
    'lead-analyst': [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'cases', label: 'Rating Cases' },
      { id: 'committee', label: 'Committee', badge: '2', badgeTone: 'alert' },
      { id: 'clients', label: 'Clients' },
      { id: 'ratings', label: 'Published Ratings' },
    ],
    'analyst': [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'cases', label: 'My Cases', badge: '4' },
      { id: 'ratings', label: 'Published Ratings' },
      { id: 'content', label: 'Research' },
    ],
    'bd-agent': [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'clients', label: 'Clients' },
      { id: 'leads', label: 'Leads', badge: '7' },
      { id: 'ratings', label: 'Published Ratings' },
    ],
    'compliance': [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'queue', label: 'Approval Queue', badge: '3', badgeTone: 'alert' },
      { id: 'cases', label: 'Rating Cases' },
      { id: 'audit', label: 'Audit Log' },
    ],
    'client-admin': [
      { id: 'dashboard', label: 'Overview' },
      { id: 'onboarding', label: 'Onboarding' },
      { id: 'cases', label: 'Rating Requests' },
      { id: 'ratings', label: 'My Ratings' },
      { id: 'content', label: 'Research' },
    ],
    'admin': [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'admin', label: 'Configuration' },
      { id: 'rbac', label: 'Roles & Permissions' },
      { id: 'workflows', label: 'Workflows' },
      { id: 'audit', label: 'Audit Log' },
    ],
  };
  return base[p] || base['lead-analyst'];
}

// Dashboard screens per persona
import React from 'react';
import { Card, Metric, Chip, SLABar, Avatar, I, stageTone } from './ui.jsx';
import { CASES, ACTIVITY } from './data.jsx';

export function DashLeadAnalyst({ onOpenCase, onNav }) {
  const myCases = CASES.filter(c => c.lead === 'Dina Farouk');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          Saturday, 18 April 2026
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 400, margin: 0, letterSpacing: '-0.02em' }}>
          Good morning, Dina.
        </h1>
        <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 4 }}>
          <span style={{ color: 'var(--maroon)', fontWeight: 500 }}>2 committee votes</span> need your attention, and <span style={{ color: '#a6301c', fontWeight: 500 }}>1 SLA is breached</span> on your team.
        </div>
      </div>

      {/* Metric strip */}
      <Card pad={0} style={{ display: 'flex', overflow: 'hidden' }}>
        <Metric label="Active Cases" value="12" sub="+2 this week" trend="up" />
        <Metric label="Awaiting My Review" value="4" sub="2 approaching SLA" trend="neutral" />
        <Metric label="In Committee Vote" value="2" tone="maroon" sub="Orascom · Juhayna" />
        <Metric label="SLA Breaches (30d)" value="1" sub="↓ 3 vs prior 30d" trend="up" />
        <div style={{ padding: '14px 16px', flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6 }}>Median TAT</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>
            18<span style={{ fontSize: 14, color: 'var(--ink-3)', marginLeft: 4 }}>days</span>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--mint-fg)', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
            Target: 21 · ↓ 28% YTD
          </div>
        </div>
      </Card>

      {/* Two-col layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        {/* Active cases table */}
        <Card pad={0}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>My active cases</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Corporate & Real Estate desk — cases you lead</div>
            </div>
            <button onClick={() => onNav('cases')} style={{ fontSize: 12, color: 'var(--maroon)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              View all {I.chevRight}
            </button>
          </div>
          <CaseTable cases={myCases} onOpenCase={onOpenCase} compact />
        </Card>

        {/* Committee inbox */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card pad={0}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: 6, background: 'var(--maroon)' }} />
              <div style={{ fontSize: 13, fontWeight: 600 }}>Committee inbox</div>
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>2 open votes</span>
            </div>
            <div style={{ padding: 14 }}>
              <CommitteeInboxItem
                caseId="CASE-2026-0418" client="Orascom Construction PLC"
                rating="AA-" period="FY 2026" deadline="1d 22h" status="voted"
                onOpen={() => onOpenCase('CASE-2026-0418')}
              />
              <CommitteeInboxItem
                caseId="CASE-2026-0424" client="Ezz Steel" rating="BBB"
                period="FY 2026" deadline="3d 4h" status="pending"
                onOpen={() => onOpenCase('CASE-2026-0418')}
              />
            </div>
          </Card>

          <Card pad={0}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Upcoming surveillance</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Within 60-day lead time</div>
            </div>
            <div style={{ padding: '4px 0' }}>
              {[
                { c: 'Madinet Nasr for Housing', date: '2026-06-15', days: 58 },
                { c: 'Orascom Construction PLC', date: '2026-06-30', days: 73 },
                { c: 'CIRA Securitization 2026-A', date: '2026-07-02', days: 75 },
              ].map((x, i) => (
                <div key={i} style={{ padding: '10px 18px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.c}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)' }}>{x.date}</div>
                  </div>
                  <Chip size="sm" tone={x.days < 60 ? 'cream' : 'neutral'}>{x.days}d</Chip>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Activity feed */}
      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Recent activity on your cases</div>
          <Chip tone="neutral" size="sm">Last 48h</Chip>
        </div>
        <div>
          {ACTIVITY.slice(0, 5).map((a, i) => (
            <div key={i} style={{
              padding: '12px 20px', display: 'flex', alignItems: 'flex-start', gap: 12,
              borderBottom: i < 4 ? '1px solid var(--border)' : 'none',
            }}>
              <Avatar initials={a.actor.split(' ').map(s => s[0]).join('')} size={26} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 500 }}>{a.actor}</span>
                  <span style={{ color: 'var(--ink-3)' }}> · {a.role} · </span>
                  {a.action}
                  <span style={{ color: 'var(--ink-3)' }}> on </span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--maroon)' }}>{a.entity}</span>
                </div>
                {a.comment && <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 3, fontStyle: 'italic' }}>"{a.comment}"</div>}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{a.ts.split(' ')[1]}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CommitteeInboxItem({ caseId, client, rating, period, deadline, status, onOpen }) {
  return (
    <div onClick={onOpen} style={{
      padding: 12, border: '1px solid var(--border)', borderRadius: 4, marginBottom: 8,
      cursor: 'pointer', transition: 'background .1s',
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)' }}>{caseId}</span>
        <Chip size="sm" tone={status === 'voted' ? 'mint' : 'maroon'} dot>
          {status === 'voted' ? 'You voted' : 'Vote required'}
        </Chip>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.35, marginBottom: 6 }}>{client}</div>
      <div style={{ display: 'flex', gap: 12, fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>
        <span>Proposed: <span style={{ color: 'var(--maroon)', fontWeight: 600 }}>{rating}</span></span>
        <span>{period}</span>
        <span style={{ marginLeft: 'auto' }}>Closes in {deadline}</span>
      </div>
    </div>
  );
}

export function CaseTable({ cases, onOpenCase, compact }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
      <thead>
        <tr style={{ textAlign: 'left' }}>
          {['Case', 'Client', 'Stage', 'Analyst', 'SLA', 'Period'].map(h => (
            <th key={h} style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
              letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
              padding: '10px 20px', borderBottom: '1px solid var(--border)',
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {cases.map(c => (
          <tr key={c.id} onClick={() => onOpenCase(c.id)} style={{ cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-2)' }}>
              {c.id.replace('CASE-', '')}
              {c.priority === 'High' && <Chip size="sm" tone="danger" style={{ marginLeft: 6 }}>High</Chip>}
            </td>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>
              <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 280 }}>{c.client}</div>
              <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{c.product} · {c.purpose}</div>
            </td>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)' }}>
              <Chip size="sm" tone={stageTone(c.stage)} dot>{c.stage}</Chip>
            </td>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', color: 'var(--ink-2)' }}>{c.analyst}</td>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', minWidth: 160 }}>
              <SLABar pct={c.sla.pct} status={c.sla.status} label={c.sla.label} />
            </td>
            <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-2)' }}>{c.period}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Other screens

function CasesListScreen({ onOpenCase, persona }) {
  const [filter, setFilter] = React.useState('all');
  const filterMap = {
    all: () => true,
    mine: c => persona === 'analyst' ? c.analyst === 'Hana Rashad' : c.lead === 'Dina Farouk',
    voting: c => /voting/i.test(c.stage),
    breached: c => c.sla.status === 'breached',
  };
  const filtered = CASES.filter(filterMap[filter]);
  return (
    <div>
      <SectionHead
        label="RATING WORKFLOW"
        title="Rating Cases"
        actions={
          <>
            <Button variant="secondary" size="sm" icon={I.filter}>All filters</Button>
            <Button variant="primary" size="sm" icon={I.plus}>New request</Button>
          </>
        }
      />

      <div style={{ display: 'flex', gap: 2, marginBottom: 16, borderBottom: '1px solid var(--border)' }}>
        {[
          { id: 'all', label: 'All cases', count: CASES.length },
          { id: 'mine', label: persona === 'analyst' ? 'Assigned to me' : 'On my desk', count: filterMap.mine(CASES[0]) ? CASES.filter(filterMap.mine).length : 0 },
          { id: 'voting', label: 'In voting', count: CASES.filter(filterMap.voting).length },
          { id: 'breached', label: 'SLA breached', count: CASES.filter(filterMap.breached).length, alert: true },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: '8px 14px', border: 'none', background: 'transparent',
            color: filter === f.id ? 'var(--ink)' : 'var(--ink-3)',
            fontWeight: filter === f.id ? 600 : 400,
            fontSize: 13, cursor: 'pointer',
            borderBottom: filter === f.id ? '2px solid var(--maroon)' : '2px solid transparent',
            marginBottom: -1, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {f.label}
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 10.5,
              padding: '1px 6px', background: f.alert && f.count > 0 ? '#a6301c' : 'var(--surface-2)',
              color: f.alert && f.count > 0 ? 'white' : 'var(--ink-3)', borderRadius: 10,
            }}>{f.count}</span>
          </button>
        ))}
      </div>

      <Card pad={0}>
        <CaseTable cases={filtered} onOpenCase={onOpenCase} />
      </Card>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function RatingsScreen({ persona }) {
  const [q, setQ] = React.useState('');
  const canSeePrivate = persona !== 'client-admin'; // simplified
  const filtered = RATINGS.filter(r => !q || r.company.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <SectionHead
        label="PUBLIC & PRIVATE"
        title="Published Ratings"
        actions={
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>
              {filtered.length} of {RATINGS.length} ratings
            </span>
          </div>
        }
      />

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 4, padding: '6px 12px' }}>
          <span style={{ color: 'var(--ink-3)' }}>{I.search}</span>
          <input
            value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search by company, sector, or rating grade…"
            style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: 13 }}
          />
        </div>
        <Button variant="secondary" size="sm" icon={I.filter}>Product</Button>
        <Button variant="secondary" size="sm" icon={I.filter}>Sector</Button>
        <Button variant="secondary" size="sm" icon={I.filter}>Year</Button>
      </div>

      <Card pad={0}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr>
              {['Company', 'Period', 'Rating', 'Outlook', 'Watch', 'ST', 'Type', 'Access', 'Published'].map(h => (
                <th key={h} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                  letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                  padding: '10px 16px', borderBottom: '1px solid var(--border)', textAlign: 'left',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => {
              const isPrivate = r.privacy === 'Private';
              return (
                <tr key={i} style={{ cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>
                    {isPrivate && <span style={{ color: 'var(--ink-3)', marginRight: 6, verticalAlign: 'middle' }}>{I.lock}</span>}
                    {r.company}
                    {r.originator !== '—' && <div style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>Originator: {r.originator}</div>}
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>{r.period}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color: isPrivate ? 'var(--ink-3)' : 'var(--maroon)', letterSpacing: '-0.01em' }}>
                    {isPrivate ? '—' : r.rating}
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                    {isPrivate ? <span style={{ color: 'var(--ink-3)' }}>—</span> : <Chip size="sm" tone={r.outlook === 'Negative' ? 'danger' : r.outlook === 'Positive' ? 'mint' : 'neutral'}>{r.outlook}</Chip>}
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', color: 'var(--ink-3)' }}>
                    {isPrivate ? '—' : (r.watch === '—' ? <span style={{ color: 'var(--ink-3)' }}>—</span> : <Chip size="sm" tone="cream">{r.watch}</Chip>)}
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: isPrivate ? 'var(--ink-3)' : 'var(--ink-2)' }}>{isPrivate ? '—' : r.st}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: 11.5, color: 'var(--ink-2)' }}>{r.solicited}</td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                    {isPrivate ? <Chip size="sm" tone="maroon" dot>Private</Chip> : <Chip size="sm" tone="sky">Public</Chip>}
                  </td>
                  <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{r.published}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {persona === 'client-admin' && (
        <div style={{ marginTop: 14, padding: 14, background: 'rgba(179, 235, 255, 0.2)', border: '1px solid rgba(40, 120, 160, 0.2)', borderRadius: 5, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
          <strong style={{ color: '#0d4a66' }}>Privacy note:</strong> Private ratings visible only to their owning client. Grades and outlook are masked.
          Full PDFs on public ratings are available to all logged-in users.
        </div>
      )}
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function ClientsScreen({ onOpenClient }) {
  return (
    <div>
      <SectionHead
        label="CLIENT PORTFOLIO"
        title="Clients"
        actions={<>
          <Button variant="secondary" size="sm" icon={I.filter}>Filters</Button>
          <Button variant="primary" size="sm" icon={I.plus}>New client</Button>
        </>}
      />
      <Card pad={0}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr>
              {['Client ID', 'Name', 'Product', 'Sector', 'Status', 'BD', 'Lead Analyst', 'Last Rating'].map(h => (
                <th key={h} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                  letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                  padding: '10px 18px', borderBottom: '1px solid var(--border)', textAlign: 'left',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLIENTS.map(c => (
              <tr key={c.id} style={{ cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-2)' }}>{c.id}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}><Chip size="sm" tone="neutral">{c.product}</Chip></td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)' }}>{c.sector}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>
                  <Chip size="sm" tone={
                    c.status === 'Active' ? 'mint' :
                    c.status === 'Onboarding' ? 'sky' :
                    c.status === 'Pending Approval' ? 'cream' : 'neutral'
                  } dot>{c.status}</Chip>
                </td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)' }}>{c.assignedBD}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)' }}>{c.assignedLead}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)' }}>
                  {c.lastRating !== '—' ? <span style={{ color: 'var(--maroon)', fontWeight: 600 }}>{c.lastRating}</span> : <span style={{ color: 'var(--ink-3)' }}>—</span>}
                  <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{c.lastRatingDate}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function ClientAdminDashboard({ onNav, onOpenCase }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          ORASCOM CONSTRUCTION PLC · CLT-00147
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 400, margin: 0, letterSpacing: '-0.02em' }}>
          Welcome back, Tarek.
        </h1>
        <div style={{ fontSize: 13.5, color: 'var(--ink-2)', marginTop: 4 }}>
          Your FY 2026 rating is in committee review. We'll notify you when it's ready for your review.
        </div>
      </div>

      {/* Current rating card */}
      <Card style={{ background: 'linear-gradient(180deg, rgba(75,28,28,0.02), var(--surface))', borderTop: '3px solid var(--maroon)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 20, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ink-3)', marginBottom: 4 }}>Current public rating · FY 2025</div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>Orascom Construction PLC</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3, fontFamily: 'var(--font-mono)' }}>Published 14 Nov 2025 · Next surveillance FY 2026</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6 }}>Rating</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 38, fontWeight: 500, color: 'var(--maroon)', letterSpacing: '-0.03em', lineHeight: 1 }}>AA−</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6 }}>Outlook</div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>Stable</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6 }}>Short-term</div>
            <div style={{ fontSize: 17, fontWeight: 500 }}>IG 1</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Button variant="secondary" size="sm" icon={I.doc}>Download report</Button>
          </div>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* In progress */}
        <Card pad={0}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>In progress</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Current rating engagements</div>
          </div>
          <div style={{ padding: 16 }}>
            <div onClick={() => onOpenCase('CASE-2026-0418')} style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 5, cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', marginBottom: 2 }}>CASE-2026-0418</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>FY 2026 Annual Surveillance</div>
                </div>
                <Chip tone="maroon" dot>In committee vote</Chip>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', marginBottom: 12 }}>
                Your assigned analyst is Hana Rashad. The committee is reviewing the proposed rating.
              </div>
              {/* Client-visible progress */}
              <div style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
                {['Submitted', 'Analyst Review', 'Committee', 'Your Approval', 'Published'].map((s, i) => {
                  const done = i < 2;
                  const cur = i === 2;
                  return (
                    <React.Fragment key={i}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: '0 0 auto', minWidth: 80 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 10, background: cur ? 'var(--maroon)' : done ? 'var(--mint-fg)' : 'var(--surface-2)', border: !done && !cur ? '1px solid var(--border-strong)' : 'none' }} />
                        <div style={{ fontSize: 10.5, color: cur ? 'var(--maroon)' : 'var(--ink-3)', fontWeight: cur ? 600 : 400, marginTop: 5, textAlign: 'center' }}>{s}</div>
                      </div>
                      {i < 4 && <div style={{ flex: 1, height: 1, background: done ? 'var(--mint-fg)' : 'var(--border)', marginTop: -15 }} />}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </Card>

        {/* Action required */}
        <Card pad={0} style={{ borderColor: 'rgba(168, 120, 10, 0.4)' }}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 8, background: '#a8780a' }} />
            <div style={{ fontSize: 13, fontWeight: 600 }}>Action required</div>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ padding: 14, background: 'rgba(255, 253, 169, 0.25)', border: '1px dashed rgba(180, 160, 0, 0.4)', borderRadius: 5 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Complete onboarding IRL</div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55, marginBottom: 10 }}>
                You've completed 5 of 8 sections. <strong>Breakdowns</strong>, <strong>Governance & ESG</strong>, and <strong>Documents Required</strong> remain.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ flex: 1, height: 6, background: 'rgba(180,160,0,0.2)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: '62%', height: '100%', background: 'var(--maroon)' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-2)' }}>62%</span>
              </div>
              <Button variant="primary" size="sm" onClick={() => onNav('onboarding')}>Continue →</Button>
            </div>
          </div>
        </Card>
      </div>

      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Your rating history</div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <tbody>
            {[
              { period: 'FY 2025', rating: 'AA−', outlook: 'Stable', watch: '—', pub: '14 Nov 2025' },
              { period: 'FY 2024', rating: 'A+', outlook: 'Positive', watch: '—', pub: '22 Oct 2024' },
              { period: 'FY 2023', rating: 'A', outlook: 'Stable', watch: '—', pub: '18 Nov 2023' },
              { period: 'FY 2022', rating: 'A', outlook: 'Stable', watch: '—', pub: '04 Dec 2022' },
            ].map((r, i, arr) => (
              <tr key={i}>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-2)' }}>{r.period}</td>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--maroon)' }}>{r.rating}</td>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none' }}><Chip size="sm" tone={r.outlook === 'Positive' ? 'mint' : 'neutral'}>{r.outlook}</Chip></td>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', color: 'var(--ink-3)' }}>{r.watch}</td>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>{r.pub}</td>
                <td style={{ padding: '12px 20px', borderBottom: i < arr.length - 1 ? '1px solid var(--border)' : 'none', textAlign: 'right' }}>
                  <Button variant="ghost" size="sm" icon={I.doc}>PDF</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function OnboardingScreen() {
  const [activeSection, setActiveSection] = React.useState('governance');
  return (
    <div>
      <SectionHead
        label="CLIENT ONBOARDING"
        title="Information Request List (IRL)"
        actions={<>
          <Button variant="ghost" size="sm">Save draft</Button>
          <Button variant="primary" size="sm">Submit for review</Button>
        </>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 300px', gap: 20 }}>
        {/* Left: section nav */}
        <Card pad={0}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 4 }}>Progress</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, height: 6, background: 'var(--surface-2)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: '62%', height: '100%', background: 'var(--maroon)' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600 }}>62%</span>
            </div>
          </div>
          {IRL_SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%',
              padding: '10px 16px', border: 'none',
              background: activeSection === s.id ? 'var(--surface-2)' : 'transparent',
              borderLeft: activeSection === s.id ? '3px solid var(--maroon)' : '3px solid transparent',
              cursor: 'pointer', textAlign: 'left',
              borderBottom: '1px solid var(--border)',
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: 18, flexShrink: 0,
                background: s.complete ? 'var(--mint-fg)' : 'var(--surface)',
                border: s.complete ? 'none' : '1.5px solid var(--border-strong)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                color: 'white',
              }}>
                {s.complete && <span style={{ transform: 'scale(0.7)' }}>{I.check}</span>}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: activeSection === s.id ? 500 : 400, lineHeight: 1.35 }}>{s.title}</div>
                <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{s.questions} questions</div>
              </div>
            </button>
          ))}
        </Card>

        {/* Middle: form */}
        <Card>
          <div style={{ marginBottom: 18, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 4 }}>SECTION 7 of 8</div>
            <h2 style={{ fontSize: 20, fontWeight: 500, margin: 0, letterSpacing: '-0.01em' }}>Governance, Management & ESG</h2>
            <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>Organizational structure, key personnel, board composition, internal controls, and ESG policies.</div>
          </div>

          <FormField label="Organizational Structure (upload PDF)" type="doc" hint="Latest org chart as of FY 2025." />
          <FormField label="Number of employees" type="int" value="2,840" />
          <FormField label="Is the company publicly traded on a stock exchange?" type="yesno" value="Yes" />
          <FormField label="Stock ticker (if applicable)" type="text" value="ORAS" conditional />
          <FormField label="Ownership Type" type="select" value="Public" options={['Private', 'Public', 'Family-owned', 'Government', 'Other']} />

          <div style={{ marginTop: 20, marginBottom: 10, fontSize: 13, fontWeight: 600, color: 'var(--maroon)' }}>Key Management Personnel — CEO</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormField label="Full Name" type="text" value="Osama Bishai" />
            <FormField label="Years in role" type="int" value="12" />
            <FormField label="Prior role / Company" type="text" value="CEO, OC Group — Egypt operations" />
            <FormField label="Nationality" type="select" value="Egyptian" />
          </div>

          <div style={{ marginTop: 20, marginBottom: 10, fontSize: 13, fontWeight: 600, color: 'var(--maroon)' }}>Governance Committees (check all that apply)</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {['Audit', 'Risk', 'Remuneration/Nomination', 'ESG/Sustainability', 'Compliance/Legal', 'Other'].map(c => (
              <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 4, fontSize: 12.5, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked={['Audit', 'Risk', 'ESG/Sustainability'].includes(c)} style={{ accentColor: 'var(--maroon)' }} />
                {c}
              </label>
            ))}
          </div>
        </Card>

        {/* Right: help & status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 10 }}>Review status</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, marginBottom: 12 }}>
              Your submission will be reviewed in parallel by <strong>BD Lead</strong> and <strong>Compliance</strong>.
              Typical TAT is 3 working days.
            </div>
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <Avatar initials="YM" size={22} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>Youssef Mansour</div>
                  <div style={{ color: 'var(--ink-3)', fontSize: 11 }}>BD Agent · Assigned</div>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 10 }}>Need help?</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>
              Reach out to Youssef directly at <span style={{ color: 'var(--maroon)' }}>y.mansour@rate.eg</span> with any onboarding questions.
              All fields comply with FRA retention rules (minimum 5 years post-termination).
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, type, value, hint, conditional, options }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 5 }}>
        <label style={{ fontSize: 12, fontWeight: 500 }}>
          {label}
          {conditional && <Chip size="sm" tone="sky" style={{ marginLeft: 6 }}>Conditional</Chip>}
        </label>
        {hint && <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{hint}</span>}
      </div>
      {type === 'text' && <input defaultValue={value} style={inputStyle} />}
      {type === 'int' && <input defaultValue={value} style={inputStyle} />}
      {type === 'select' && (
        <select defaultValue={value} style={inputStyle}>
          {(options || [value]).map(o => <option key={o}>{o}</option>)}
        </select>
      )}
      {type === 'yesno' && (
        <div style={{ display: 'flex', gap: 8 }}>
          {['Yes', 'No'].map(v => (
            <label key={v} style={{
              padding: '6px 14px', border: '1px solid var(--border-strong)', borderRadius: 4,
              cursor: 'pointer', fontSize: 12.5,
              background: value === v ? 'rgba(75, 28, 28, 0.05)' : 'var(--surface)',
              color: value === v ? 'var(--maroon)' : 'var(--ink)',
              fontWeight: value === v ? 600 : 400,
              borderColor: value === v ? 'var(--maroon)' : 'var(--border-strong)',
            }}>
              <input type="radio" defaultChecked={value === v} style={{ display: 'none' }} />
              {v}
            </label>
          ))}
        </div>
      )}
      {type === 'doc' && (
        <div style={{
          border: '1.5px dashed var(--border-strong)', borderRadius: 4, padding: 16,
          textAlign: 'center', background: 'var(--surface-2)', color: 'var(--ink-3)', fontSize: 12,
        }}>
          Drag a file here or <span style={{ color: 'var(--maroon)', fontWeight: 500, cursor: 'pointer' }}>click to browse</span>
          <div style={{ fontSize: 11, marginTop: 3 }}>PDF / DOCX · max 25 MB</div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '7px 10px',
  border: '1px solid var(--border-strong)', borderRadius: 4,
  fontFamily: 'var(--font-sans)', fontSize: 12.5,
  background: 'var(--surface)', color: 'var(--ink)',
  boxSizing: 'border-box', outline: 'none',
};

// ————————————————————————————————————————————————————————————
// BD agent dashboard
function DashBD({ onOpenCase, onNav }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>
          Saturday, 18 April 2026 · BD pipeline
        </div>
        <h1 style={{ fontSize: 30, fontWeight: 400, margin: 0, letterSpacing: '-0.02em' }}>Good morning, Youssef.</h1>
        <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 4 }}>
          <span style={{ color: 'var(--maroon)', fontWeight: 500 }}>7 ad-hoc leads</span> waiting for first contact, and
          <span style={{ fontWeight: 500 }}> 3 contract renewals</span> fall within the 60-day window.
        </div>
      </div>

      <Card pad={0} style={{ display: 'flex', overflow: 'hidden' }}>
        <Metric label="Assigned clients" value="14" sub="2 in onboarding" />
        <Metric label="Ad-hoc leads" value="7" tone="maroon" sub="3 new since yesterday" trend="up" />
        <Metric label="Conversions MTD" value="2" sub="of 4 target" />
        <Metric label="Renewals ≤60d" value="3" sub="1 overdue outreach" trend="down" />
        <Metric label="Onboarding SLA" value="94%" sub="on-time, trailing 90d" trend="up" />
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <Card pad={0}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Ad-hoc leads · Inquired about rating</div>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
            <tbody>
              {[
                { name: 'Hussein Abaza', company: 'Delta Sugar Co.', products: 'Corporate', when: '2h ago', st: 'New' },
                { name: 'Rana Sami', company: 'MTI Holdings', products: 'Corporate · NBFI', when: '5h ago', st: 'New' },
                { name: 'Khaled Helmy', company: 'Cairo Logistics Hub', products: 'Corporate', when: 'Yesterday', st: 'Contacted' },
                { name: 'Dina Magdy', company: 'Nile Bio-Pharma', products: 'Corporate', when: '2 days ago', st: 'Contacted' },
              ].map((l, i) => (
                <tr key={i}>
                  <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', width: 30 }}>
                    <Avatar initials={l.name.split(' ').map(s => s[0]).join('')} size={28} />
                  </td>
                  <td style={{ padding: '12px 12px 12px 0', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500 }}>{l.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{l.company} · {l.products}</div>
                  </td>
                  <td style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>
                    <Chip size="sm" tone={l.st === 'New' ? 'maroon' : 'neutral'} dot>{l.st}</Chip>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)', marginTop: 4 }}>{l.when}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card pad={0}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Clients in onboarding</div>
          </div>
          <div style={{ padding: 14 }}>
            {CLIENTS.filter(c => !c.onboarded).map(c => (
              <div key={c.id} style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 4, marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{c.id}</div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                  </div>
                  <Chip size="sm" tone={c.status === 'Pending Approval' ? 'cream' : 'sky'} dot>{c.status}</Chip>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, height: 5, background: 'var(--surface-2)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: c.status === 'Pending Approval' ? '85%' : '62%', height: '100%', background: 'var(--maroon)' }}/>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>
                    {c.status === 'Pending Approval' ? '85% · awaiting BD + Compliance' : '62% · IRL in progress'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
// Admin / configuration screen
function AdminScreen() {
  const [tab, setTab] = React.useState('workflows');
  return (
    <div>
      <SectionHead
        label="PLATFORM CONFIGURATION"
        title="Admin Panel"
        actions={<Chip tone="solid">App Admin · Nadia Farid</Chip>}
      />

      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
        {[
          { id: 'workflows', label: 'Approval Workflows' },
          { id: 'sla', label: 'SLA Engine' },
          { id: 'forms', label: 'Forms (IRL)' },
          { id: 'rbac', label: 'Roles & Permissions' },
          { id: 'lookups', label: 'Lookup Lists' },
          { id: 'notif', label: 'Notification Templates' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            padding: '10px 14px', border: 'none', background: 'transparent',
            color: tab === t.id ? 'var(--ink)' : 'var(--ink-3)',
            fontWeight: tab === t.id ? 600 : 400, cursor: 'pointer',
            borderBottom: tab === t.id ? '2px solid var(--maroon)' : '2px solid transparent',
            marginBottom: -1,
          }}>{t.label}</button>
        ))}
      </div>

      {tab === 'workflows' && <WorkflowConfig />}
      {tab === 'sla' && <SLAConfig />}
      {tab === 'rbac' && <RBACConfig />}
      {tab === 'lookups' && <LookupsConfig />}
      {tab === 'forms' && <FormsConfig />}
      {tab === 'notif' && <NotifConfig />}
    </div>
  );
}

function WorkflowConfig() {
  const stages = [
    { name: 'BD Lead approval', perm: 'approve_onboarding_stage_1', sla: '3 wd', parallel: true, rejection: 'Return to submitter' },
    { name: 'Compliance approval', perm: 'approve_onboarding_compliance', sla: '3 wd', parallel: true, rejection: 'Return to submitter' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20 }}>
      <Card pad={0}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Workflow templates</div>
        {['Onboarding Approval v1', 'Rating Request Intake v1', 'Committee Pack Review v1', 'Voting Committee v1', 'Press Release Review v1'].map((w, i) => (
          <div key={w} style={{
            padding: '12px 16px', borderLeft: i === 0 ? '3px solid var(--maroon)' : '3px solid transparent',
            background: i === 0 ? 'var(--surface-2)' : 'transparent',
            borderBottom: '1px solid var(--border)', cursor: 'pointer',
          }}>
            <div style={{ fontSize: 12.5, fontWeight: i === 0 ? 500 : 400 }}>{w}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
              v{2 + i}.{1} · active · {2 + i} instances in-flight
            </div>
          </div>
        ))}
      </Card>

      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Onboarding Approval v1</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>2 stages · parallel gate · default workflow</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Button variant="secondary" size="sm">Clone</Button>
            <Button variant="primary" size="sm">Edit</Button>
          </div>
        </div>
        <div style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'rgba(179, 235, 255, 0.2)', border: '1px solid rgba(40, 120, 160, 0.2)', borderRadius: 4, marginBottom: 16, fontSize: 12.5 }}>
            <span style={{ color: '#0d4a66' }}>{I.grid}</span>
            <span>Parallel gate — all stages below must approve for the workflow to advance. Any can push back.</span>
          </div>
          {stages.map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: 14, border: '1px solid var(--border)', borderRadius: 4, marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: 'var(--maroon)', minWidth: 28 }}>1{String.fromCharCode(97 + i)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>{s.name}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, fontSize: 11.5 }}>
                  <div>
                    <div style={{ color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Permission</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, marginTop: 2 }}>{s.perm}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em' }}>SLA</div>
                    <div style={{ marginTop: 2 }}>{s.sla}</div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em' }}>On rejection</div>
                    <div style={{ marginTop: 2 }}>{s.rejection}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <Button variant="ghost" size="sm" icon={I.plus} style={{ marginTop: 4 }}>Add stage</Button>
        </div>
      </Card>
    </div>
  );
}

function SLAConfig() {
  const slas = [
    { stage: 'Onboarding: BD Lead approval', dur: '3 wd', esc: 'BD Head → CEO', rem: '50/75/100%' },
    { stage: 'Onboarding: Compliance approval', dur: '3 wd', esc: 'Head of Compliance → CEO', rem: '50/75/100%' },
    { stage: 'Rating: Analyst assignment', dur: '1 wd', esc: 'Head of Rating → CRO', rem: '75/100%' },
    { stage: 'Rating: Analyst doc review', dur: '5 wd', esc: 'Primary Analyst → CRO', rem: '50/75/100%' },
    { stage: 'Committee Pack: Lead review', dur: '3 wd', esc: 'Primary Analyst → CRO', rem: '50/75/100%' },
    { stage: 'Voting Committee: quorum window', dur: '5 wd', esc: 'Head of Rating → CRO', rem: '50/75/100%' },
    { stage: 'Press Release: Lead review', dur: '2 wd', esc: 'Primary Analyst → CRO', rem: '50/75/100%' },
    { stage: 'Press Release: Client approval', dur: '3 wd', esc: 'Auto-approve on timeout', rem: '50/75%' },
    { stage: 'Surveillance reminder lead time', dur: '2 mo', esc: 'Reminder only', rem: 'Single' },
  ];
  return (
    <Card pad={0}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Default SLAs — 9 configured</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>All values editable. Changes apply to new workflow instances only.</div>
        </div>
        <Button variant="secondary" size="sm" icon={I.plus}>Add SLA</Button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
        <thead>
          <tr>
            {['Stage / Timer', 'Duration', 'Reminders', 'Escalation path', ''].map(h => (
              <th key={h} style={{
                fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                padding: '10px 20px', borderBottom: '1px solid var(--border)', textAlign: 'left',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slas.map((s, i) => (
            <tr key={i}>
              <td style={{ padding: '11px 20px', borderBottom: '1px solid var(--border)', fontSize: 12.5 }}>{s.stage}</td>
              <td style={{ padding: '11px 20px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--maroon)', fontWeight: 500 }}>{s.dur}</td>
              <td style={{ padding: '11px 20px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>{s.rem}</td>
              <td style={{ padding: '11px 20px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)' }}>{s.esc}</td>
              <td style={{ padding: '11px 20px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>
                <Button variant="ghost" size="sm">Edit</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function RBACConfig() {
  const roles = [
    { name: 'App Admin', users: 2, perms: 47, tag: 'Core' },
    { name: 'BD Agent', users: 6, perms: 12, tag: '' },
    { name: 'BD Manager', users: 2, perms: 18, tag: '' },
    { name: 'Analyst I', users: 7, perms: 14, tag: '' },
    { name: 'Analyst II', users: 4, perms: 16, tag: '' },
    { name: 'Lead Analyst', users: 3, perms: 22, tag: '' },
    { name: 'Primary Analyst', users: 2, perms: 26, tag: '' },
    { name: 'CRO', users: 1, perms: 32, tag: 'Core' },
    { name: 'Compliance Officer', users: 3, perms: 15, tag: '' },
    { name: 'Client Admin', users: 14, perms: 9, tag: 'Client-side' },
    { name: 'Client Sub-user', users: 38, perms: 6, tag: 'Client-side' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Roles ({roles.length})</div>
          <Button variant="secondary" size="sm" icon={I.plus}>New role</Button>
        </div>
        {roles.map((r, i) => (
          <div key={r.name} style={{
            padding: '11px 20px', borderBottom: i < roles.length - 1 ? '1px solid var(--border)' : 'none',
            display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                {r.name}
                {r.tag && <Chip size="sm" tone={r.tag === 'Core' ? 'maroon' : 'neutral'}>{r.tag}</Chip>}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>
                {r.users} users · {r.perms} permissions
              </div>
            </div>
            <span style={{ color: 'var(--ink-3)' }}>{I.chevRight}</span>
          </div>
        ))}
      </Card>

      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Lead Analyst — permissions</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>22 of 184 permissions granted · 3 users assigned</div>
        </div>
        <div style={{ padding: '10px 4px 4px' }}>
          {[
            { group: 'Client Management', perms: [['view_client (all)', true], ['edit_client', false], ['assign_bd', false]] },
            { group: 'Rating Workflow', perms: [['assign_analyst', true], ['create_rating_request_on_behalf', true], ['reassign_stage', true]] },
            { group: 'Committee Pack', perms: [['review_committee_pack', true], ['pushback_committee_pack', true], ['approve_committee_pack_for_vote', true]] },
            { group: 'Voting', perms: [['vote_committee', true], ['configure_quorum', false]] },
            { group: 'Press Release', perms: [['review_press_release', true], ['approve_press_release', true]] },
          ].map(g => (
            <div key={g.group} style={{ marginBottom: 8 }}>
              <div style={{ padding: '6px 18px', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{g.group}</div>
              {g.perms.map(([p, granted]) => (
                <div key={p} style={{ padding: '5px 18px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                  <input type="checkbox" defaultChecked={granted} style={{ accentColor: 'var(--maroon)' }} />
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{p}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function LookupsConfig() {
  const [list, setList] = React.useState('rating-scale');
  const lists = {
    'rating-scale': { name: 'Long-Term Rating Scale', entries: ['AAA', 'AA+', 'AA', 'AA−', 'A+', 'A', 'A−', 'BBB+', 'BBB', 'BBB−', 'BB+', 'BB', 'BB−', 'B+', 'B', 'B−', 'CCC', 'CC', 'C', 'D'] },
    'outlook': { name: 'Outlook', entries: ['Stable', 'Positive', 'Negative', 'Evolving', 'N/A'] },
    'credit-watch': { name: 'Credit Watch', entries: ['Positive', 'Negative', 'Evolving', 'N/A'] },
    'st-rating': { name: 'Short-Term Rating', entries: ['IG 1', 'IG 2', 'SIG 1', 'SIG 2', 'SIG 3', 'SIG 4', 'Unrated'] },
    'products': { name: 'Products', entries: ['Corporate', 'NBFI', 'Structured Finance (Debt Issuance)', 'Portfolio'] },
    'purpose': { name: 'Purpose of Credit Rating', entries: ['Bond Issuance', 'Securitization', 'Commercial Paper', 'Corporate Public Rating', 'Private Rating'] },
    'sectors': { name: 'Sectors', entries: ['Banking', 'Leasing', 'Real Estate', 'Construction & Engineering', 'Food & Beverages', 'Pharmaceuticals', 'Oil & Gas', 'Retail', 'Telecommunications', 'Utilities', 'Healthcare', 'Education'] },
    'ownership': { name: 'Ownership Type', entries: ['Private', 'Public', 'Family-owned', 'Government', 'Other'] },
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 20 }}>
      <Card pad={0}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', fontSize: 13, fontWeight: 600 }}>Reference lists ({Object.keys(lists).length})</div>
        {Object.entries(lists).map(([key, l]) => (
          <button key={key} onClick={() => setList(key)} style={{
            display: 'block', width: '100%', textAlign: 'left',
            padding: '10px 16px', border: 'none',
            borderLeft: list === key ? '3px solid var(--maroon)' : '3px solid transparent',
            background: list === key ? 'var(--surface-2)' : 'transparent',
            cursor: 'pointer', borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ fontSize: 12.5, fontWeight: list === key ? 500 : 400 }}>{l.name}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{l.entries.length} entries</div>
          </button>
        ))}
      </Card>

      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{lists[list].name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Editing affects forms and pickers system-wide. Deactivated entries preserve historical references.</div>
          </div>
          <Button variant="secondary" size="sm" icon={I.plus}>Add entry</Button>
        </div>
        <div style={{ padding: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {lists[list].entries.map((e, i) => (
            <span key={i} style={{
              padding: '5px 10px 5px 14px', border: '1px solid var(--border-strong)', borderRadius: 3,
              fontFamily: 'var(--font-mono)', fontSize: 12,
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--surface)',
            }}>
              {e}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--ink-3)' }}>{String(i + 1).padStart(2, '0')}</span>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 0, marginLeft: 2 }}>{I.x}</button>
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FormsConfig() {
  return (
    <Card style={{ textAlign: 'center', padding: 60, color: 'var(--ink-3)' }}>
      <div style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 8 }}>Forms Builder</div>
      <div style={{ fontSize: 12 }}>Admin-configurable IRL & Rating Request forms — drag-and-drop builder, 12 input types supported, per-question conditional visibility.</div>
    </Card>
  );
}

function NotifConfig() {
  return (
    <Card style={{ textAlign: 'center', padding: 60, color: 'var(--ink-3)' }}>
      <div style={{ fontSize: 14, color: 'var(--ink-2)', marginBottom: 8 }}>Notification Templates</div>
      <div style={{ fontSize: 12 }}>47 events in the catalog. Edit email subject, body, and in-portal message per event. Placeholders substitute at send time.</div>
    </Card>
  );
}

Object.assign(window, { CasesListScreen, RatingsScreen, ClientsScreen, ClientAdminDashboard, OnboardingScreen, DashBD, AdminScreen });

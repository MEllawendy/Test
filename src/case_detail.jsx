// Case detail page — the centerpiece screen

function CaseDetail({ caseId, onBack, onPersonaChange }) {
  const [tab, setTab] = React.useState('vote');
  const [myVote, setMyVote] = React.useState(null); // 'Approve' | 'Object' | null
  const [voteComment, setVoteComment] = React.useState('');
  const [showVoteModal, setShowVoteModal] = React.useState(false);
  const [committee, setCommittee] = React.useState(COMMITTEE);
  const c = CASES.find(x => x.id === caseId) || CASES[0];

  function castVote(choice) {
    const updated = committee.map(m =>
      m.name === 'Dina Farouk'
        ? { ...m, vote: choice, comment: voteComment || (choice === 'Approve' ? 'Concur with analysis.' : 'Please revise.'), time: '2026-04-18 14:22' }
        : m
    );
    setCommittee(updated);
    setMyVote(choice);
    setShowVoteModal(false);
    setVoteComment('');
  }

  const votes = { Approve: 0, Object: 0, Pending: 0 };
  committee.forEach(m => votes[m.vote]++);
  const quorum = 4;
  const voted = votes.Approve + votes.Object;

  return (
    <div>
      {/* Breadcrumb + header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink-3)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--ink-3)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', padding: 0 }}>Rating Cases</button>
          <span>›</span>
          <span style={{ color: 'var(--ink-2)' }}>{c.client}</span>
          <span>›</span>
          <span style={{ color: 'var(--ink)' }}>{c.id}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
                {c.id} · {c.product}
              </span>
              <Chip size="sm" tone={stageTone(c.stage)} dot>{c.stage}</Chip>
              <Chip size="sm" tone="neutral">{c.purpose}</Chip>
              <Chip size="sm" tone="neutral">{c.period}</Chip>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 500, margin: 0, letterSpacing: '-0.015em' }}>{c.client}</h1>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6, display: 'flex', gap: 16, fontFamily: 'var(--font-mono)' }}>
              <span>Lead: <span style={{ color: 'var(--ink-2)' }}>{c.lead}</span></span>
              <span>Analyst: <span style={{ color: 'var(--ink-2)' }}>{c.analyst}</span></span>
              <span>Opened: <span style={{ color: 'var(--ink-2)' }}>{c.created}</span></span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" icon={I.doc}>Download pack</Button>
            <Button variant="secondary" icon={I.dots} />
          </div>
        </div>
      </div>

      {/* Workflow timeline strip */}
      <Card pad={0} style={{ marginBottom: 20 }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Case lifecycle</div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>Workflow: Rating Case v2.1</span>
        </div>
        <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 0 }}>
          {[
            { label: 'Request', sub: 'Mar 14', done: true },
            { label: 'Assigned', sub: 'Mar 15', done: true },
            { label: 'Analyst Review', sub: '5 days', done: true },
            { label: 'Committee Pack', sub: 'v3 · Apr 18', done: true },
            { label: 'Lead Review', sub: 'Approved', done: true },
            { label: 'Voting', sub: '3 of 6 cast', done: false, current: true },
            { label: 'Press Release', sub: '—', done: false },
            { label: 'Client Approval', sub: '—', done: false },
            { label: 'Published', sub: '—', done: false },
          ].map((step, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: '0 0 auto', minWidth: 80 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 22,
                  background: step.current ? 'var(--maroon)' : step.done ? 'var(--mint-fg)' : 'var(--surface-2)',
                  border: step.current ? '3px solid rgba(75,28,28,0.2)' : step.done ? 'none' : '1px solid var(--border-strong)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: step.done || step.current ? 'white' : 'var(--ink-3)',
                }}>
                  {step.done && <span style={{ transform: 'scale(0.85)' }}>{I.check}</span>}
                </div>
                <div style={{ textAlign: 'center', lineHeight: 1.25 }}>
                  <div style={{ fontSize: 11, fontWeight: step.current ? 600 : 500, color: step.current ? 'var(--maroon)' : 'var(--ink)' }}>{step.label}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>{step.sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div style={{ flex: 1, height: 1, background: step.done ? 'var(--mint-fg)' : 'var(--border)', marginTop: -21, marginLeft: -4, marginRight: -4 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>

      {/* Tab selector */}
      <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: 20 }}>
        {[
          { id: 'vote', label: 'Committee Vote', badge: votes.Pending > 0 ? `${voted}/${committee.length}` : null },
          { id: 'pack', label: 'Committee Pack' },
          { id: 'docs', label: 'Documents', badge: '14' },
          { id: 'timeline', label: 'Activity' },
          { id: 'about', label: 'Case details' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            fontFamily: 'var(--font-sans)', fontSize: 13,
            padding: '10px 14px', border: 'none', background: 'transparent',
            color: tab === t.id ? 'var(--ink)' : 'var(--ink-3)',
            fontWeight: tab === t.id ? 600 : 400, cursor: 'pointer',
            borderBottom: tab === t.id ? '2px solid var(--maroon)' : '2px solid transparent',
            marginBottom: -1, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {t.label}
            {t.badge && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)', padding: '1px 6px', background: 'var(--surface-2)', borderRadius: 10 }}>{t.badge}</span>}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'vote' && <VoteTab committee={committee} votes={votes} quorum={quorum} voted={voted} myVote={myVote} onOpenVote={() => setShowVoteModal(true)} caseInfo={c} />}
      {tab === 'pack' && <PackTab />}
      {tab === 'docs' && <DocsTab client={c.client} />}
      {tab === 'timeline' && <TimelineTab caseId={caseId} />}
      {tab === 'about' && <AboutTab c={c} />}

      {showVoteModal && <VoteModal
        onClose={() => { setShowVoteModal(false); setVoteComment(''); }}
        onSubmit={castVote} comment={voteComment} setComment={setVoteComment}
        caseInfo={c}
      />}
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function VoteTab({ committee, votes, quorum, voted, myVote, onOpenVote, caseInfo }) {
  const voteLocked = myVote !== null;
  const hasCompliance = committee.some(m => m.role === 'Compliance' && m.vote === 'Approve');
  const quorumMet = voted >= quorum;
  const majorityApprove = votes.Approve > votes.Object;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Rating proposal */}
        <Card style={{ borderLeft: '3px solid var(--maroon)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ink-3)', marginBottom: 10 }}>Proposed rating action</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
            <ProposedField label="Final rating" value="AA−" large tone="maroon" />
            <ProposedField label="Outlook" value="Stable" />
            <ProposedField label="Credit watch" value="—" />
            <ProposedField label="Short-term" value="IG 1" />
            <ProposedField label="Type" value="Solicited" />
          </div>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px dashed var(--border)', fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            <span style={{ fontWeight: 500 }}>Rationale (analyst, v3): </span>
            The rating reflects Orascom Construction's strong order backlog (USD 6.2bn, 2.4× FY revenue), disciplined
            leverage (net debt/EBITDA 2.1×), geographic diversification across MENA and Europe, and proven execution
            on complex infrastructure projects. The Stable outlook reflects offsetting pressures from working-capital
            cycles in public-sector Egyptian contracts and FX exposure on regional receivables.
          </div>
        </Card>

        {/* Voting members */}
        <Card pad={0}>
          <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Voting committee</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>
                {voted} of {committee.length} cast · Quorum {quorum} · Compliance {hasCompliance ? 'approved' : 'pending (mandatory on majority)'}
              </div>
            </div>
            <Chip tone={quorumMet ? 'mint' : 'cream'} dot>
              {quorumMet ? 'Quorum met' : `${quorum - voted} more for quorum`}
            </Chip>
          </div>
          <div>
            {committee.map((m, i) => (
              <div key={i} style={{
                padding: '14px 20px', borderBottom: i < committee.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', alignItems: 'flex-start', gap: 12,
                background: m.name === 'Dina Farouk' && !voteLocked ? 'rgba(255, 253, 169, 0.18)' : 'transparent',
              }}>
                <Avatar initials={m.avatar} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</span>
                    {m.name === 'Dina Farouk' && <Chip size="sm" tone="neutral">You</Chip>}
                    <span style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>· {m.role}</span>
                    {m.role === 'Compliance' && <Chip size="sm" tone="maroon">Mandatory</Chip>}
                  </div>
                  {m.comment && (
                    <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5, marginTop: 4 }}>
                      "{m.comment}"
                    </div>
                  )}
                  {!m.comment && m.vote === 'Pending' && (
                    <div style={{ fontSize: 11.5, color: 'var(--ink-3)', fontStyle: 'italic' }}>Vote pending — reminder sent 2h ago</div>
                  )}
                </div>
                <div style={{ textAlign: 'right', minWidth: 120 }}>
                  {m.vote === 'Approve' && <Chip tone="mint" dot>Approved</Chip>}
                  {m.vote === 'Object' && <Chip tone="danger" dot>Objected</Chip>}
                  {m.vote === 'Pending' && m.name !== 'Dina Farouk' && <Chip tone="neutral" dot>Pending</Chip>}
                  {m.vote === 'Pending' && m.name === 'Dina Farouk' && (
                    <Button variant="primary" size="sm" onClick={onOpenVote}>Cast your vote →</Button>
                  )}
                  {m.time !== '—' && m.vote !== 'Pending' && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-3)', marginTop: 6 }}>
                      {m.time.split(' ')[1]}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Right sidebar: status panel */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 10 }}>Vote tally</div>
          <VoteTallyGraph votes={votes} total={committee.length} quorum={quorum} />
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 12 }}>SLA — Voting window</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em' }}>1d 22h</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', marginBottom: 10 }}>remaining · 5 wd total</div>
          <SLABar pct={62} status="on-track" />
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Escalation path</div>
            Head of Rating → CRO
          </div>
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 10 }}>Outcome preview</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.6, color: 'var(--ink-2)' }}>
            If current tally holds and quorum is met, the outcome will be <span style={{ color: 'var(--mint-fg)', fontWeight: 600 }}>Approved</span> pending Compliance sign-off.
            Case will move to <span style={{ fontWeight: 500 }}>Press Release Drafting</span>.
          </div>
        </Card>
      </div>
    </div>
  );
}

function ProposedField({ label, value, large, tone }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6 }}>{label}</div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: large ? 36 : 18, fontWeight: large ? 500 : 500,
        letterSpacing: large ? '-0.03em' : '-0.01em', lineHeight: 1,
        color: tone === 'maroon' ? 'var(--maroon)' : 'var(--ink)',
      }}>{value}</div>
    </div>
  );
}

function VoteTallyGraph({ votes, total, quorum }) {
  const barH = 22;
  const approvePct = (votes.Approve / total) * 100;
  const objectPct = (votes.Object / total) * 100;
  const pendingPct = (votes.Pending / total) * 100;
  return (
    <div>
      <div style={{ display: 'flex', height: barH, borderRadius: 3, overflow: 'hidden', border: '1px solid var(--border)' }}>
        {votes.Approve > 0 && <div style={{ flex: approvePct, background: 'var(--mint-fg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{votes.Approve}</div>}
        {votes.Object > 0 && <div style={{ flex: objectPct, background: '#a6301c', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{votes.Object}</div>}
        {votes.Pending > 0 && <div style={{ flex: pendingPct, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{votes.Pending}</div>}
      </div>
      <div style={{ display: 'flex', gap: 14, marginTop: 10, fontSize: 11.5, color: 'var(--ink-2)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, background: 'var(--mint-fg)', borderRadius: 2 }}/>Approve</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, background: '#a6301c', borderRadius: 2 }}/>Object</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 2 }}/>Pending</span>
      </div>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function VoteModal({ onClose, onSubmit, comment, setComment, caseInfo }) {
  const [choice, setChoice] = React.useState(null);
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(20, 10, 10, 0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 6, width: 540, maxWidth: '90vw',
        boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
      }}>
        <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 4 }}>
            Committee vote · {caseInfo.id}
          </div>
          <div style={{ fontSize: 17, fontWeight: 500 }}>Cast your vote on the proposed rating</div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{caseInfo.client} · Proposed <strong style={{ color: 'var(--maroon)' }}>AA−, Stable</strong> · {caseInfo.period}</div>
        </div>
        <div style={{ padding: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
            <button onClick={() => setChoice('Approve')} style={{
              padding: 16, border: `2px solid ${choice === 'Approve' ? 'var(--mint-fg)' : 'var(--border)'}`,
              background: choice === 'Approve' ? 'rgba(197, 242, 151, 0.25)' : 'var(--surface)',
              borderRadius: 5, cursor: 'pointer', textAlign: 'left',
              fontFamily: 'var(--font-sans)',
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: choice === 'Approve' ? 'var(--mint-fg)' : 'var(--ink)', marginBottom: 4 }}>✓ Approve</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.45 }}>Concur with the proposed rating, outlook, and rationale as submitted.</div>
            </button>
            <button onClick={() => setChoice('Object')} style={{
              padding: 16, border: `2px solid ${choice === 'Object' ? '#a6301c' : 'var(--border)'}`,
              background: choice === 'Object' ? '#fbe9e6' : 'var(--surface)',
              borderRadius: 5, cursor: 'pointer', textAlign: 'left',
              fontFamily: 'var(--font-sans)',
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: choice === 'Object' ? '#a6301c' : 'var(--ink)', marginBottom: 4 }}>✗ Object</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.45 }}>Return to analyst for revision. Comment required explaining objection.</div>
            </button>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 500 }}>Comment {choice === 'Object' && <span style={{ color: '#a6301c' }}>*</span>}</label>
              <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>Visible to analysts and other committee members</span>
            </div>
            <textarea
              value={comment} onChange={e => setComment(e.target.value)}
              placeholder={choice === 'Object' ? 'Explain what should be reconsidered…' : 'Optional comment explaining your vote…'}
              style={{
                width: '100%', minHeight: 90, padding: 10,
                border: '1px solid var(--border-strong)', borderRadius: 4,
                fontFamily: 'var(--font-sans)', fontSize: 12.5, resize: 'vertical',
                boxSizing: 'border-box',
              }}
            />
          </div>
          <div style={{ marginTop: 10, fontSize: 11.5, color: 'var(--ink-3)', background: 'var(--surface-2)', padding: 10, borderRadius: 4, display: 'flex', gap: 8 }}>
            <span style={{ color: 'var(--maroon)' }}>{I.lock}</span>
            <span>Your vote is non-anonymous. You may change it while the voting window is open. This action is logged in the audit trail per FR-9.12.12.</span>
          </div>
        </div>
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={!choice || (choice === 'Object' && !comment.trim())} onClick={() => onSubmit(choice)}>
            Submit vote
          </Button>
        </div>
      </div>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function PackTab() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Committee Pack v3 — Current</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>OCON_Committee_Pack_FY2026_v3.docx · Uploaded by Hana Rashad · 18 Apr 2026, 09:47</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button variant="secondary" size="sm" icon={I.eye}>Preview</Button>
            <Button variant="secondary" size="sm" icon={I.doc}>Download</Button>
          </div>
        </div>
        <div style={{ padding: 30, background: 'var(--surface-2)', minHeight: 520, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'white', width: '80%', maxWidth: 480, boxShadow: '0 4px 18px rgba(0,0,0,0.08)', padding: 40, fontFamily: 'var(--font-serif)', fontSize: 11, lineHeight: 1.6, color: '#333' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, marginBottom: 16, color: 'var(--maroon)' }}>COMMITTEE PACK</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Orascom Construction PLC</div>
            <div style={{ fontSize: 10, color: '#888', marginBottom: 20, fontFamily: 'var(--font-mono)' }}>FY 2026 ANNUAL SURVEILLANCE · DRAFT v3</div>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 14, marginBottom: 4 }}>1. Executive Summary</div>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '98%' }}/>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '94%' }}/>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '88%' }}/>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 14, marginBottom: 4 }}>2. Business Profile</div>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '96%' }}/>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '90%' }}/>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 14, marginBottom: 4 }}>3. Financial Risk Profile</div>
            <div style={{ height: 7, background: '#e5e3de', marginBottom: 5, width: '92%' }}/>
            <div style={{ height: 50, background: 'rgba(255,253,169,0.6)', marginBottom: 5, border: '1px dashed rgba(180,160,0,0.4)' }}/>
          </div>
        </div>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)' }}>Version history</div>
        {[
          { v: 'v3', by: 'Hana Rashad', when: 'Apr 18, 09:47', note: 'Addressed leverage commentary push-back', current: true },
          { v: 'v2', by: 'Hana Rashad', when: 'Apr 17, 11:08', note: 'Revised financials section with FY25 audited', pushed: true },
          { v: 'v1', by: 'Hana Rashad', when: 'Apr 16, 14:32', note: 'Initial submission', pushed: true },
        ].map((v, i) => (
          <div key={i} style={{
            padding: 12, border: '1px solid ' + (v.current ? 'var(--maroon)' : 'var(--border)'),
            borderRadius: 4, background: v.current ? 'rgba(75, 28, 28, 0.03)' : 'var(--surface)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 12 }}>{v.v}</span>
              {v.current && <Chip size="sm" tone="maroon" dot>Current</Chip>}
              {v.pushed && <Chip size="sm" tone="danger">Pushed back</Chip>}
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{v.note}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{v.by} · {v.when}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocsTab({ client }) {
  const docs = [
    { name: 'OCON_Committee_Pack_FY2026_v3.docx', folder: '/Uploads-Analyst/', size: '2.4 MB', by: 'Hana Rashad', when: 'Apr 18', locked: false, tag: 'Committee Pack' },
    { name: 'OCON_Audited_Financials_FY2025.pdf', folder: '/Uploads-Client/', size: '8.1 MB', by: 'T. Abdel-Wahab', when: 'Apr 12', locked: false, tag: 'Financials' },
    { name: 'OCON_Backlog_Schedule_Q1-2026.xlsx', folder: '/Uploads-Client/', size: '1.2 MB', by: 'T. Abdel-Wahab', when: 'Apr 12', locked: false, tag: 'Backlog' },
    { name: 'OCON_Board_Resolution_Rating.pdf', folder: '/Uploads-Client/', size: '0.4 MB', by: 'T. Abdel-Wahab', when: 'Apr 12', locked: false, tag: 'Board Resolution' },
    { name: 'OCON_MDA_FY2025.pdf', folder: '/Uploads-Client/', size: '3.8 MB', by: 'T. Abdel-Wahab', when: 'Apr 12', locked: false, tag: 'MD&A' },
    { name: 'OCON_FY2024_Rating_Report.pdf', folder: '/Rating-History/', size: '1.7 MB', by: 'System', when: '2025-11-14', locked: true, tag: 'Historical' },
  ];
  return (
    <Card pad={0}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Case folder — /CLT-00147 — Orascom Construction/Case-2026-0418/</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>Server-hosted · AV-scanned · Client-ID scoped</div>
        </div>
        <Button variant="secondary" size="sm" icon={I.plus}>Upload file</Button>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
        <thead>
          <tr>
            {['Name', 'Folder', 'Tag', 'Size', 'Uploaded by', 'Date', ''].map(h => (
              <th key={h} style={{
                fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                padding: '10px 18px', borderBottom: '1px solid var(--border)', textAlign: 'left',
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {docs.map((d, i) => (
            <tr key={i} onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--ink-3)' }}>{I.doc}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{d.name}</span>
                  {d.locked && <span style={{ color: 'var(--ink-3)' }} title="Read-only (locked for retention)">{I.lock}</span>}
                </span>
              </td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{d.folder}</td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)' }}><Chip size="sm" tone="neutral">{d.tag}</Chip></td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>{d.size}</td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)' }}>{d.by}</td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{d.when}</td>
              <td style={{ padding: '11px 18px', borderBottom: '1px solid var(--border)', textAlign: 'right' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 4 }}>{I.dots}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function TimelineTab({ caseId }) {
  const events = [
    { ts: '2026-04-18 14:22', actor: 'Dina Farouk', role: 'Lead Analyst', kind: 'vote', text: 'cast vote: Approve', comment: 'Concur with analysis. Stable outlook appropriate.' },
    { ts: '2026-04-18 13:15', actor: 'Omar Fahmy', role: 'Primary Analyst', kind: 'vote', text: 'cast vote: Object', comment: 'Concerned working-capital commentary understates FX exposure.' },
    { ts: '2026-04-18 12:31', actor: 'Sarah El-Din', role: 'Compliance', kind: 'vote', text: 'cast vote: Approve', comment: 'Disclosures complete. No regulatory concerns.' },
    { ts: '2026-04-18 11:44', actor: 'Ahmed Tarek', role: 'Lead Analyst', kind: 'vote', text: 'cast vote: Approve' },
    { ts: '2026-04-18 11:02', actor: 'Dina Farouk', role: 'Lead Analyst', kind: 'vote', text: 'cast vote: Approve' },
    { ts: '2026-04-18 10:14', actor: 'Dina Farouk', role: 'Lead Analyst', kind: 'approve', text: 'approved Committee Pack v3 for committee vote', comment: 'Methodology application clear. Ready for vote.' },
    { ts: '2026-04-18 09:47', actor: 'Hana Rashad', role: 'Analyst I', kind: 'upload', text: 'uploaded Committee Pack v3', comment: 'Addressed leverage-ratio commentary from push-back.' },
    { ts: '2026-04-17 16:22', actor: 'Dina Farouk', role: 'Lead Analyst', kind: 'pushback', text: 'pushed back Committee Pack v2', comment: 'Revise leverage commentary section. See track changes in attached file.' },
    { ts: '2026-04-17 11:08', actor: 'Hana Rashad', role: 'Analyst I', kind: 'upload', text: 'uploaded Committee Pack v2' },
    { ts: '2026-04-16 14:32', actor: 'Hana Rashad', role: 'Analyst I', kind: 'upload', text: 'uploaded Committee Pack v1' },
    { ts: '2026-03-15 09:10', actor: 'Dina Farouk', role: 'Lead Analyst', kind: 'assign', text: 'assigned case to Hana Rashad' },
    { ts: '2026-03-14 16:45', actor: 'Tarek Abdel-Wahab', role: 'Client Admin', kind: 'create', text: 'created rating request' },
  ];
  const kindColors = {
    vote: 'var(--maroon)', approve: 'var(--mint-fg)', pushback: '#a6301c',
    upload: 'var(--ink-2)', assign: 'var(--ink-2)', create: 'var(--ink-2)',
  };
  return (
    <Card pad={0}>
      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Activity timeline</div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>Append-only audit record · Immutable once written (FR-9.19.1)</div>
      </div>
      <div style={{ padding: '8px 0' }}>
        {events.map((e, i) => (
          <div key={i} style={{ padding: '12px 20px', display: 'flex', gap: 14, borderBottom: i < events.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ minWidth: 110, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', paddingTop: 2 }}>{e.ts.split(' ')[1]}<br/>{e.ts.split(' ')[0]}</div>
            <div style={{ width: 2, background: kindColors[e.kind], flexShrink: 0, borderRadius: 2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5 }}>
                <span style={{ fontWeight: 500 }}>{e.actor}</span>
                <span style={{ color: 'var(--ink-3)' }}> · {e.role} · </span>
                {e.text}
              </div>
              {e.comment && <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4, fontStyle: 'italic', lineHeight: 1.5 }}>"{e.comment}"</div>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AboutTab({ c }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Request details</div>
        <DL items={[
          ['Client', c.client],
          ['Client ID', c.clientId],
          ['Product line', c.product],
          ['Purpose', c.purpose],
          ['Period covered', c.period],
          ['Publication preference', 'Public'],
          ['Solicited', 'Solicited'],
          ['Created by', 'Tarek Abdel-Wahab (Client Admin)'],
          ['Created at', c.created],
        ]} />
      </Card>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Assignment & scope</div>
        <DL items={[
          ['Lead Analyst', c.lead],
          ['Assigned Analyst', c.analyst],
          ['BD Agent', 'Youssef Mansour'],
          ['Committee', '6 members, quorum 4'],
          ['Est. effort', '18 working days'],
          ['SLA (Voting)', '5 working days · 62% elapsed'],
          ['Escalation path', 'Head of Rating → CRO'],
          ['Priority', c.priority],
        ]} />
      </Card>
    </div>
  );
}

function DL({ items }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {items.map(([k, v], i) => (
        <div key={i} style={{ display: 'flex', padding: '8px 0', borderBottom: i < items.length - 1 ? '1px dashed var(--border)' : 'none' }}>
          <div style={{ width: 160, fontSize: 11.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>{k}</div>
          <div style={{ flex: 1, fontSize: 12.5 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { CaseDetail });

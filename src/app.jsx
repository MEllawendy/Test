// Main app — wiring, routing, Tweaks

const { useState, useEffect } = React;

function App() {
  const [persona, setPersona] = useState(() => localStorage.getItem('icrs.persona') || 'lead-analyst');
  const [route, setRoute] = useState(() => localStorage.getItem('icrs.route') || 'dashboard');
  const [openCaseId, setOpenCaseId] = useState(() => localStorage.getItem('icrs.caseId') || null);
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweaks] = useState(() => ({ ...TWEAK_DEFAULTS }));

  // Edit-mode handshake with host
  useEffect(() => {
    function onMsg(e) {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    }
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  useEffect(() => { localStorage.setItem('icrs.persona', persona); }, [persona]);
  useEffect(() => { localStorage.setItem('icrs.route', route); }, [route]);
  useEffect(() => {
    if (openCaseId) localStorage.setItem('icrs.caseId', openCaseId);
    else localStorage.removeItem('icrs.caseId');
  }, [openCaseId]);

  // Apply tweaks via CSS variables on :root
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--maroon', tweaks.primaryColor);
    r.setProperty('--cream', tweaks.creamColor);
    r.setProperty('--mint-fg', tweaks.mintColor);
    r.setProperty('--density', tweaks.density === 'comfortable' ? '1.15' : tweaks.density === 'compact' ? '0.9' : '1');
    document.body.style.fontSize = ({ compact: '13px', normal: '14px', comfortable: '15px' })[tweaks.density];
  }, [tweaks]);

  function onPersonaChange(p) {
    setPersona(p);
    // Reset to sensible default route for that persona
    const defaultRoute = p === 'admin' ? 'admin' : p === 'client-admin' ? 'dashboard' : 'dashboard';
    setRoute(defaultRoute);
    setOpenCaseId(null);
  }

  function onNav(r) {
    setRoute(r);
    setOpenCaseId(null);
  }

  function openCase(id) {
    setOpenCaseId(id);
  }

  // Main screen renderer
  function renderMain() {
    if (openCaseId) return <CaseDetail caseId={openCaseId} onBack={() => setOpenCaseId(null)} />;

    if (persona === 'client-admin') {
      if (route === 'dashboard') return <ClientAdminDashboard onNav={onNav} onOpenCase={openCase} />;
      if (route === 'onboarding') return <OnboardingScreen />;
      if (route === 'cases') return <CasesListScreen onOpenCase={openCase} persona={persona} />;
      if (route === 'ratings') return <RatingsScreen persona={persona} />;
      if (route === 'content') return <ResearchStub />;
    }

    if (persona === 'bd-agent') {
      if (route === 'dashboard') return <DashBD onOpenCase={openCase} onNav={onNav} />;
      if (route === 'clients') return <ClientsScreen />;
      if (route === 'leads') return <LeadsStub />;
      if (route === 'ratings') return <RatingsScreen persona={persona} />;
    }

    if (persona === 'admin') {
      if (route === 'dashboard' || route === 'admin') return <AdminScreen />;
      return <AdminScreen />;
    }

    if (persona === 'compliance') {
      if (route === 'dashboard') return <DashLeadAnalyst onOpenCase={openCase} onNav={onNav} />;
      if (route === 'queue') return <CasesListScreen onOpenCase={openCase} persona={persona} />;
      if (route === 'cases') return <CasesListScreen onOpenCase={openCase} persona={persona} />;
      if (route === 'audit') return <AuditStub />;
    }

    // Lead analyst / analyst (default)
    if (route === 'dashboard') return <DashLeadAnalyst onOpenCase={openCase} onNav={onNav} />;
    if (route === 'cases') return <CasesListScreen onOpenCase={openCase} persona={persona} />;
    if (route === 'committee') return <CasesListScreen onOpenCase={openCase} persona={persona} />;
    if (route === 'clients') return <ClientsScreen />;
    if (route === 'ratings') return <RatingsScreen persona={persona} />;
    if (route === 'content') return <ResearchStub />;

    return <DashLeadAnalyst onOpenCase={openCase} onNav={onNav} />;
  }

  return (
    <div>
      <TopBar
        persona={persona}
        onPersonaChange={onPersonaChange}
        route={openCaseId ? 'cases' : route}
        onNav={onNav}
        onSearchFocus={() => {}}
      />
      <main style={{ maxWidth: 1480, margin: '0 auto', padding: '26px 24px 60px' }}>
        {renderMain()}
      </main>
      {tweaksOpen && <TweaksPanel tweaks={tweaks} setTweaks={(next) => {
        setTweaks(next);
        window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
      }} onClose={() => setTweaksOpen(false)} />}
    </div>
  );
}

function ResearchStub() {
  return (
    <div>
      <SectionHead label="KNOWLEDGE BASE" title="Research & Methodology" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {[
          { title: 'Corporate Methodology', v: 'v4.2', date: 'Jan 2026', type: 'Methodology' },
          { title: 'NBFI Methodology', v: 'v3.1', date: 'Sep 2025', type: 'Methodology' },
          { title: 'Structured Finance Methodology', v: 'v2.4', date: 'Dec 2025', type: 'Methodology' },
          { title: 'Egyptian Real Estate Sector Outlook 2026', v: '—', date: 'Feb 2026', type: 'Sector Report' },
          { title: 'Banking Sector Deep-Dive Q1 2026', v: '—', date: 'Mar 2026', type: 'Sector Report' },
          { title: 'Rating Action Summary — Q1 2026', v: '—', date: 'Apr 2026', type: 'Summary' },
        ].map((r, i) => (
          <Card key={i} style={{ cursor: 'pointer' }}>
            <Chip size="sm" tone={r.type === 'Methodology' ? 'maroon' : 'sky'}>{r.type}</Chip>
            <div style={{ fontSize: 15, fontWeight: 500, marginTop: 10, lineHeight: 1.35 }}>{r.title}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
              {r.v !== '—' && <>v{r.v} · </>}{r.date}
            </div>
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <Button variant="ghost" size="sm" icon={I.doc}>Download PDF</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function LeadsStub() {
  return (
    <div>
      <SectionHead label="BUSINESS DEVELOPMENT" title="Ad-hoc Leads" />
      <Card pad={0}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
          <thead>
            <tr>
              {['Contact', 'Company', 'Products of interest', 'Source', 'Status', 'Received'].map(h => (
                <th key={h} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                  letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                  padding: '10px 18px', borderBottom: '1px solid var(--border)', textAlign: 'left',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { name: 'Hussein Abaza', email: 'h.abaza@deltasugar.eg', co: 'Delta Sugar Co.', prod: 'Corporate', src: 'Website form', st: 'New', w: '2h ago' },
              { name: 'Rana Sami', email: 'rs@mtiholdings.com', co: 'MTI Holdings', prod: 'Corporate · NBFI', src: 'Website form', st: 'New', w: '5h ago' },
              { name: 'Khaled Helmy', email: 'k.helmy@cairo-logistics.com', co: 'Cairo Logistics Hub', prod: 'Corporate', src: 'Referral', st: 'Contacted', w: 'Yesterday' },
              { name: 'Dina Magdy', email: 'dm@nilebiopharma.eg', co: 'Nile Bio-Pharma', prod: 'Corporate', src: 'Website form', st: 'Contacted', w: '2 days ago' },
              { name: 'Mohamed Gomaa', email: 'mg@arabcement.com', co: 'Arab Cement Co.', prod: 'Corporate', src: 'LinkedIn', st: 'Converted', w: 'Last week' },
              { name: 'Aya Fathy', email: 'a.fathy@horus-textile.eg', co: 'Horus Textile Industries', prod: 'Corporate', src: 'Website form', st: 'Rejected', w: 'Last week' },
              { name: 'Sara Mostafa', email: 'sm@alexport.com', co: 'Alex Port Services', prod: 'Corporate', src: 'Website form', st: 'Contacted', w: 'Last week' },
            ].map((l, i) => (
              <tr key={i}>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar initials={l.name.split(' ').map(s => s[0]).join('')} size={26} />
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 500 }}>{l.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>{l.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>{l.co}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-2)' }}>{l.prod}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--ink-3)' }}>{l.src}</td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)' }}>
                  <Chip size="sm" tone={l.st === 'New' ? 'maroon' : l.st === 'Converted' ? 'mint' : l.st === 'Rejected' ? 'danger' : 'neutral'} dot>{l.st}</Chip>
                </td>
                <td style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{l.w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AuditStub() {
  return (
    <div>
      <SectionHead label="COMPLIANCE" title="Audit Log" actions={<Button variant="secondary" size="sm" icon={I.doc}>Export CSV</Button>} />
      <Card pad={0}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 4, padding: '5px 10px' }}>
            <span style={{ color: 'var(--ink-3)' }}>{I.search}</span>
            <input placeholder="Filter by user, entity, action…" style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 12.5 }}/>
          </div>
          <Button variant="secondary" size="sm" icon={I.filter}>Action type</Button>
          <Button variant="secondary" size="sm" icon={I.filter}>Date range</Button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr>
              {['Timestamp', 'Actor', 'Role', 'Action', 'Entity', 'IP', 'Before → After'].map(h => (
                <th key={h} style={{
                  fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase',
                  letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 500,
                  padding: '10px 16px', borderBottom: '1px solid var(--border)', textAlign: 'left',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { ts: '2026-04-18 14:22:03', actor: 'Dina Farouk', role: 'Lead Analyst', act: 'committee.vote.cast', ent: 'CASE-2026-0418', ip: '10.42.1.23', diff: 'Pending → Approve' },
              { ts: '2026-04-18 13:15:47', actor: 'Omar Fahmy', role: 'Primary Analyst', act: 'committee.vote.cast', ent: 'CASE-2026-0418', ip: '10.42.1.88', diff: 'Pending → Object' },
              { ts: '2026-04-18 10:14:09', actor: 'Dina Farouk', role: 'Lead Analyst', act: 'pack.approve', ent: 'CASE-2026-0418', ip: '10.42.1.23', diff: 'under_review → approved_for_vote' },
              { ts: '2026-04-18 09:47:11', actor: 'Hana Rashad', role: 'Analyst I', act: 'doc.upload', ent: 'OCON_Pack_v3.docx', ip: '10.42.1.44', diff: '— (new)' },
              { ts: '2026-04-17 16:22:58', actor: 'Dina Farouk', role: 'Lead Analyst', act: 'pack.pushback', ent: 'CASE-2026-0418', ip: '10.42.1.23', diff: 'under_review → pushback' },
              { ts: '2026-04-16 14:35:02', actor: 'Youssef Mansour', role: 'BD Agent', act: 'client.doc.upload', ent: 'CLT-00149', ip: '10.42.2.12', diff: '— (NDA)' },
              { ts: '2026-04-16 10:02:48', actor: 'Sarah El-Din', role: 'Compliance', act: 'onboarding.approve', ent: 'CLT-00150', ip: '10.42.1.65', diff: 'pending_compliance → active' },
              { ts: '2026-04-15 16:01:20', actor: 'Nadia Farid', role: 'App Admin', act: 'rbac.role.update', ent: 'role:Lead Analyst', ip: '10.42.1.2', diff: '+ approve_press_release' },
              { ts: '2026-04-15 09:33:14', actor: 'Tarek Abdel-Wahab', role: 'Client Admin', act: 'rating.request.create', ent: 'CLT-00147', ip: '41.44.120.88', diff: '— (new CASE-2026-0418)' },
            ].map((e, i, a) => (
              <tr key={i}>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{e.ts}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontWeight: 500 }}>{e.actor}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', color: 'var(--ink-3)' }}>{e.role}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--maroon)' }}>{e.act}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 11 }}>{e.ent}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)' }}>{e.ip}</td>
                <td style={{ padding: '9px 16px', borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-2)' }}>{e.diff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ————————————————————————————————————————————————————————————
function TweaksPanel({ tweaks, setTweaks, onClose }) {
  function upd(k, v) { setTweaks({ ...tweaks, [k]: v }); }
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, width: 320, zIndex: 99,
      background: 'var(--surface)', border: '1px solid var(--border-strong)',
      borderRadius: 6, boxShadow: '0 18px 40px rgba(0,0,0,0.18)',
      fontFamily: 'var(--font-sans)',
    }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Tweaks</div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)' }}>{I.x}</button>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <TweakRow label="Primary color (brand)">
          <div style={{ display: 'flex', gap: 6 }}>
            {['#4B1C1C', '#1a3a5c', '#0d4a66', '#355916', '#2a2a2a'].map(c => (
              <button key={c} onClick={() => upd('primaryColor', c)} style={{
                width: 22, height: 22, borderRadius: 4, background: c, cursor: 'pointer',
                border: tweaks.primaryColor === c ? '2px solid var(--ink)' : '1px solid var(--border)',
              }} />
            ))}
          </div>
        </TweakRow>
        <TweakRow label="Density">
          <div style={{ display: 'flex', gap: 4 }}>
            {['compact', 'normal', 'comfortable'].map(d => (
              <button key={d} onClick={() => upd('density', d)} style={{
                padding: '5px 10px', fontSize: 11, textTransform: 'capitalize', cursor: 'pointer',
                border: '1px solid ' + (tweaks.density === d ? 'var(--maroon)' : 'var(--border)'),
                background: tweaks.density === d ? 'rgba(75,28,28,0.05)' : 'var(--surface)',
                color: tweaks.density === d ? 'var(--maroon)' : 'var(--ink)',
                borderRadius: 3,
              }}>{d}</button>
            ))}
          </div>
        </TweakRow>
        <TweakRow label="Show SLA bars">
          <Toggle value={tweaks.showSLA} onChange={v => upd('showSLA', v)} />
        </TweakRow>
        <TweakRow label="Chip accent">
          <div style={{ display: 'flex', gap: 4 }}>
            {['brand', 'muted'].map(s => (
              <button key={s} onClick={() => upd('chipStyle', s)} style={{
                padding: '5px 10px', fontSize: 11, textTransform: 'capitalize', cursor: 'pointer',
                border: '1px solid ' + (tweaks.chipStyle === s ? 'var(--maroon)' : 'var(--border)'),
                background: tweaks.chipStyle === s ? 'rgba(75,28,28,0.05)' : 'var(--surface)',
                borderRadius: 3,
              }}>{s}</button>
            ))}
          </div>
        </TweakRow>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', paddingTop: 8, borderTop: '1px solid var(--border)', lineHeight: 1.5 }}>
          Persona and route persist in localStorage. Use the avatar menu in the top-right to try all six roles.
        </div>
      </div>
    </div>
  );
}
function TweakRow({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <label style={{ fontSize: 12, color: 'var(--ink-2)' }}>{label}</label>
      {children}
    </div>
  );
}
function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} style={{
      width: 34, height: 18, borderRadius: 18, border: 'none',
      background: value ? 'var(--maroon)' : 'var(--border-strong)', cursor: 'pointer',
      padding: 0, position: 'relative', transition: 'background .15s',
    }}>
      <span style={{
        position: 'absolute', top: 2, left: value ? 18 : 2, width: 14, height: 14,
        background: 'white', borderRadius: 14, transition: 'left .15s',
      }} />
    </button>
  );
}

Object.assign(window, { App });

// Boot
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

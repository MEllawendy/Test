// Mock data for ICRS prototype

export const CLIENTS = [
  { id: 'CLT-00147', name: 'Orascom Construction PLC', product: 'Corporate', sector: 'Construction & Engineering', status: 'Active', assignedBD: 'Youssef Mansour', assignedLead: 'Dina Farouk', lastRating: 'AA-', lastRatingDate: '2025-11-14', onboarded: true, periodEnd: '2026-06-30' },
  { id: 'CLT-00148', name: 'Arab Investment Bank', product: 'NBFI', sector: 'Banking', status: 'Active', assignedBD: 'Nour El-Sayed', assignedLead: 'Dina Farouk', lastRating: 'A+', lastRatingDate: '2025-09-02', onboarded: true, periodEnd: '2026-03-02' },
  { id: 'CLT-00149', name: 'CIRA Securitization Co. Ltd. — Tranche 2026-A', product: 'Structured Finance', sector: 'Education Receivables', status: 'Onboarding', assignedBD: 'Youssef Mansour', assignedLead: '—', lastRating: '—', lastRatingDate: '—', onboarded: false, periodEnd: '—' },
  { id: 'CLT-00150', name: 'Juhayna Food Industries', product: 'Corporate', sector: 'Food & Beverages', status: 'Active', assignedBD: 'Mariam Hossam', assignedLead: 'Ahmed Tarek', lastRating: 'A', lastRatingDate: '2025-08-21', onboarded: true, periodEnd: '2026-02-21' },
  { id: 'CLT-00151', name: 'Palm Hills Developments', product: 'Corporate', sector: 'Real Estate', status: 'Pending Approval', assignedBD: 'Nour El-Sayed', assignedLead: '—', lastRating: '—', lastRatingDate: '—', onboarded: false, periodEnd: '—' },
  { id: 'CLT-00152', name: 'EFG Hermes Leasing', product: 'NBFI', sector: 'Leasing', status: 'Active', assignedBD: 'Youssef Mansour', assignedLead: 'Ahmed Tarek', lastRating: 'A-', lastRatingDate: '2025-10-08', onboarded: true, periodEnd: '2026-04-08' },
  { id: 'CLT-00153', name: 'Madinet Nasr for Housing & Dev.', product: 'Corporate', sector: 'Real Estate', status: 'Active', assignedBD: 'Mariam Hossam', assignedLead: 'Dina Farouk', lastRating: 'BBB+', lastRatingDate: '2025-07-15', onboarded: true, periodEnd: '2026-01-15' },
  { id: 'CLT-00154', name: 'QNB ALAHLI Leasing', product: 'NBFI', sector: 'Leasing', status: 'Active', assignedBD: 'Nour El-Sayed', assignedLead: 'Ahmed Tarek', lastRating: 'AA', lastRatingDate: '2025-12-01', onboarded: true, periodEnd: '2026-06-01' },
];

export const CASES = [
  { id: 'CASE-2026-0418', client: 'Orascom Construction PLC', clientId: 'CLT-00147', product: 'Corporate', analyst: 'Hana Rashad', lead: 'Dina Farouk', stage: 'Committee Voting', created: '2026-03-14', sla: { pct: 62, label: '3 of 5 working days', status: 'on-track' }, period: 'FY 2026', purpose: 'Annual Surveillance', priority: 'Normal' },
  { id: 'CASE-2026-0419', client: 'Juhayna Food Industries', clientId: 'CLT-00150', product: 'Corporate', analyst: 'Hana Rashad', lead: 'Ahmed Tarek', stage: 'Awaiting Client Approval', created: '2026-03-02', sla: { pct: 88, label: '2d 14h remaining', status: 'at-risk' }, period: 'FY 2026', purpose: 'Annual Surveillance', priority: 'Normal' },
  { id: 'CASE-2026-0420', client: 'Arab Investment Bank', clientId: 'CLT-00148', product: 'NBFI', analyst: 'Karim Abdallah', lead: 'Dina Farouk', stage: 'Awaiting Additional Documents', created: '2026-04-01', sla: { pct: 110, label: 'Breached — escalated', status: 'breached' }, period: 'FY 2026', purpose: 'Annual Surveillance', priority: 'High' },
  { id: 'CASE-2026-0421', client: 'EFG Hermes Leasing', clientId: 'CLT-00152', product: 'NBFI', analyst: 'Karim Abdallah', lead: 'Ahmed Tarek', stage: 'Lead Review', created: '2026-04-05', sla: { pct: 34, label: '2 of 3 working days', status: 'on-track' }, period: 'Q1 2026', purpose: 'Bond Issuance', priority: 'Normal' },
  { id: 'CASE-2026-0422', client: 'Madinet Nasr for Housing & Dev.', clientId: 'CLT-00153', product: 'Corporate', analyst: 'Hana Rashad', lead: 'Dina Farouk', stage: 'Rating In Progress', created: '2026-04-08', sla: { pct: 22, label: '4 of 5 working days', status: 'on-track' }, period: 'FY 2026', purpose: 'Annual Surveillance', priority: 'Normal' },
  { id: 'CASE-2026-0423', client: 'QNB ALAHLI Leasing', clientId: 'CLT-00154', product: 'NBFI', analyst: '—', lead: 'Ahmed Tarek', stage: 'Awaiting Assignment', created: '2026-04-17', sla: { pct: 12, label: 'Assign in 1 working day', status: 'on-track' }, period: 'FY 2026', purpose: 'Surveillance', priority: 'Normal' },
];

export const ACTIVITY = [
  { ts: '2026-04-18 10:14', actor: 'Dina Farouk', role: 'Lead Analyst', action: 'approved Committee Pack v3', entity: 'CASE-2026-0418', comment: 'Methodology application clear. Ready for vote.' },
  { ts: '2026-04-18 09:47', actor: 'Hana Rashad', role: 'Analyst I', action: 'uploaded Committee Pack v3', entity: 'CASE-2026-0418', comment: 'Addressed leverage-ratio commentary from push-back.' },
  { ts: '2026-04-17 16:22', actor: 'Dina Farouk', role: 'Lead Analyst', action: 'pushed back v2', entity: 'CASE-2026-0418', comment: 'Revise leverage commentary section. See track changes.' },
  { ts: '2026-04-17 11:08', actor: 'Hana Rashad', role: 'Analyst I', action: 'uploaded Committee Pack v2', entity: 'CASE-2026-0418', comment: '' },
  { ts: '2026-04-16 14:35', actor: 'Youssef Mansour', role: 'BD Agent', action: 'uploaded signed NDA', entity: 'CLT-00149', comment: '' },
  { ts: '2026-04-16 10:02', actor: 'Sarah El-Din', role: 'Compliance', action: 'approved onboarding', entity: 'CLT-00150', comment: 'All regulatory documents verified.' },
];

export const RATINGS = [
  { company: 'Orascom Construction PLC', originator: '—', period: 'FY 2025', rating: 'AA-', outlook: 'Stable', watch: '—', issue: '—', st: 'IG 1', solicited: 'Solicited', privacy: 'Public', published: '2025-11-14' },
  { company: 'Arab Investment Bank', originator: '—', period: 'FY 2025', rating: 'A+', outlook: 'Positive', watch: '—', issue: '—', st: 'IG 1', solicited: 'Solicited', privacy: 'Public', published: '2025-09-02' },
  { company: 'Juhayna Food Industries', originator: '—', period: 'FY 2025', rating: 'A', outlook: 'Stable', watch: '—', issue: '—', st: 'IG 2', solicited: 'Solicited', privacy: 'Public', published: '2025-08-21' },
  { company: 'Confidential Holdings Ltd.', originator: '—', period: 'FY 2025', rating: '—', outlook: '—', watch: '—', issue: '—', st: '—', solicited: 'Solicited', privacy: 'Private', published: '2025-08-11' },
  { company: 'EFG Hermes Leasing', originator: '—', period: 'FY 2025', rating: 'A-', outlook: 'Stable', watch: '—', issue: '—', st: 'IG 2', solicited: 'Solicited', privacy: 'Public', published: '2025-10-08' },
  { company: 'CIRA Securitization Co. — 2025-A', originator: 'CIRA Education', period: 'Q4 2025', rating: 'AA', outlook: 'Stable', watch: '—', issue: 'AA', st: '—', solicited: 'Solicited', privacy: 'Public', published: '2025-12-18' },
  { company: 'Madinet Nasr for Housing & Dev.', originator: '—', period: 'FY 2025', rating: 'BBB+', outlook: 'Negative', watch: 'Negative', issue: '—', st: 'IG 2', solicited: 'Unsolicited', privacy: 'Public', published: '2025-07-15' },
  { company: 'QNB ALAHLI Leasing', originator: '—', period: 'FY 2025', rating: 'AA', outlook: 'Stable', watch: '—', issue: '—', st: 'IG 1', solicited: 'Solicited', privacy: 'Public', published: '2025-12-01' },
];

export const COMMITTEE = [
  { name: 'Dina Farouk', role: 'Lead Analyst', vote: 'Approve', comment: 'Methodology is sound; leverage trajectory justifies AA-.', time: '2026-04-18 11:02', avatar: 'DF' },
  { name: 'Ahmed Tarek', role: 'Lead Analyst', vote: 'Approve', comment: 'Agree. Stable outlook appropriate given backlog visibility.', time: '2026-04-18 11:44', avatar: 'AT' },
  { name: 'Sarah El-Din', role: 'Compliance', vote: 'Approve', comment: 'Disclosures complete. No regulatory concerns.', time: '2026-04-18 12:31', avatar: 'SE' },
  { name: 'Omar Fahmy', role: 'Primary Analyst', vote: 'Object', comment: 'Concerned working-capital commentary understates FX exposure. Request revision before approval.', time: '2026-04-18 13:15', avatar: 'OF' },
  { name: 'Yara Kamel', role: 'CRO', vote: 'Pending', comment: '', time: '—', avatar: 'YK' },
  { name: 'Mostafa Nour', role: 'Senior Analyst', vote: 'Pending', comment: '', time: '—', avatar: 'MN' },
];

export const IRL_SECTIONS = [
  { id: 'basic', title: 'Company Overview — Basic Info', complete: true, questions: 12 },
  { id: 'business', title: 'Business Model', complete: true, questions: 8 },
  { id: 'highlights', title: 'Key Highlights', complete: true, questions: 6 },
  { id: 'external', title: 'Rating by Other Agency', complete: true, questions: 4 },
  { id: 'purpose', title: 'Purpose of Credit Rating', complete: true, questions: 3 },
  { id: 'breakdowns', title: 'Breakdowns (Revenue / Cost / Geo)', complete: false, questions: 14 },
  { id: 'governance', title: 'Governance, Management & ESG', complete: false, questions: 38 },
  { id: 'docs', title: 'Documents Required', complete: false, questions: 9 },
];

export const NOTIFICATIONS = [
  { ts: '10 min ago', cat: 'Committee', title: 'Vote required — CASE-2026-0418', body: 'Orascom Construction PLC · FY 2026 Annual. Quorum at 4 of 6; window closes in 1d 22h.', unread: true },
  { ts: '1 hr ago', cat: 'SLA', title: 'SLA breach — CASE-2026-0420', body: 'Arab Investment Bank · Awaiting Additional Documents. Escalated to Primary Analyst.', unread: true },
  { ts: '3 hr ago', cat: 'Press Release', title: 'Client approval due in 2d 14h', body: 'Juhayna Food Industries · FY 2026. Client has not yet responded.', unread: true },
  { ts: 'Yesterday', cat: 'Onboarding', title: 'Onboarding submitted', body: 'Palm Hills Developments submitted IRL for BD and Compliance review.', unread: false },
  { ts: 'Yesterday', cat: 'Surveillance', title: 'Surveillance due in 2 months', body: 'Madinet Nasr for Housing & Dev. — next surveillance target 2026-06-15.', unread: false },
];

export const PERSONAS = {
  'lead-analyst': { name: 'Dina Farouk', role: 'Lead Analyst', team: 'Rating · Corporate & Real Estate', initials: 'DF', tier: 'Internal (T3)' },
  'analyst': { name: 'Hana Rashad', role: 'Analyst I', team: 'Rating · Corporate', initials: 'HR', tier: 'Internal (T3)' },
  'bd-agent': { name: 'Youssef Mansour', role: 'BD Agent', team: 'Business Development', initials: 'YM', tier: 'Internal (T3)' },
  'compliance': { name: 'Sarah El-Din', role: 'Compliance Officer', team: 'Compliance & Control', initials: 'SE', tier: 'Internal (T3)' },
  'client-admin': { name: 'Tarek Abdel-Wahab', role: 'Client Admin', team: 'Orascom Construction PLC', initials: 'TA', tier: 'Subscribed (T2)' },
  'admin': { name: 'Nadia Farid', role: 'App Admin', team: 'IT & Platform', initials: 'NF', tier: 'Internal (T3)' },
};

export const TWEAK_DEFAULTS = {
  primaryColor: '#4B1C1C',
  creamColor: '#FFFDA9',
  mintColor: '#4a7a1e',
  density: 'normal',
  showSLA: true,
  chipStyle: 'brand',
};

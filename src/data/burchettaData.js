export const FIRM_INFO = {
  name: 'Burchetta & Associates',
  shortName: 'Burchetta Law',
  tagline: 'Complex Litigation, Mediation & Advocacy',
  website: 'https://www.burchettalaw.com/',
  phone: '917-324-9000',
  fax: '917-591-6603',
  email: 'james@burchettalaw.com',
  offices: [
    {
      id: 'ny',
      city: 'New York',
      label: 'Manhattan Flagship',
      address: '100 Park Avenue, Suite 1700',
      cityStateZip: 'New York, NY 10017',
      hours: 'Mon–Fri · 8:30 AM – 6:30 PM',
      phone: '917-324-9000',
      mapCoords: { x: '38%', y: '56%' },
    },
    {
      id: 'ct',
      city: 'Greenwich',
      label: 'Connecticut Office',
      address: '140 Milbank Avenue',
      cityStateZip: 'Greenwich, CT 06830',
      hours: 'Mon–Fri · 9:00 AM – 5:30 PM',
      phone: '917-324-9000',
      mapCoords: { x: '68%', y: '34%' },
    },
  ],
};

export const CATEGORIES = [
  { id: 'all', label: 'All Areas', icon: 'Scale' },
  { id: 'litigation', label: 'Litigation', icon: 'Gavel' },
  { id: 'mediation', label: 'Mediation', icon: 'Handshake' },
  { id: 'medical', label: 'Medical', icon: 'HeartPulse' },
  { id: 'corporate', label: 'Corporate', icon: 'Building2' },
  { id: 'international', label: 'Intl Rights', icon: 'Globe' },
];

export const PRACTICE_CARDS = [
  {
    id: 'complex-litigation',
    category: 'litigation',
    segment: 'corporate',
    badge: '40+ Years Exp.',
    title: 'Complex Litigation',
    headlineStat: 'High-Stakes Advocacy',
    location: '100 Park Ave, New York, NY',
    officeId: 'ny',
    image: '/images/nyc-office.jpg',
    gradientFallback: 'linear-gradient(135deg, #0B2545 0%, #134074 50%, #1D4ED8 100%)',
    meta: {
      lead: 'James D. Burchetta, Esq.',
      track: 'Federal & State Courts',
      consultation: 'Free Review',
      availability: 'Immediate Intake',
    },
    summary:
      'Strategic representation in high-stakes civil, commercial, and multi-party litigation led by James D. Burchetta, Esq. with over four decades of courtroom and settlement experience.',
    highlights: [
      'Multi-jurisdictional trial & appellate strategy',
      'Commercial, contract & fiduciary disputes',
      'Direct senior-partner case oversight',
    ],
  },
  {
    id: 'mediation-odr',
    category: 'mediation',
    segment: 'corporate',
    badge: 'Patented ODR',
    title: 'Mediation & Settlement',
    headlineStat: 'CyberSettle Heritage',
    location: '140 Milbank Ave, Greenwich, CT',
    officeId: 'ct',
    image: '/images/nyc-office.jpg',
    gradientFallback: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 60%, #3B82F6 100%)',
    meta: {
      lead: 'James D. Burchetta, Esq.',
      track: 'ADR & Online Resolution',
      consultation: 'Free Review',
      availability: 'NY & CT Suites',
    },
    summary:
      'Innovative alternative dispute resolution grounded in U.S. patented online dispute resolution systems co-founded by Mr. Burchetta (CyberSettle.com & DebtResolve.com).',
    highlights: [
      'Structured private & court-annexed mediation',
      'Double-blind settlement valuation frameworks',
      'Faster, confidential resolution without trial delay',
    ],
  },
  {
    id: 'why-my-child',
    category: 'medical',
    segment: 'individual',
    badge: 'Why My Child',
    title: 'Birth & Brain Injury',
    headlineStat: 'National Advocacy',
    location: 'New York & Greenwich, CT',
    officeId: 'ny',
    image: '/images/nyc-office.jpg',
    gradientFallback: 'linear-gradient(135deg, #0F3D5E 0%, #165B8A 55%, #2B8CBE 100%)',
    meta: {
      lead: 'Burchetta & Associates',
      track: 'Medical Malpractice',
      consultation: 'Contingency / Free',
      availability: '24/7 Family Line',
    },
    summary:
      'Dedicated medical malpractice and birth-related brain injury representation, including the firm’s national "Why My Child" advocacy program supporting families seeking answers and accountability.',
    highlights: [
      'Birth trauma & neonatal brain injury review',
      'Independent medical expert consultation',
      'No legal fee unless recovery is achieved',
    ],
  },
  {
    id: 'corporate-disputes',
    category: 'corporate',
    segment: 'corporate',
    badge: 'NY & CT Bar',
    title: 'Corporate Disputes',
    headlineStat: 'Executive Counsel',
    location: '100 Park Ave, Suite 1700, NY',
    officeId: 'ny',
    image: '/images/nyc-office.jpg',
    gradientFallback: 'linear-gradient(135deg, #172554 0%, #1E40AF 60%, #3B82F6 100%)',
    meta: {
      lead: 'Burchetta & Of Counsel',
      track: 'Corporate & Trusts',
      consultation: 'Free Review',
      availability: 'Priority Scheduling',
    },
    summary:
      'Decisive counsel for closely held businesses, executives, and institutional stakeholders navigating partnership disputes, breach of fiduciary duty, and commercial restructuring.',
    highlights: [
      'Shareholder & partnership dispute resolution',
      'Executive employment & IP licensing claims',
      'Coordinated NY & Connecticut representation',
    ],
  },
  {
    id: 'international-rights',
    category: 'international',
    segment: 'individual',
    badge: 'Global Claims',
    title: 'International Rights',
    headlineStat: 'Cross-Border Counsel',
    location: '100 Park Ave, New York, NY',
    officeId: 'ny',
    image: '/images/nyc-office.jpg',
    gradientFallback: 'linear-gradient(135deg, #0C2D48 0%, #145DA0 60%, #2E8BC0 100%)',
    meta: {
      lead: 'Burchetta & McCallion',
      track: 'Intl Rights & Mass Torts',
      consultation: 'Free Review',
      availability: 'Global Intake',
    },
    summary:
      'Representation in international rights violations, mass torts, and complex cross-border civil claims alongside Of Counsel Kenneth F. McCallion, Esq.',
    highlights: [
      'International human & civil rights litigation',
      'Mass tort & multi-district coordination',
      'Cross-border asset & treaty claim strategy',
    ],
  },
];

export const ATTORNEYS = [
  {
    id: 'james-burchetta',
    name: 'James D. Burchetta, Esq.',
    role: 'Principal Attorney & Founder',
    experience: '40+ Years Experience',
    offices: 'New York, NY · Greenwich, CT',
    email: 'james@burchettalaw.com',
    initials: 'JB',
    bio: 'Principal of Burchetta & Associates and former senior partner of Burchetta, Cerussi & Spring. Handles complex litigation, mass torts, medical malpractice, and mediation. Holds multiple U.S. patents for online dispute resolution systems and co-founded CyberSettle.com, DebtResolve.com, and NiceFrog.com.',
    specialties: ['Complex Litigation', 'Mediation & ODR', 'Medical Malpractice', 'Mass Torts'],
  },
  {
    id: 'kenneth-mccallion',
    name: 'Kenneth F. McCallion, Esq.',
    role: 'Of Counsel',
    experience: 'Senior Trial Counsel',
    offices: 'New York, NY',
    email: 'james@burchettalaw.com',
    initials: 'KM',
    bio: 'Heads an accomplished team of civil litigation, estate, and trust attorneys at McCallion & Associates and serves Of Counsel to Burchetta & Associates on complex civil, international rights, and commercial matters.',
    specialties: ['International Rights', 'Civil Litigation', 'Estates & Trusts', 'Corporate'],
  },
];

export const INITIAL_CASES = [
  {
    id: 'BA-2026-104',
    title: 'Commercial Contract Mediation',
    category: 'Mediation & Settlement',
    office: '100 Park Ave, New York, NY',
    status: 'Active Review',
    step: 2,
    totalSteps: 4,
    updated: '2 hours ago',
    lead: 'James D. Burchetta, Esq.',
    nextAction: 'Preliminary ODR settlement conference scheduled for Thu 10:30 AM EST.',
  },
  {
    id: 'BA-2026-089',
    title: 'Medical Records & Expert Evaluation',
    category: 'Why My Child · Birth Injury',
    office: '140 Milbank Ave, Greenwich, CT',
    status: 'Expert Intake',
    step: 1,
    totalSteps: 4,
    updated: 'Yesterday',
    lead: 'Burchetta Intake Team',
    nextAction: 'Upload remaining hospital records or confirm callback time.',
  },
];

export const INITIAL_MESSAGES = [
  {
    id: 'm1',
    sender: 'James D. Burchetta, Esq.',
    role: 'Principal Attorney',
    time: '10:14 AM',
    text: 'Welcome to the Burchetta & Associates client portal. We have received your preliminary inquiry and are reviewing the jurisdiction details.',
    incoming: true,
  },
  {
    id: 'm2',
    sender: 'You',
    role: 'Client',
    time: '10:18 AM',
    text: 'Thank you. Would it be possible to schedule a consultation at the 100 Park Ave office or via video?',
    incoming: false,
  },
  {
    id: 'm3',
    sender: 'Intake Coordinator',
    role: 'New York Office',
    time: '10:22 AM',
    text: 'Yes — both in-person at 100 Park Ave and virtual consultations are available this week. Tap "Book consultation" on Home or reply here with your preferred time.',
    incoming: true,
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Case Review Updated',
    body: 'James D. Burchetta, Esq. reviewed your Commercial Mediation summary.',
    time: '12m ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'New York & Greenwich Hours',
    body: 'Direct intake line (917-324-9000) is open for urgent consultations.',
    time: '3h ago',
    unread: true,
  },
];

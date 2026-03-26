'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Shield,
  Radio,
  Wallet,
  BarChart3,
  Bell,
  Activity,
  Globe,
  Sparkles,
  ChevronRight,
  HeartHandshake,
  Server,
  LineChart,
  CheckCircle2,
  Zap,
  Users,
  FileText,
  WifiOff,
  Clock3,
  BadgeCheck,
  CircleDollarSign,
  Building2,
  Menu,
  X,
  TimerReset,
  KeyRound,
  Receipt,
  Route,
  Eye,
  ShieldCheck,
  BookOpen,
  PlayCircle,
  Monitor,
} from 'lucide-react';

const landingDeck = [
  {
    id: 'mission',
    title: 'Mission Surface',
    eyebrow: 'Page 01',
    summary:
      'A YC-style top-level narrative for why Bitcoin emergency infrastructure matters when movements lose access to rails.',
    bullets: ['Board-level framing', 'Urgency metric ribbon', 'Investable language'],
  },
  {
    id: 'journalists',
    title: 'Journalist Response',
    eyebrow: 'Page 02',
    summary:
      'Show reporters how donations, stipends, and protected field reimbursements move through the stack.',
    bullets: ['Field expense flow', 'Contributor protection', 'Rapid setup'],
  },
  {
    id: 'ngos',
    title: 'NGO Treasury',
    eyebrow: 'Page 03',
    summary:
      'A premium landing surface for nonprofit operators managing emergency relief, salary continuity, and donor confidence.',
    bullets: ['Treasury control', 'Dual approval', 'Audit snapshots'],
  },
  {
    id: 'diaspora',
    title: 'Diaspora Funding',
    eyebrow: 'Page 04',
    summary:
      'Position the product as the bridge between global supporters and local civil society teams under pressure.',
    bullets: ['Global donor rails', 'Fast routing', 'Narrative proof'],
  },
  {
    id: 'censorship',
    title: 'Censorship Fallback',
    eyebrow: 'Page 05',
    summary:
      'Illustrates how a public support presence can move from web to Nostr to low-bandwidth mode without losing trust.',
    bullets: ['Fallback routing', 'Relay publishing', 'Low-bandwidth entry'],
  },
  {
    id: 'privacy',
    title: 'Privacy Design',
    eyebrow: 'Page 06',
    summary:
      'Explains donor privacy, rotating receive flows, protected disbursement, and beneficiary discretion in plain language.',
    bullets: ['Protected receiving', 'Safer identity surface', 'Role-based visibility'],
  },
  {
    id: 'field',
    title: 'Field Operations',
    eyebrow: 'Page 07',
    summary:
      'A responsive story for volunteers, legal aid teams, shelters, and coordinators moving under urgent constraints.',
    bullets: ['Voucher issuance', 'Urgent routing', 'Team tracking'],
  },
  {
    id: 'proof',
    title: 'Proof & Metrics',
    eyebrow: 'Page 08',
    summary:
      'A trust page for donors and partners with dashboards, receipts, performance bars, and transparent impact summaries.',
    bullets: ['Receipt wall', 'Impact board', 'Live counters'],
  },
  {
    id: 'partners',
    title: 'Partner Surface',
    eyebrow: 'Page 09',
    summary:
      'Explains how rights organizations, advocacy networks, and philanthropic funds can onboard or co-run deployments.',
    bullets: ['Partner portal', 'Shared operations', 'Regional setup'],
  },
  {
    id: 'developer',
    title: 'Developer Surface',
    eyebrow: 'Page 10',
    summary:
      'A polished view for grants and technical evaluators showing APIs, modules, deployment options, and system health.',
    bullets: ['API layer', 'Module health', 'Deployment paths'],
  },
  {
    id: 'mainnet',
    title: 'Mainnet Access',
    eyebrow: 'Page 11',
    summary:
      'A premium access layer that makes the app feel live, serious, and production-minded, with deep links and readiness status.',
    bullets: ['Mainnet console', 'Readiness bars', 'Operator access'],
  },
];

const demoDefinitions = [
  ['donation', 'Generate Donation Flow', 'Creates a protected public support flow with rotating request logic.'],
  ['silent', 'Rotate Receive Surface', 'Refreshes the receive mode for a safer donor experience.'],
  ['voucher', 'Issue Voucher', 'Mints a field voucher for transport, meals, or urgent relief.'],
  ['stipend', 'Queue Stipend', 'Adds a trusted contributor stipend into payout review.'],
  ['nostr', 'Publish Fallback Relay', 'Pushes the support profile into relay-ready fallback mode.'],
  ['offline', 'Enable Low-Bandwidth Pack', 'Packages a compact entry screen for limited connectivity.'],
  ['audit', 'Snapshot Audit', 'Creates a clean donor-facing operating snapshot.'],
  ['proof', 'Post Proof Card', 'Adds a public proof tile without exposing beneficiary data.'],
  ['team', 'Add Field Operator', 'Expands the response roster with scoped permissions.'],
  ['case', 'Open Case File', 'Creates a new mission card for an active response scenario.'],
  ['payout', 'Review Payout Batch', 'Moves the next payout set into approval mode.'],
  ['risk', 'Run Risk Scan', 'Refreshes route health and operational risk readings.'],
  ['donor', 'Create Donor Segment', 'Builds a supporter segment for tailored reporting.'],
  ['language', 'Load Language Pack', 'Enables local-language onboarding assets.'],
  ['receipt', 'Generate Receipt', 'Creates a donor-ready receipt card for accountability.'],
  ['bundle', 'Build Crisis Bundle', 'Packages comms, treasury, and field status into one deck.'],
  ['role', 'Toggle Guardian Approval', 'Adds or removes approval controls for sensitive flows.'],
  ['health', 'Refresh System Health', 'Updates module uptime, routing, and readiness indicators.'],
  ['impact', 'Update Impact Board', 'Rolls the public impact wall forward with fresh metrics.'],
  ['partner', 'Open Partner Space', 'Activates a collaborator workspace for an NGO or funder.'],
  ['export', 'Export Grant Deck', 'Builds a polished deck snapshot for reviewers.'],
  ['mainnetconsole', 'Open Mainnet Console', 'Loads the production access panel for operators.'],
  ['stress', 'Stress Test Flow', 'Simulates volume across treasury, relay, and voucher paths.'],
  ['reconcile', 'Reconcile Treasury', 'Balances the demo treasury with pending and completed actions.'],
];

const navItems = [
  { id: 'landing', label: 'Landing', icon: Sparkles },
  { id: 'stories', label: 'Story Pages', icon: FileText },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'demos', label: '24 Demos', icon: PlayCircle },
  { id: 'mainnet', label: 'Mainnet', icon: Globe },
];

const miniStatsSeed = [
  { label: 'Protected flows', value: 94 },
  { label: 'Treasury readiness', value: 88 },
  { label: 'Relay resilience', value: 91 },
  { label: 'Field response', value: 84 },
];

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Badge({ children, dark = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        dark
          ? 'border-white/20 bg-white/5 text-white/80'
          : 'border-pink-200 bg-white/70 text-zinc-700 backdrop-blur'
      )}
    >
      {children}
    </span>
  );
}

function Progress({ label, value, hint }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-700">{label}</span>
        <span className="font-medium text-zinc-500">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-pink-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8 }}
          className="h-full rounded-full bg-gradient-to-r from-pink-300 via-fuchsia-300 to-rose-300"
        />
      </div>
      {hint ? <p className="text-xs text-zinc-400">{hint}</p> : null}
    </div>
  );
}

function StatCard({ icon: Icon, title, value, sub, soft = false }) {
  return (
    <div
      className={cn(
        'rounded-[28px] border p-5 shadow-[0_15px_60px_rgba(255,120,180,0.08)]',
        soft ? 'border-zinc-900/10 bg-zinc-950 text-white' : 'border-pink-100 bg-white/80 backdrop-blur'
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className={cn('rounded-2xl p-3', soft ? 'bg-white/10' : 'bg-pink-50')}>
          <Icon className={cn('h-5 w-5', soft ? 'text-white' : 'text-pink-500')} />
        </div>
        <Badge dark={soft}>{sub}</Badge>
      </div>
      <div className={cn('text-3xl font-semibold tracking-tight', soft ? 'text-white' : 'text-zinc-900')}>
        {value}
      </div>
      <div className={cn('mt-1 text-sm', soft ? 'text-white/70' : 'text-zinc-500')}>{title}</div>
    </div>
  );
}

function DemoCard({ item, count, onRun }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4 }}
      className="group rounded-[28px] border border-pink-100 bg-white/85 p-5 shadow-[0_15px_40px_rgba(255,120,180,0.08)] backdrop-blur"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-pink-500">Demo Module</div>
          <div className="mt-1 text-lg font-semibold text-zinc-900">{item[1]}</div>
        </div>
        <div className="rounded-2xl border border-pink-200 bg-pink-50 px-3 py-2 text-sm font-medium text-pink-600">
          {count}
        </div>
      </div>
      <p className="mb-5 text-sm leading-6 text-zinc-500">{item[2]}</p>
      <button
        onClick={() => onRun(item[0], item[1])}
        className="inline-flex items-center gap-2 rounded-2xl bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition hover:opacity-90"
      >
        Run demo <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

function StoryCard({ page, active, onSelect }) {
  return (
    <button
      onClick={() => onSelect(page.id)}
      className={cn(
        'w-full rounded-[26px] border p-5 text-left transition',
        active
          ? 'border-pink-300 bg-gradient-to-br from-white to-pink-50 shadow-[0_20px_60px_rgba(255,105,180,0.10)]'
          : 'border-pink-100 bg-white/75 hover:border-pink-200 hover:bg-white'
      )}
    >
      <div className="text-xs uppercase tracking-[0.22em] text-pink-500">{page.eyebrow}</div>
      <div className="mt-2 text-lg font-semibold text-zinc-900">{page.title}</div>
      <p className="mt-3 text-sm leading-6 text-zinc-500">{page.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {page.bullets.map((bullet) => (
          <Badge key={bullet}>{bullet}</Badge>
        ))}
      </div>
    </button>
  );
}

function PreLanding({ onEnter }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.14),_transparent_40%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:100px_100px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-8 lg:px-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-3">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.28em] text-white/50">Mushee</div>
              <div className="text-sm text-white/80">Blackout Kit</div>
            </div>
          </div>
          <Badge dark>Europe Global Incorporated</Badge>
        </div>

        <div className="grid gap-8 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-6 flex flex-wrap gap-3">
              <Badge dark>Prelanding</Badge>
              <Badge dark>Black / White</Badge>
              <Badge dark>Grant-grade surface</Badge>
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              A crisis treasury, donation, and response operating system for civil society under pressure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              Built like a serious YC product. Premium shell. Mainnet access layer. Multi-surface dashboard. Live demo modules. Board-ready story.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onEnter}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Enter experience <ArrowRight className="h-4 w-4" />
              </button>
              <button className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium text-white/90">
                View operator deck <FileText className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="rounded-[34px] border border-white/10 bg-white/5 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-white/40">Readiness</div>
                <div className="mt-1 text-xl font-semibold">Executive board</div>
              </div>
              <Badge dark>Live prototype</Badge>
            </div>
            <div className="space-y-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span>Surface quality</span>
                  <span>96%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[96%] rounded-full bg-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Pages', '11'],
                  ['Demo modules', '24'],
                  ['Mainnet states', '6'],
                  ['Dash toggles', '8'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-black/50 p-4">
                    <div className="text-2xl font-semibold">{value}</div>
                    <div className="mt-1 text-sm text-white/45">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/10 pt-6 text-sm text-white/45 md:grid-cols-4">
          <div>Donation continuity</div>
          <div>Privacy-preserving routing</div>
          <div>Emergency payout operations</div>
          <div>Censorship fallback surfaces</div>
        </div>
      </div>
    </div>
  );
}

export default function MusheeBlackoutKitDemo() {
  const [entered, setEntered] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeNav, setActiveNav] = useState('landing');
  const [activeStory, setActiveStory] = useState(landingDeck[0].id);
  const [submitted, setSubmitted] = useState(false);
  const [crisisMode, setCrisisMode] = useState(true);
  const [lowBandwidth, setLowBandwidth] = useState(false);
  const [guardianMode, setGuardianMode] = useState(true);
  const [proofWall, setProofWall] = useState(true);
  const [mainnetGate, setMainnetGate] = useState(false);
  const [stats, setStats] = useState({
    donors: 1284,
    flows: 342,
    vouchers: 64,
    operators: 18,
    uptime: 99.2,
    runway: 14,
    raised: 48200,
    payouts: 171,
  });
  const [demoCounts, setDemoCounts] = useState(
    Object.fromEntries(demoDefinitions.map((item) => [item[0], 0]))
  );
  const [activityFeed, setActivityFeed] = useState([
    'Crisis mode armed for civic response workspace.',
    'Protected donation board loaded successfully.',
    'Main dashboard rendered with premium operator metrics.',
  ]);

  const activeStoryData = useMemo(
    () => landingDeck.find((page) => page.id === activeStory) || landingDeck[0],
    [activeStory]
  );

  const performanceStats = useMemo(() => {
    const base = [...miniStatsSeed];
    return base.map((item) => ({
      ...item,
      value:
        item.label === 'Treasury readiness'
          ? guardianMode
            ? item.value + 4
            : item.value - 6
          : item.label === 'Relay resilience'
            ? lowBandwidth
              ? item.value + 3
              : item.value
            : item.label === 'Field response'
              ? crisisMode
                ? item.value + 7
                : item.value - 4
              : item.value,
    }));
  }, [guardianMode, lowBandwidth, crisisMode]);

  const runDemo = (id, label) => {
    setDemoCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    setActivityFeed((prev) => [`${label} executed successfully.`, ...prev].slice(0, 9));

    setStats((prev) => {
      switch (id) {
        case 'donation':
          return { ...prev, donors: prev.donors + 12, flows: prev.flows + 1, raised: prev.raised + 1600 };
        case 'silent':
          return { ...prev, flows: prev.flows + 3 };
        case 'voucher':
          return { ...prev, vouchers: prev.vouchers + 2 };
        case 'stipend':
          return { ...prev, payouts: prev.payouts + 4 };
        case 'nostr':
          return { ...prev, flows: prev.flows + 1 };
        case 'offline':
          setLowBandwidth(true);
          return prev;
        case 'audit':
        case 'proof':
        case 'receipt':
        case 'impact':
          return { ...prev, uptime: Math.min(99.9, Number((prev.uptime + 0.1).toFixed(1))) };
        case 'team':
          return { ...prev, operators: prev.operators + 1 };
        case 'case':
          return { ...prev, runway: prev.runway + 1 };
        case 'payout':
          return { ...prev, payouts: prev.payouts + 9 };
        case 'risk':
          return { ...prev, uptime: Math.min(99.9, Number((prev.uptime + 0.2).toFixed(1))) };
        case 'language':
          return { ...prev, donors: prev.donors + 6 };
        case 'bundle':
          return { ...prev, flows: prev.flows + 2, payouts: prev.payouts + 2 };
        case 'role':
          setGuardianMode((v) => !v);
          return prev;
        case 'health':
          return { ...prev, uptime: 99.8 };
        case 'partner':
          return { ...prev, operators: prev.operators + 2, donors: prev.donors + 20 };
        case 'export':
          setSubmitted(true);
          return prev;
        case 'mainnetconsole':
          setMainnetGate(true);
          setActiveNav('mainnet');
          return prev;
        case 'stress':
          return { ...prev, flows: prev.flows + 7, payouts: prev.payouts + 6 };
        case 'reconcile':
          return { ...prev, runway: prev.runway + 2, uptime: Math.min(99.9, Number((prev.uptime + 0.1).toFixed(1))) };
        default:
          return prev;
      }
    });
  };

  if (!entered) {
    return <PreLanding onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fff_0%,#fff7fb_30%,#fff_100%)] text-zinc-900">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute right-[-8rem] top-1/4 h-[24rem] w-[24rem] rounded-full bg-fuchsia-100/50 blur-3xl" />
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,182,206,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,182,206,0.14)_1px,transparent_1px)] [background-size:100px_100px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-pink-200 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-pink-200 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-4 lg:px-6">
        <div className="rounded-[34px] border border-pink-100 bg-white/75 p-4 shadow-[0_30px_100px_rgba(255,105,180,0.08)] backdrop-blur lg:p-5">
          <div className="flex items-center justify-between gap-4 rounded-[28px] border border-pink-100 bg-white/80 px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-zinc-950 p-3 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-pink-500">Mushee</div>
                <div className="text-sm text-zinc-500">Blackout Kit — Premium Demo Surface</div>
              </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveNav(item.id)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition',
                      activeNav === item.id
                        ? 'bg-zinc-950 text-white'
                        : 'bg-pink-50 text-zinc-700 hover:bg-pink-100'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSubmitted((v) => !v)}
                className={cn(
                  'hidden rounded-2xl px-4 py-3 text-sm font-medium md:inline-flex',
                  submitted ? 'bg-emerald-100 text-emerald-700' : 'bg-pink-50 text-zinc-700'
                )}
              >
                {submitted ? 'Submitted' : 'Submit deck'}
              </button>
              <button
                onClick={() => setMobileMenu((v) => !v)}
                className="rounded-2xl bg-pink-50 p-3 md:hidden"
              >
                {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenu ? (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-3 grid gap-2 rounded-[28px] border border-pink-100 bg-white p-3 md:hidden"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenu(false);
                      }}
                      className="flex items-center gap-2 rounded-2xl bg-pink-50 px-4 py-3 text-left text-sm font-medium text-zinc-700"
                    >
                      <Icon className="h-4 w-4" /> {item.label}
                    </button>
                  );
                })}
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="mt-5 grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)]">
            <div className="space-y-5">
              <div className="rounded-[30px] border border-pink-100 bg-zinc-950 p-5 text-white shadow-[0_25px_70px_rgba(0,0,0,0.18)]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-white/40">Operator State</div>
                    <div className="mt-2 text-2xl font-semibold">Response shell</div>
                  </div>
                  <Badge dark>Live</Badge>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    [crisisMode, 'Crisis mode'],
                    [lowBandwidth, 'Low bandwidth'],
                    [guardianMode, 'Guardian lock'],
                    [proofWall, 'Proof wall'],
                  ].map(([enabled, label]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <div className="text-xs text-white/45">{label}</div>
                      <div className={cn('mt-1 text-sm font-medium', enabled ? 'text-white' : 'text-white/45')}>
                        {enabled ? 'Enabled' : 'Disabled'}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => setCrisisMode((v) => !v)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    Toggle crisis mode <TimerReset className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setLowBandwidth((v) => !v)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    Toggle low bandwidth <WifiOff className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setGuardianMode((v) => !v)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    Toggle guardian mode <KeyRound className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setProofWall((v) => !v)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    Toggle proof wall <Receipt className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-[30px] border border-pink-100 bg-white/80 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-pink-500">Performance Bars</div>
                    <div className="mt-2 text-xl font-semibold">Readiness board</div>
                  </div>
                  <LineChart className="h-5 w-5 text-pink-400" />
                </div>
                <div className="space-y-5">
                  {performanceStats.map((item) => (
                    <Progress key={item.label} label={item.label} value={item.value} />
                  ))}
                </div>
              </div>

              <div className="rounded-[30px] border border-pink-100 bg-white/80 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-pink-500">Activity</div>
                    <div className="mt-2 text-xl font-semibold">Live feed</div>
                  </div>
                  <Bell className="h-5 w-5 text-pink-400" />
                </div>
                <div className="space-y-3">
                  {activityFeed.map((item, index) => (
                    <div key={`${item}-${index}`} className="rounded-2xl bg-pink-50 px-4 py-3 text-sm text-zinc-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {activeNav === 'landing' && (
                <div className="space-y-5">
                  <div className="rounded-[34px] border border-pink-100 bg-white/85 p-6 shadow-[0_30px_100px_rgba(255,105,180,0.08)] backdrop-blur lg:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge>YC-grade structure</Badge>
                      <Badge>White / Pink</Badge>
                      <Badge>11 landing surfaces</Badge>
                      <Badge>24 working demos</Badge>
                    </div>
                    <div className="mt-6 grid gap-8 xl:grid-cols-[1.2fr_0.8fr] xl:items-end">
                      <div>
                        <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl xl:text-6xl">
                          A heavenly operator experience for emergency bitcoin infrastructure.
                        </h1>
                        <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-500">
                          Sophisticated enough for grant reviewers, polished enough for investors, and interactive enough to feel like a real production surface.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                          <button
                            onClick={() => setActiveNav('demos')}
                            className="inline-flex items-center gap-2 rounded-2xl bg-zinc-950 px-6 py-4 text-sm font-semibold text-white"
                          >
                            Launch demo grid <ArrowRight className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setMainnetGate(true);
                              setActiveNav('mainnet');
                            }}
                            className="inline-flex items-center gap-2 rounded-2xl border border-pink-200 bg-pink-50 px-6 py-4 text-sm font-medium text-zinc-800"
                          >
                            Access mainnet layer <Globe className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="rounded-[32px] border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-5">
                        <div className="mb-5 flex items-center justify-between">
                          <div>
                            <div className="text-xs uppercase tracking-[0.2em] text-pink-500">Operator view</div>
                            <div className="mt-2 text-xl font-semibold">Executive snapshot</div>
                          </div>
                          <Badge>{submitted ? 'Submitted' : 'Draft'}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <StatCard icon={CircleDollarSign} title="Raised demo value" value={`$${stats.raised.toLocaleString()}`} sub="Capital" />
                          <StatCard icon={Route} title="Protected flows" value={stats.flows} sub="Routing" />
                          <StatCard icon={Users} title="Operators" value={stats.operators} sub="Team" />
                          <StatCard icon={Wallet} title="Vouchers" value={stats.vouchers} sub="Issued" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
                    <StatCard icon={Users} title="Supporters onboarded" value={stats.donors.toLocaleString()} sub="Global" />
                    <StatCard icon={Shield} title="Protected payouts" value={stats.payouts} sub="Processed" />
                    <StatCard icon={Activity} title="System uptime" value={`${stats.uptime}%`} sub="Health" />
                    <StatCard icon={Clock3} title="Runway coverage" value={`${stats.runway} mo`} sub="Treasury" />
                  </div>

                  <div className="grid gap-5 lg:grid-cols-3">
                    <div className="rounded-[30px] border border-pink-100 bg-white/85 p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="rounded-2xl bg-pink-50 p-3 text-pink-500">
                          <HeartHandshake className="h-5 w-5" />
                        </div>
                        <div className="text-xl font-semibold">For organizations</div>
                      </div>
                      <p className="text-sm leading-7 text-zinc-500">
                        A controlled donation, treasury, and field operations experience with premium reporting and response toggles.
                      </p>
                    </div>
                    <div className="rounded-[30px] border border-pink-100 bg-white/85 p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="rounded-2xl bg-pink-50 p-3 text-pink-500">
                          <Radio className="h-5 w-5" />
                        </div>
                        <div className="text-xl font-semibold">For crisis response</div>
                      </div>
                      <p className="text-sm leading-7 text-zinc-500">
                        Nostr fallback, low-bandwidth entry, and rapidly deployable field voucher experiences that still look premium.
                      </p>
                    </div>
                    <div className="rounded-[30px] border border-pink-100 bg-white/85 p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="rounded-2xl bg-pink-50 p-3 text-pink-500">
                          <Server className="h-5 w-5" />
                        </div>
                        <div className="text-xl font-semibold">For evaluators</div>
                      </div>
                      <p className="text-sm leading-7 text-zinc-500">
                        The prototype exposes dashboards, performance bars, working cards, story pages, and a mainnet access layer.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeNav === 'stories' && (
                <div className="grid gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
                  <div className="space-y-4">
                    {landingDeck.map((page) => (
                      <StoryCard
                        key={page.id}
                        page={page}
                        active={activeStory === page.id}
                        onSelect={setActiveStory}
                      />
                    ))}
                  </div>

                  <div className="rounded-[34px] border border-pink-100 bg-white/85 p-6 shadow-[0_30px_100px_rgba(255,105,180,0.08)] lg:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-pink-500">Selected landing page</div>
                        <div className="mt-2 text-3xl font-semibold">{activeStoryData.title}</div>
                      </div>
                      <Badge>{activeStoryData.eyebrow}</Badge>
                    </div>
                    <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">{activeStoryData.summary}</p>

                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                      {activeStoryData.bullets.map((bullet) => (
                        <div key={bullet} className="rounded-[26px] border border-pink-100 bg-pink-50/60 p-5">
                          <div className="flex items-center justify-between">
                            <div className="text-sm font-medium text-zinc-800">{bullet}</div>
                            <ChevronRight className="h-4 w-4 text-pink-400" />
                          </div>
                          <p className="mt-3 text-sm leading-6 text-zinc-500">
                            A polished micro-surface that feels ready for live review, demo narration, and investor-style walkthroughs.
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 rounded-[30px] border border-pink-100 bg-zinc-950 p-6 text-white">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-[0.22em] text-white/35">Preview shell</div>
                          <div className="mt-2 text-2xl font-semibold">Presentation canvas</div>
                        </div>
                        <Badge dark>Premium</Badge>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        {[
                          [Monitor, 'Hero section'],
                          [BarChart3, 'Metric rail'],
                          [Shield, 'Trust layer'],
                          [Globe, 'Access surface'],
                        ].map(([Icon, label]) => (
                          <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                            <Icon className="h-5 w-5 text-white/80" />
                            <div className="mt-4 text-sm text-white/80">{label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeNav === 'dashboard' && (
                <div className="space-y-5">
                  <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[34px] border border-pink-100 bg-white/85 p-6 lg:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-xs uppercase tracking-[0.22em] text-pink-500">Toggle dashboard</div>
                          <div className="mt-2 text-3xl font-semibold">Operator command center</div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            [crisisMode, setCrisisMode, 'Crisis'],
                            [lowBandwidth, setLowBandwidth, 'Low-band'],
                            [guardianMode, setGuardianMode, 'Guardian'],
                            [proofWall, setProofWall, 'Proof'],
                          ].map(([value, setter, label]) => (
                            <button
                              key={label}
                              onClick={() => setter(!value)}
                              className={cn(
                                'rounded-2xl px-4 py-3 text-sm font-medium',
                                value ? 'bg-zinc-950 text-white' : 'bg-pink-50 text-zinc-700'
                              )}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <StatCard icon={Wallet} title="Treasury balance" value={`$${stats.raised.toLocaleString()}`} sub="Demo capital" />
                        <StatCard icon={Route} title="Active routes" value={stats.flows} sub="Flow engine" />
                        <StatCard icon={Users} title="Trusted operators" value={stats.operators} sub="Access" />
                        <StatCard icon={Receipt} title="Receipts generated" value={demoCounts.receipt + demoCounts.audit + 14} sub="Proofs" />
                      </div>

                      <div className="mt-8 grid gap-4 lg:grid-cols-2">
                        <div className="rounded-[28px] border border-pink-100 bg-pink-50/50 p-5">
                          <div className="mb-4 flex items-center justify-between">
                            <div className="text-lg font-semibold">Response systems</div>
                            <Activity className="h-5 w-5 text-pink-500" />
                          </div>
                          <div className="space-y-5">
                            <Progress label="Mission readiness" value={crisisMode ? 95 : 72} />
                            <Progress label="Protected disbursement" value={guardianMode ? 90 : 68} />
                            <Progress label="Connectivity resilience" value={lowBandwidth ? 94 : 79} />
                          </div>
                        </div>
                        <div className="rounded-[28px] border border-pink-100 bg-pink-50/50 p-5">
                          <div className="mb-4 flex items-center justify-between">
                            <div className="text-lg font-semibold">Trust systems</div>
                            <Eye className="h-5 w-5 text-pink-500" />
                          </div>
                          <div className="space-y-5">
                            <Progress label="Public proof layer" value={proofWall ? 92 : 57} />
                            <Progress label="Mainnet readiness" value={mainnetGate ? 97 : 83} />
                            <Progress label="Grant review score" value={submitted ? 96 : 88} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[34px] border border-pink-100 bg-zinc-950 p-6 text-white lg:p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-[0.22em] text-white/35">Focus modes</div>
                          <div className="mt-2 text-3xl font-semibold">Operational stack</div>
                        </div>
                        <Badge dark>{mainnetGate ? 'Connected' : 'Standby'}</Badge>
                      </div>
                      <div className="mt-8 grid gap-4">
                        {[
                          [Shield, 'Protected donation flows', crisisMode],
                          [Radio, 'Relay fallback', true],
                          [WifiOff, 'Low-bandwidth shell', lowBandwidth],
                          [Users, 'Team permissions', guardianMode],
                          [Receipt, 'Proof wall publication', proofWall],
                          [Globe, 'Mainnet access route', mainnetGate],
                        ].map(([Icon, label, live]) => (
                          <div key={label} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="rounded-2xl bg-white/10 p-3">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="text-sm font-medium">{label}</div>
                                <div className="text-xs text-white/40">Premium module surface</div>
                              </div>
                            </div>
                            <div className={cn('text-sm font-medium', live ? 'text-white' : 'text-white/35')}>
                              {live ? 'Live' : 'Idle'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeNav === 'demos' && (
                <div className="space-y-5">
                  <div className="rounded-[34px] border border-pink-100 bg-white/85 p-6 lg:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-pink-500">Interactive grid</div>
                        <div className="mt-2 text-3xl font-semibold">24 working demo modules</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => {
                            demoDefinitions.slice(0, 6).forEach((item) => runDemo(item[0], item[1]));
                          }}
                          className="rounded-2xl bg-zinc-950 px-4 py-3 text-sm font-medium text-white"
                        >
                          Run opening sequence
                        </button>
                        <button
                          onClick={() => {
                            setDemoCounts(Object.fromEntries(demoDefinitions.map((item) => [item[0], 0])));
                            setActivityFeed([
                              'Demo grid reset to clean state.',
                              'Command center awaiting next action.',
                              'Premium shell remains active.',
                            ]);
                          }}
                          className="rounded-2xl bg-pink-50 px-4 py-3 text-sm font-medium text-zinc-700"
                        >
                          Reset demo grid
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {demoDefinitions.map((item) => (
                      <DemoCard
                        key={item[0]}
                        item={item}
                        count={demoCounts[item[0]]}
                        onRun={runDemo}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeNav === 'mainnet' && (
                <div className="space-y-5">
                  <div className="rounded-[34px] border border-pink-100 bg-white/85 p-6 shadow-[0_30px_100px_rgba(255,105,180,0.08)] lg:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-pink-500">Main app access</div>
                        <div className="mt-2 text-3xl font-semibold">Mainnet access layer</div>
                      </div>
                      <button
                        onClick={() => setMainnetGate((v) => !v)}
                        className={cn(
                          'rounded-2xl px-4 py-3 text-sm font-medium',
                          mainnetGate ? 'bg-zinc-950 text-white' : 'bg-pink-50 text-zinc-700'
                        )}
                      >
                        {mainnetGate ? 'Connected' : 'Connect gateway'}
                      </button>
                    </div>

                    <div className="mt-8 grid gap-5 xl:grid-cols-[1fr_0.95fr]">
                      <div className="grid gap-4 md:grid-cols-2">
                        {[
                          [Globe, 'Open mainnet console', 'Production-grade operator entry with protected controls.'],
                          [Shield, 'Open secure donations', 'Launch live receiving surface and protected donor entry.'],
                          [Wallet, 'Open treasury board', 'View balance, runway, and approval-based disbursement.'],
                          [Radio, 'Open relay publisher', 'Push support pages into the public fallback layer.'],
                          [Users, 'Open field operations', 'Manage trusted operators and case response flows.'],
                          [Receipt, 'Open proof wall', 'Review public receipts and transparent outcome cards.'],
                        ].map(([Icon, title, copy]) => (
                          <button
                            key={title}
                            onClick={() => {
                              setMainnetGate(true);
                              setActivityFeed((prev) => [`${title} loaded.`, ...prev].slice(0, 9));
                            }}
                            className="rounded-[28px] border border-pink-100 bg-gradient-to-br from-white to-pink-50 p-5 text-left shadow-[0_15px_40px_rgba(255,120,180,0.08)]"
                          >
                            <div className="w-fit rounded-2xl bg-zinc-950 p-3 text-white">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="mt-4 text-lg font-semibold text-zinc-900">{title}</div>
                            <p className="mt-2 text-sm leading-6 text-zinc-500">{copy}</p>
                          </button>
                        ))}
                      </div>

                      <div className="rounded-[30px] border border-pink-100 bg-zinc-950 p-6 text-white">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs uppercase tracking-[0.22em] text-white/35">Gateway state</div>
                            <div className="mt-2 text-2xl font-semibold">Deployment readiness</div>
                          </div>
                          <Badge dark>{mainnetGate ? 'Ready' : 'Awaiting'}</Badge>
                        </div>
                        <div className="mt-6 space-y-5">
                          <Progress label="Console integrity" value={mainnetGate ? 98 : 82} />
                          <Progress label="Treasury health" value={93} />
                          <Progress label="Public proof availability" value={proofWall ? 95 : 61} />
                          <Progress label="Relay resilience" value={lowBandwidth ? 96 : 88} />
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-4">
                          <StatCard icon={BadgeCheck} title="Release status" value={mainnetGate ? 'Active' : 'Standby'} sub="Access" soft />
                          <StatCard icon={Building2} title="Entity" value="EU/Global" sub="Structure" soft />
                          <StatCard icon={BookOpen} title="Deck state" value={submitted ? 'Sent' : 'Review'} sub="Grant" soft />
                          <StatCard icon={Zap} title="Stress score" value="A+" sub="Performance" soft />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

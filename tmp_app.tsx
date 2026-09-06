import { useState, type FormEvent, type ReactNode } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Filter,
  Home,
  LayoutDashboard,
  ListFilter,
  LogOut,
  MapPin,
  Menu,
  MessageSquareWarning,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { Route, Switch, useLocation } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';

type Role = 'admin' | 'tenant' | 'technician';
type Urgency = 'Low' | 'Normal' | 'High' | 'Critical';
type TicketStatus = 'Pending' | 'Routed' | 'Assigned' | 'In progress' | 'Resolved';
type Ticket = {
  id: string; unit: string; building: string; type: string; detail: string;
  urgency: Urgency; technician: string; status: TicketStatus; created: string; photo?: string;
};

const initialTickets: Ticket[] = [
  { id: 'FLT-2841', unit: '4B', building: 'North Quay', type: 'Water leak', detail: 'Water collecting beneath the kitchen sink cabinet.', urgency: 'Critical', technician: 'Marcus Reed', status: 'In progress', created: 'Today, 08:42', photo: 'water' },
  { id: 'FLT-2838', unit: '12A', building: 'North Quay', type: 'Heating', detail: 'Radiator in bedroom stays cold after reset.', urgency: 'High', technician: 'Aisha Cole', status: 'Assigned', created: 'Today, 07:19' },
  { id: 'FLT-2834', unit: '8C', building: 'Harbour House', type: 'Electrical', detail: 'Hallway light flickers intermittently.', urgency: 'Normal', technician: 'Jon Bell', status: 'Routed', created: 'Yesterday, 16:05' },
  { id: 'FLT-2829', unit: '2D', building: 'Harbour House', type: 'Access', detail: 'Main entry fob does not open the east door.', urgency: 'Normal', technician: 'Marcus Reed', status: 'Resolved', created: 'Yesterday, 11:27' },
  { id: 'FLT-2824', unit: '3A', building: 'North Quay', type: 'Ventilation', detail: 'Bathroom extractor is noisy and slow.', urgency: 'Low', technician: 'Unassigned', status: 'Pending', created: 'Mon, 14:10' },
];

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Fault registry', icon: ListFilter },
  { label: 'Inspections', icon: ClipboardCheck },
  { label: 'Buildings', icon: Building2 },
];

function Badge({ children, tone = 'slate' }: { children: ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    slate: 'bg-slate-100 text-slate-600', cyan: 'bg-cyan-50 text-cyan-700', mint: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700', coral: 'bg-red-50 text-red-700', blue: 'bg-blue-50 text-blue-700',
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide ${tones[tone] || tones.slate}`}>{children}</span>;
}

function Logo({ dark = false }: { dark?: boolean }) {
  return <div className="flex items-center gap-2.5">
    <div className="brand-mark flex h-9 w-9 items-center justify-center rounded-xl text-white"><Building2 size={18} strokeWidth={2.4} /></div>
    <div><div className={`font-display text-[15px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#18436e]'}`}>Civic<span className="text-[#17b8c4]">Trace</span></div><div className={`text-[9px] font-bold uppercase tracking-[.18em] ${dark ? 'text-slate-400' : 'text-slate-400'}`}>Property operations</div></div>
  </div>;
}

function StatusBadge({ status }: { status: TicketStatus }) {
  const tone = status === 'Resolved' ? 'mint' : status === 'In progress' ? 'amber' : status === 'Assigned' ? 'blue' : status === 'Routed' ? 'cyan' : 'slate';
  return <Badge tone={tone}><span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${status === 'Resolved' ? 'bg-emerald-500' : status === 'In progress' ? 'bg-amber-500' : status === 'Assigned' ? 'bg-blue-500' : status === 'Routed' ? 'bg-cyan-500' : 'bg-slate-400'}`} />{status}</Badge>;
}

function UrgencyBadge({ urgency }: { urgency: Urgency }) {
  return <Badge tone={urgency === 'Critical' || urgency === 'High' ? 'coral' : urgency === 'Normal' ? 'amber' : 'slate'}>{urgency === 'Critical' && <AlertTriangle size={12} className="mr-1" />}{urgency}</Badge>;
}

function Entry({ onEnter }: { onEnter: (role: Role) => void }) {
  const [email, setEmail] = useState('alex@northquay.co');
  const [buildingId, setBuildingId] = useState('NQ-004');
  const [password, setPassword] = useState('civictrace');
  return <div className="soft-grid min-h-[100dvh] bg-[#f2f5f9] p-4 sm:p-8">
    <div className="mx-auto flex min-h-[calc(100dvh-2rem)] max-w-6xl items-center overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(24,67,110,.12)]">
      <div className="hidden min-h-[680px] w-[44%] flex-col justify-between bg-[#18436e] p-10 text-white lg:flex">
        <Logo dark />
        <div>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17c3b2]/15 text-[#75f2e0]"><ShieldCheck size={27} /></div>
          <h1 className="font-display max-w-sm text-4xl font-semibold leading-[1.08] tracking-[-.04em]">Every fault has a clearer next step.</h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/70">A calm command center for the people who live in, look after, and repair the places we call home.</p>
          <div className="mt-10 space-y-4 text-sm text-blue-100/80">
            {['One visible record from report to resolution', 'Diagnostic routing that gets the right person moving', 'A reliable history for every unit and building'].map((t) => <div className="flex items-center gap-3" key={t}><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#17c3b2] text-[#18436e]"><Check size={13} strokeWidth={3} /></span>{t}</div>)}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-blue-100/50"><span>North Quay estate network</span><span>v2.4.0</span></div>
      </div>
      <div className="w-full p-6 sm:p-12 lg:w-[56%] lg:p-16">
        <div className="lg:hidden"><Logo /></div>
        <div className="mt-10 lg:mt-0"><Badge tone="cyan"><Sparkles size={12} className="mr-1.5" />Demo workspace</Badge><h2 className="font-display mt-5 text-3xl font-bold tracking-[-.04em] text-[#18436e]">Welcome back.</h2><p className="mt-2 text-sm text-slate-500">Sign in to your operations workspace or preview a role below.</p></div>
        <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); onEnter('admin'); }}>
          <label className="block text-xs font-bold text-slate-600">Work email<input data-testid="input-email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" /></label>
          <label className="block text-xs font-bold text-slate-600">Building or tenant ID<input data-testid="input-building-id" value={buildingId} onChange={(e) => setBuildingId(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" /></label>
          <label className="block text-xs font-bold text-slate-600">Password<input data-testid="input-password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" /></label>
          <button data-testid="button-sign-in" className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#18436e] py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition hover:bg-[#123552]">Enter workspace <ArrowRight size={16} /></button>
        </form>
        <div className="my-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400"><span className="h-px flex-1 bg-slate-200" />Or preview a role<span className="h-px flex-1 bg-slate-200" /></div>
        <div className="grid gap-2 sm:grid-cols-3">
          {([['tenant', 'Tenant', Home], ['admin', 'Admin', LayoutDashboard], ['technician', 'Technician', Wrench] ] as const).map(([key, label, Icon]) => <button data-testid={`button-preview-${key}`} onClick={() => onEnter(key)} key={key} className="group rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"><Icon size={17} className="text-[#17aebe]" /><div className="mt-2 text-xs font-bold text-slate-700">{label}</div><div className="mt-0.5 text-[10px] text-slate-400">View demo</div></button>)}
        </div>
        <p className="mt-8 text-center text-[11px] leading-5 text-slate-400">Demo mode uses local sample data. No account or network connection required.</p>
      </div>
    </div>
  </div>;
}

function DemoTopbar({ role, onChange }: { role: Role; onChange: (role: Role) => void }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d9e5ed] bg-white px-4 py-2.5 sm:px-8">
    <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500"><span className="h-2 w-2 rounded-full bg-[#17c3b2]" /><span className="font-bold text-[#18436e]">Demo workspace</span><span className="hidden text-slate-300 sm:inline">/</span><span className="hidden sm:inline">Preview the registry from any role</span></div>
    <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1" aria-label="Role preview switcher">
      {([['tenant', 'View as Tenant'], ['admin', 'View as Maintenance Admin'], ['technician', 'View as Technician']] as const).map(([key, label]) => <button key={key} data-testid={`button-top-role-${key}`} onClick={() => onChange(key)} className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition sm:px-3 ${role === key ? 'bg-[#18436e] text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-[#18436e]'}`}>{label}</button>)}
    </div>
  </div>;
}

function Shell({ role, setRole, onSignOut, children }: { role: Role; setRole: (role: Role) => void; onSignOut: () => void; children: ReactNode }) {
  const [mobileNav, setMobileNav] = useState(false);
  const roleName = role === 'admin' ? 'Maintenance Admin' : role === 'tenant' ? 'Tenant' : 'Field Technician';
  return <div className="app-shell flex">
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col bg-[#18436e] p-5 text-white transition-transform lg:relative lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
      <Logo dark />
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-3"><div className="text-[10px] font-bold uppercase tracking-[.17em] text-blue-200/60">Workspace</div><div className="mt-2 flex items-center justify-between text-sm font-semibold">North Quay Estate <ChevronDown size={15} className="text-blue-200/60" /></div><div className="mt-1 text-[11px] text-blue-200/60">24 buildings · 418 units</div></div>
      <nav className="mt-8 space-y-1">{navItems.map(({ label, icon: Icon }, i) => <button data-testid={`nav-${label.toLowerCase().replace(' ', '-')}`} key={label} onClick={() => setMobileNav(false)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${i === 0 ? 'bg-white/10 text-white' : 'text-blue-100/60 hover:bg-white/5 hover:text-white'}`}><Icon size={17} />{label}{label === 'Fault registry' && <span className="ml-auto rounded-full bg-[#17c3b2] px-2 py-0.5 text-[10px] font-bold text-[#18436e]">12</span>}</button>)}</nav>
      <div className="mt-auto rounded-2xl bg-[#123859] p-4"><div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17c3b2]/20 text-[#67e7dc]"><Activity size={16} /></div><div className="mt-3 text-xs font-bold">System health</div><div className="mt-1 flex items-center gap-2 text-[11px] text-blue-100/60"><span className="h-1.5 w-1.5 rounded-full bg-[#58dfaa]" />All systems operational</div></div>
      <button data-testid="button-sign-out-sidebar" onClick={onSignOut} className="mt-4 flex items-center gap-3 px-3 py-2 text-xs font-semibold text-blue-100/60 hover:text-white"><LogOut size={15} />Exit demo</button>
    </aside>
    {mobileNav && <button aria-label="Close navigation" data-testid="button-close-mobile-nav" onClick={() => setMobileNav(false)} className="fixed inset-0 z-20 bg-[#123859]/30 lg:hidden" />}
    <main className="min-w-0 flex-1">
      <DemoTopbar role={role} onChange={setRole} />
      <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-[#f2f5f9]/90 px-4 backdrop-blur-md sm:px-8">
        <button data-testid="button-open-mobile-nav" onClick={() => setMobileNav(true)} className="rounded-lg p-2 text-slate-500 lg:hidden"><Menu size={20} /></button>
        <div className="hidden text-xs text-slate-400 sm:block">Monday, 24 June 2024 <span className="mx-2">/</span> <span className="font-semibold text-slate-600">{roleName} view</span></div>
        <div className="ml-auto flex items-center gap-3"><button data-testid="button-notifications" className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm hover:text-[#18436e]"><Bell size={17} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#f27b6b]" /></button><div className="flex items-center gap-2.5 border-l border-slate-200 pl-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d5f4f1] text-xs font-bold text-[#168696]">AM</div><div className="hidden sm:block"><div data-testid="text-user-name" className="text-xs font-bold text-slate-700">Alex Morgan</div><div className="text-[10px] text-slate-400">{roleName}</div></div></div></div>
      </header>
      <div className="mx-auto max-w-[1440px] p-4 sm:p-8">{children}</div>
    </main>
  </div>;
}

function RoleSwitcher({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  return <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"><span className="hidden px-2 text-[10px] font-bold uppercase tracking-[.13em] text-slate-400 md:inline">Preview as</span>{([['admin', 'Admin'], ['tenant', 'Tenant'], ['technician', 'Tech']] as const).map(([key, label]) => <button data-testid={`button-role-${key}`} onClick={() => onChange(key)} key={key} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${role === key ? 'bg-[#18436e] text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>{label}</button>)}</div>;
}

function Metric({ label, value, note, icon: Icon, tone, trend }: { label: string; value: string; note: string; icon: typeof Activity; tone: string; trend?: string }) {
  return <div className="metric-card glass-card rounded-2xl p-5"><div className="flex items-start justify-between"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon size={19} /></div>{trend && <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">{trend}</span>}</div><div data-testid={`metric-${label.toLowerCase().replaceAll(' ', '-')}`} className="mt-5 font-display text-3xl font-bold tracking-[-.04em] text-[#18436e]">{value}</div><div className="mt-1 text-xs font-semibold text-slate-500">{label}</div><div className="mt-3 text-[11px] text-slate-400">{note}</div></div>;
}

function AdminDashboard({ tickets, setTickets, setRole }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void; setRole: (r: Role) => void }) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const visible = tickets.filter((t) => (filter === 'All' || t.status === filter) && `${t.id} ${t.unit} ${t.type}`.toLowerCase().includes(query.toLowerCase()));
  const resolve = (id: string) => { setTickets(tickets.map((t) => t.id === id ? { ...t, status: 'Resolved' } : t)); setToast(`${id} marked resolved`); setTimeout(() => setToast(''), 2200); };
  const reroute = (id: string) => { setTickets(tickets.map((t) => t.id === id ? { ...t, technician: t.technician === 'Marcus Reed' ? 'Aisha Cole' : 'Marcus Reed', status: 'Routed' } : t)); setToast(`${id} re-routed to the next available technician`); setTimeout(() => setToast(''), 2200); };
  const escalate = (id: string) => { setTickets(tickets.map((t) => t.id === id ? { ...t, urgency: t.urgency === 'Critical' ? 'High' : 'Critical' } : t)); setToast(`${id} escalation flag updated`); setTimeout(() => setToast(''), 2200); };
  return <div className="space-y-7">
    {toast && <div data-testid="status-toast" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={16} className="text-[#63e4d7]" />{toast}</div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div className="fade-up"><div className="flex items-center gap-2 text-xs font-semibold text-[#1599ab]"><span className="h-2 w-2 rounded-full bg-[#17c3b2]" />Live operations overview</div><h1 className="font-display mt-2 text-3xl font-bold tracking-[-.045em] text-[#18436e] sm:text-4xl">Good morning, Alex.</h1><p className="mt-2 text-sm text-slate-500">Here is what needs attention across North Quay today.</p></div><RoleSwitcher role="admin" onChange={setRole} /></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Total logged faults" value="128" note="Across 24 buildings" icon={MessageSquareWarning} tone="bg-blue-50 text-[#1b6ba6]" trend="+8.4%" /><Metric label="Active inspections" value="24" note="7 due before 14:00" icon={ClipboardCheck} tone="bg-cyan-50 text-[#079eae]" /><Metric label="Avg. resolution time" value="18.6h" note="Down from 22.1h last month" icon={Clock3} tone="bg-amber-50 text-amber-600" trend="-16%" /><Metric label="High urgency alerts" value={String(tickets.filter(t => t.urgency === 'High' || t.urgency === 'Critical').length)} note="2 need an owner now" icon={AlertTriangle} tone="bg-red-50 text-[#ed6b5b]" /></div>
    <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
      <section className="glass-card overflow-hidden rounded-2xl"><div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Routing ledger</h2><p className="mt-1 text-xs text-slate-400">The live queue of reported faults and ownership.</p></div><button data-testid="button-route-fault" onClick={() => setToast('Routing board opened')} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-cyan-300 hover:text-[#148fa0]"><Filter size={14} /> Routing board</button></div>
        <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 p-3 sm:flex-row"><div className="relative flex-1"><Search size={14} className="absolute left-3 top-2.5 text-slate-400" /><input data-testid="input-ledger-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ticket, unit, fault..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-cyan-400" /></div><select data-testid="select-ledger-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none"><option>All</option><option>Pending</option><option>Routed</option><option>Assigned</option><option>In progress</option><option>Resolved</option></select></div>
        <div className="scrollbar-thin overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="border-b border-slate-100 text-[10px] uppercase tracking-[.12em] text-slate-400"><tr><th className="px-5 py-3 font-bold">Fault</th><th className="px-3 py-3 font-bold">Location</th><th className="px-3 py-3 font-bold">Priority</th><th className="px-3 py-3 font-bold">Owner</th><th className="px-3 py-3 font-bold">Status</th><th className="px-5 py-3 text-right font-bold">Actions</th></tr></thead><tbody>{visible.map((t) => <tr data-testid={`row-ticket-${t.id}`} key={t.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"><td className="px-5 py-4"><div className="flex items-center gap-2.5"><div className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>{t.type === 'Water leak' ? <Zap size={15} /> : <Wrench size={15} />}</div><div><div className="text-xs font-bold text-slate-700">{t.type}</div><div className="mt-0.5 font-mono text-[10px] text-slate-400">{t.id}</div></div></div></td><td className="px-3 py-4"><div className="text-xs font-semibold text-slate-600">Unit {t.unit}</div><div className="text-[10px] text-slate-400">{t.building}</div></td><td className="px-3 py-4"><UrgencyBadge urgency={t.urgency} /></td><td className="px-3 py-4"><div className="flex items-center gap-2 text-xs font-semibold text-slate-600"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4edf5] text-[9px] font-bold text-[#40708e]">{t.technician === 'Unassigned' ? '?' : t.technician.split(' ').map(n => n[0]).join('')}</span>{t.technician}</div></td><td className="px-3 py-4"><StatusBadge status={t.status} /></td><td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-1.5"><button data-testid={`button-reroute-${t.id}`} onClick={() => reroute(t.id)} title="Re-route ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]"><RouteIcon /></button><button data-testid={`button-escalate-${t.id}`} onClick={() => escalate(t.id)} title="Escalate ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-red-200 hover:text-red-600"><AlertTriangle size={13} /></button>{t.status !== 'Resolved' && <button data-testid={`button-close-ticket-${t.id}`} onClick={() => resolve(t.id)} title="Close ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-emerald-200 hover:text-emerald-600"><Check size={14} /></button>}</div></td></tr>)}</tbody></table>{visible.length === 0 && <div className="p-10 text-center text-sm text-slate-400">No faults match this view.</div>}</div>
      </section>
      <div className="space-y-5"><section className="glass-card rounded-2xl p-5"><div className="flex items-start justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Fault mix</h2><p className="mt-1 text-xs text-slate-400">Logged this month</p></div><button data-testid="button-fault-mix-filter" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><MoreHorizontal size={17} /></button></div><div className="mt-6 flex items-end justify-between gap-3"><div className="flex h-36 items-end gap-3">{[['Water', 88, 'bg-[#18436e]'], ['Heat', 64, 'bg-[#17b8c4]'], ['Elec', 52, 'bg-[#73d5c1]'], ['Access', 35, 'bg-[#f4b65d]'], ['Other', 24, 'bg-[#cbd8e4]']].map(([name, height, color]) => <div className="flex flex-1 flex-col items-center gap-2" key={String(name)}><div className="bar w-full rounded-t-md" style={{ height: `${Number(height) * 1.35}px`, backgroundColor: String(color).replace('bg-[', '').replace(']', '') }} /><span className="text-[10px] font-semibold text-slate-400">{name}</span></div>)}</div></div></section>
        <section className="glass-card rounded-2xl p-5"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Recent activity</h2><p className="mt-1 text-xs text-slate-400">Across your workspace</p></div><button data-testid="button-view-activity" onClick={() => setToast('Showing all activity')} className="text-[11px] font-bold text-[#1599ab]">View all</button></div><div className="mt-4 space-y-4">{[['New fault logged', 'Unit 8C · flickering hallway light', '8m ago', 'bg-cyan-50 text-cyan-600'], ['Inspection completed', 'Block B · quarterly safety check', '42m ago', 'bg-emerald-50 text-emerald-600'], ['Job assigned', 'FLT-2838 routed to Aisha Cole', '1h ago', 'bg-amber-50 text-amber-600']].map(([title, text, time, color], i) => <div className="flex gap-3" key={title}><div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${color}`}>{i === 0 ? <MessageSquareWarning size={14} /> : i === 1 ? <ClipboardCheck size={14} /> : <RouteIcon />}</div><div className="min-w-0"><div className="text-xs font-bold text-slate-700">{title}</div><div className="mt-0.5 truncate text-[11px] text-slate-400">{text}</div></div><div className="ml-auto whitespace-nowrap text-[10px] text-slate-400">{time}</div></div>)}</div></section></div>
    </div>
  </div>;
}

function RouteIcon() { return <ArrowRight size={14} />; }

function TenantDashboard({ tickets, setTickets, setRole }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void; setRole: (r: Role) => void }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [category, setCategory] = useState('Plumbing');
  const [urgency, setUrgency] = useState<Urgency>('Normal');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(false);
  const mine = tickets.slice(0, 3);
  const tenantSteps: Array<{ num: string; title: string; text: string; Icon: typeof MessageSquareWarning }> = [
    { num: '01', title: 'Tell us what is wrong', text: 'A few useful details help us route your report.', Icon: MessageSquareWarning },
    { num: '02', title: 'We find the right owner', text: 'The building team assigns a technician and time.', Icon: Users },
    { num: '03', title: 'You see the progress', text: 'Follow each update until the job is complete.', Icon: CheckCircle2 },
  ];
  const submit = (e: FormEvent) => { e.preventDefault(); const id = `FLT-${2850 + tickets.length}`; setTickets([{ id, unit: '4B', building: 'North Quay', type: category, detail: description || 'New issue reported by tenant.', urgency, technician: 'Unassigned', status: 'Pending', created: 'Just now', photo: photo ? 'new' : undefined }, ...tickets]); setOpen(false); setSent(true); setDescription(''); setPhoto(false); setTimeout(() => setSent(false), 3200); };
  return <div className="space-y-7">
    {sent && <div data-testid="status-submission-success" className="fixed bottom-6 right-6 z-40 flex max-w-[calc(100vw-3rem)] items-start gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-xl"><div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Check size={15} /></div><div><div className="text-sm font-bold text-slate-700">Report received</div><div className="text-xs text-slate-400">Your building team has been notified.</div></div></div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><Badge tone="cyan"><Home size={12} className="mr-1.5" />Resident portal</Badge><h1 className="font-display mt-3 text-3xl font-bold tracking-[-.045em] text-[#18436e]">Hello, Jamie.</h1><p className="mt-2 text-sm text-slate-500">Keep your home moving. We will keep you posted on every next step.</p></div><RoleSwitcher role="tenant" onChange={setRole} /></div>
    <section className="relative overflow-hidden rounded-2xl bg-[#18436e] p-6 text-white shadow-lg shadow-blue-900/10 sm:p-8"><div className="relative z-[1] max-w-xl"><div className="flex items-center gap-2 text-xs font-bold text-[#6ce7dc]"><MessageSquareWarning size={15} />Something need attention?</div><h2 className="font-display mt-3 text-2xl font-bold tracking-[-.03em]">Report a fault in your home</h2><p className="mt-2 max-w-md text-sm leading-6 text-blue-100/70">Add the detail our maintenance team needs to diagnose it faster.</p><button data-testid="button-open-fault-report" onClick={() => setOpen(true)} className="mt-6 flex items-center gap-2 rounded-xl bg-[#17c3b2] px-4 py-3 text-xs font-bold text-[#123859] transition hover:bg-[#62e4d6]"><Plus size={16} /> Report a fault <ArrowRight size={14} /></button></div><div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[28px] border-white/5" /><div className="absolute right-16 bottom-[-65px] h-48 w-48 rounded-full border-[22px] border-[#17c3b2]/15" /></section>
    <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]"><section className="glass-card rounded-2xl p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Your submitted reports</h2><p className="mt-1 text-xs text-slate-400">Unit 4B · North Quay, Block A</p></div><button data-testid="button-view-all-reports" className="text-[11px] font-bold text-[#1599ab]">View all</button></div><div className="mt-5 space-y-3">{mine.map((t, i) => <div data-testid={`card-tenant-ticket-${t.id}`} key={t.id} className="rounded-xl border border-slate-100 bg-white p-4 transition hover:border-cyan-200"><div className="flex items-start justify-between gap-3"><div className="flex gap-3"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${t.urgency === 'Critical' ? 'bg-red-50 text-red-500' : 'bg-cyan-50 text-cyan-600'}`}>{t.type === 'Water leak' ? <Zap size={17} /> : <Wrench size={17} />}</div><div><div className="text-sm font-bold text-slate-700">{t.type}</div><div className="mt-1 font-mono text-[10px] text-slate-400">{t.id} · {t.created}</div></div></div><StatusBadge status={t.status} /></div><p className="mt-3 text-xs leading-5 text-slate-500">{t.detail}</p>{t.photo && <div className="mt-3 flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-slate-200 to-slate-100 text-slate-400"><Camera size={15} /></div><span className="text-[10px] font-semibold text-slate-400">Photo evidence attached</span></div>}<div className="mt-4 flex items-center gap-0">{['Reported', 'Assigned', 'In progress', 'Resolved'].map((step, index) => <div className="flex flex-1 items-center" key={step}><div className={`h-2 w-2 rounded-full ${['New', 'Assigned', 'In progress', 'Resolved'].indexOf(t.status) >= index ? 'bg-[#17b8c4]' : 'bg-slate-200'}`} />{index < 3 && <div className={`h-0.5 flex-1 ${['New', 'Assigned', 'In progress', 'Resolved'].indexOf(t.status) > index ? 'bg-[#17b8c4]' : 'bg-slate-200'}`} />}</div>)}</div><div className="mt-1 flex justify-between text-[9px] font-semibold text-slate-400"><span>Reported</span><span>Assigned</span><span>Progress</span><span>Resolved</span></div></div>)}</div></section><section className="glass-card rounded-2xl p-5 sm:p-6"><h2 className="font-display text-base font-bold text-[#18436e]">How it works</h2><p className="mt-1 text-xs text-slate-400">A clear record from first report to final fix.</p><div className="mt-6 space-y-5">{tenantSteps.map(({ num, title, text, Icon }) => <div className="flex gap-3" key={num}><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e4f7f6] text-[10px] font-bold text-[#1599ab]">{num}</div><div><div className="flex items-center gap-2 text-sm font-bold text-slate-700"><Icon size={15} className="text-[#17b8c4]" />{title}</div><p className="mt-1 text-xs leading-5 text-slate-400">{text}</p></div></div>)}</div></section></div>
    {open && <FaultModal category={category} setCategory={setCategory} urgency={urgency} setUrgency={setUrgency} description={description} setDescription={setDescription} photo={photo} setPhoto={setPhoto} onClose={() => setOpen(false)} onSubmit={submit} />}
  </div>;
}

function FaultModal({ category, setCategory, urgency, setUrgency, description, setDescription, photo, setPhoto, onClose, onSubmit }: { category: string; setCategory: (s: string) => void; urgency: Urgency; setUrgency: (u: Urgency) => void; description: string; setDescription: (s: string) => void; photo: boolean; setPhoto: (b: boolean) => void; onClose: () => void; onSubmit: (e: FormEvent) => void }) {
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#123859]/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="w-full max-w-lg rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"><div className="flex items-start justify-between"><div><div className="flex items-center gap-2 text-xs font-bold text-[#1599ab]"><MessageSquareWarning size={15} /> New fault report</div><h2 className="font-display mt-2 text-xl font-bold text-[#18436e]">What needs attention?</h2></div><button data-testid="button-close-fault-modal" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div><form className="mt-6 space-y-4" onSubmit={onSubmit}><label className="block text-xs font-bold text-slate-600">Fault category<select data-testid="select-fault-category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400"><option>Structural</option><option>Electrical</option><option>Plumbing</option></select></label><label className="block text-xs font-bold text-slate-600">Describe the issue<textarea data-testid="textarea-fault-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Where is it, when did it start, and what have you tried?" className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-cyan-400" /></label><div><div className="text-xs font-bold text-slate-600">How urgent is it?</div><div className="mt-2 grid grid-cols-4 gap-2">{(['Low', 'Normal', 'High', 'Critical'] as Urgency[]).map((u) => <button type="button" data-testid={`button-urgency-${u.toLowerCase()}`} onClick={() => setUrgency(u)} key={u} className={`rounded-lg border py-2 text-[11px] font-bold transition ${urgency === u ? 'border-[#17b8c4] bg-cyan-50 text-[#128c9b]' : 'border-slate-200 text-slate-500 hover:border-cyan-200'}`}>{u}</button>)}</div></div><button type="button" data-testid="button-add-photo" onClick={() => setPhoto(!photo)} className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-3 text-xs font-bold ${photo ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]'}`}><Camera size={15} />{photo ? 'Photo attached · kitchen-sink.jpg' : 'Add photo evidence'}</button><div className="flex gap-2 pt-2"><button type="button" data-testid="button-cancel-fault" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-600">Cancel</button><button data-testid="button-submit-fault" className="flex-1 rounded-xl bg-[#18436e] py-3 text-xs font-bold text-white shadow-md shadow-blue-900/10 hover:bg-[#123859]">Submit report</button></div></form></div></div>;
}

function TechnicianDashboard({ tickets, setTickets, setRole }: { tickets: Ticket[]; setTickets: (t: Ticket[]) => void; setRole: (r: Role) => void }) {
  const [selected, setSelected] = useState<Ticket | null>(null);
  const [resolved, setResolved] = useState('');
  const assigned = tickets.filter((t) => t.technician === 'Marcus Reed' || t.status === 'Assigned' || t.status === 'In progress');
  const complete = () => { if (!selected) return; setTickets(tickets.map(t => t.id === selected.id ? { ...t, status: 'Resolved' } : t)); setResolved(selected.id); setSelected(null); setTimeout(() => setResolved(''), 2600); };
  return <div className="space-y-7">
    {resolved && <div data-testid="status-resolution-success" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={16} className="text-[#63e4d7]" />{resolved} is now resolved</div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><Badge tone="blue"><Wrench size={12} className="mr-1.5" />Field operations</Badge><h1 className="font-display mt-3 text-3xl font-bold tracking-[-.045em] text-[#18436e]">Your work queue.</h1><p className="mt-2 text-sm text-slate-500">Tuesday route · 3 jobs need your attention.</p></div><RoleSwitcher role="technician" onChange={setRole} /></div>
    <div className="grid gap-4 sm:grid-cols-3"><Metric label="Assigned today" value="6" note="2 high priority" icon={ClipboardCheck} tone="bg-blue-50 text-[#1b6ba6]" /><Metric label="In progress" value="2" note="Next due in 48 min" icon={Clock3} tone="bg-amber-50 text-amber-600" /><Metric label="Resolved this week" value="19" note="Great pace, Marcus" icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600" trend="+12%" /></div>
    <section className="glass-card rounded-2xl p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Assigned jobs</h2><p className="mt-1 text-xs text-slate-400">Prioritized by urgency and arrival window.</p></div><button data-testid="button-filter-jobs" className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"><SlidersIcon /> Filter</button></div><div className="mt-5 grid gap-3 lg:grid-cols-2">{assigned.slice(0, 4).map((t, index) => <div data-testid={`card-job-${t.id}`} key={t.id} className="rounded-xl border border-slate-100 bg-white p-4 transition hover:border-cyan-200 hover:shadow-sm"><div className="flex items-start justify-between"><div className="flex gap-3"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${t.urgency === 'Critical' ? 'bg-red-50 text-red-500' : 'bg-[#e8f5f7] text-[#1599ab]'}`}>{t.urgency === 'Critical' ? <Zap size={18} /> : <Wrench size={18} />}</div><div><div className="flex items-center gap-2 text-sm font-bold text-slate-700">{t.type}<UrgencyBadge urgency={t.urgency} /></div><div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={12} />Unit {t.unit} · {t.building}</div></div></div><button data-testid={`button-job-menu-${t.id}`} className="rounded p-1 text-slate-400"><MoreHorizontal size={17} /></button></div><p className="mt-4 text-xs leading-5 text-slate-500">{t.detail}</p><div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3"><div className="flex items-center gap-2 text-[11px] text-slate-400"><Clock3 size={13} />{index === 0 ? 'Due by 10:30' : index === 1 ? 'Due by 12:00' : 'Today'}{t.photo && <><span className="mx-1 text-slate-300">·</span><Camera size={13} /> Evidence</>}</div>{t.status === 'Resolved' ? <StatusBadge status="Resolved" /> : <button data-testid={`button-open-job-${t.id}`} onClick={() => setSelected(t)} className="flex items-center gap-1.5 rounded-lg bg-[#18436e] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#123859]">Open job <ArrowRight size={13} /></button>}</div></div>)}</div></section>
    {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#123859]/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"><div className="flex items-start justify-between"><div><Badge tone="coral">{selected.urgency} priority</Badge><h2 className="font-display mt-3 text-xl font-bold text-[#18436e]">{selected.type} · Unit {selected.unit}</h2><div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={13} />{selected.building}</div></div><button data-testid="button-close-job-modal" onClick={() => setSelected(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div><div className="mt-5 rounded-xl bg-slate-50 p-4"><div className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">Reported fault</div><p className="mt-2 text-sm leading-6 text-slate-600">{selected.detail}</p></div><div className="mt-4 flex items-center gap-3 text-xs text-slate-500"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600"><Camera size={16} /></div><div><div className="font-bold text-slate-700">{selected.photo ? 'Photo evidence available' : 'No photo evidence'}</div><div className="text-[11px] text-slate-400">Review before arrival if needed</div></div></div><div className="mt-6 flex gap-2"><button data-testid="button-close-job" onClick={() => setSelected(null)} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-600">Keep open</button><button data-testid="button-mark-resolved" onClick={complete} className="flex-1 rounded-xl bg-[#17a987] py-3 text-xs font-bold text-white hover:bg-[#128c73]">Mark resolved <Check size={14} className="ml-1 inline" /></button></div></div></div>}
  </div>;
}

function Dashboard({ role, setRole, tickets, setTickets, onSignOut }: { role: Role; setRole: (r: Role) => void; tickets: Ticket[]; setTickets: (t: Ticket[]) => void; onSignOut: () => void }) {
  return <Shell role={role} setRole={setRole} onSignOut={onSignOut}>{role === 'admin' ? <AdminDashboard tickets={tickets} setTickets={setTickets} setRole={setRole} /> : role === 'tenant' ? <TenantDashboard tickets={tickets} setTickets={setTickets} setRole={setRole} /> : <TechnicianDashboard tickets={tickets} setTickets={setTickets} setRole={setRole} />}</Shell>;
}

function Router() {
  const [role, setRole] = useState<Role>('admin');
  const [entered, setEntered] = useState(true);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  return <Switch><Route path="/">{entered ? <Dashboard role={role} setRole={setRole} tickets={tickets} setTickets={setTickets} onSignOut={() => setEntered(false)} /> : <Entry onEnter={(r) => { setRole(r); setEntered(true); }} />}</Route><Route component={NotFound} /></Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

const queryClient = new QueryClient();
function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><RoutedErrorBoundary><Router /></RoutedErrorBoundary><Toaster /></TooltipProvider></QueryClientProvider>;
}

function SlidersIcon() { return <Settings2 size={14} />; }

export default App;
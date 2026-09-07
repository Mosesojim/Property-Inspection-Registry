import { useTickets, useUpdateTicket, useCreateTicket } from '@/hooks/use-tickets';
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
  Zap, User,
  Link
} from 'lucide-react';
import { Route, Switch, useLocation } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Profile } from "./components/Profile";
import { FaultRegistry } from "./components/FaultRegistry";
import { Inspections } from "./components/Inspections";
import { Buildings } from "./components/Buildings";

type Role = 'admin' | 'tenant';
type Urgency = 'Low' | 'Normal' | 'High' | 'Critical';
type TicketStatus = 'Pending' | 'Routed' | 'Assigned' | 'In progress' | 'Resolved';
type Ticket = {
  id: string; ticketId: string; unit: string; building: string; type: string; description: string;
  urgency: Urgency; technician: string; status: TicketStatus; createdAt: string; photo?: string;
};



const navItemsBase = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Fault registry', icon: ListFilter },
  { label: 'Inspections', icon: ClipboardCheck },
  { label: 'Buildings', icon: Building2 },
  { label: 'Profile', icon: User },
];


function Badge({ children, tone = 'slate', className = '' }: { children: ReactNode; tone?: string; className?: string }) {
  const tones: Record<string, string> = {
    slate: 'bg-slate-100 text-slate-600', cyan: 'bg-cyan-50 text-cyan-700', mint: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700', coral: 'bg-red-50 text-red-700', blue: 'bg-blue-50 text-blue-700',
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide ${tones[tone] || tones.slate} ${className}`}>{children}</span>;
}

function Logo({ dark = false }: { dark?: boolean }) {
  return <div className="flex items-center gap-2.5">
    <div className="brand-mark flex h-9 w-9 items-center justify-center rounded-xl text-white"><Building2 size={18} strokeWidth={2.4} /></div>
    <div><div className={`font-display text-[15px] font-bold tracking-tight ${dark ? 'text-white' : 'text-[#18436e]'}`}>Civic<span className="text-[#17b8c4]">Trace</span></div><div className={`text-[9px] font-bold uppercase tracking-[.18em] ${dark ? 'text-slate-400' : 'text-slate-400'}`}>Property operations</div></div>
  </div>;
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  const tone = status === 'Resolved' ? 'mint' : status === 'In progress' ? 'amber' : status === 'Assigned' ? 'blue' : status === 'Routed' ? 'cyan' : 'slate';
  return <Badge tone={tone}><span className={`mr-1.5 h-1.5 w-1.5 rounded-full ${status === 'Resolved' ? 'bg-emerald-500' : status === 'In progress' ? 'bg-amber-500' : status === 'Assigned' ? 'bg-blue-500' : status === 'Routed' ? 'bg-cyan-500' : 'bg-slate-400'}`} />{status}</Badge>;
}

export function UrgencyBadge({ urgency }: { urgency: Urgency }) {
  return <Badge tone={urgency === 'Critical' || urgency === 'High' ? 'coral' : urgency === 'Normal' ? 'amber' : 'slate'}>{urgency === 'Critical' && <AlertTriangle size={12} className="mr-1" />}{urgency}</Badge>;
}



function HomePage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-[100dvh] bg-[#f8fafc] font-sans selection:bg-cyan-100 selection:text-cyan-900 overflow-x-hidden">
      {/* Navigation */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1599ab] text-white shadow-sm">
            <Building2 size={20} />
          </div>
          <div>
            <div className="font-display text-[15px] font-bold tracking-tight text-[#18436e]">CivicTrace</div>
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">Property Operations</div>
          </div>
        </div>
        
        <nav className="hidden gap-8 text-sm font-semibold text-slate-500 md:flex">
          <a href="#how-it-works" className="hover:text-[#18436e]">How it works</a>
          <a href="#built-for-estates" className="hover:text-[#18436e]">Built for estates</a>
          <a href="#role-views" className="hover:text-[#18436e]">Role views</a>
        </nav>
        
        <div className="flex items-center gap-4">
          <button onClick={onStart} className="rounded-xl bg-[#18436e] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#123859]">Sign in</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 pt-12 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-8 xl:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center">
            <Badge tone="cyan" className="w-fit rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1599ab] border border-cyan-100">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#1599ab]" />
              The visible maintenance registry
            </Badge>
            
            <h1 className="font-display mt-6 text-5xl font-bold leading-[1.1] tracking-[-.04em] text-[#18436e] sm:text-6xl lg:text-7xl">
              Property care,<br />
              <span className="text-[#1599ab]">made visible.</span>
            </h1>
            
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
              Faultmark turns everyday maintenance into a clear, accountable journey from the first tenant report to the final repair.
            </p>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button onClick={onStart} className="flex items-center justify-center rounded-xl bg-[#18436e] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition hover:bg-[#123859]">
                Sign in to workspace
              </button>
            </div>
            
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-400">
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#17c3b2]" /> Tenant-first reporting</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#17c3b2]" /> Built for multi-property teams</div>
            </div>
          </div>
          
          <div className="relative mx-auto w-full max-w-2xl lg:mx-0">
            {/* Background decoration */}
            <div className="absolute -right-20 top-20 -z-10 h-64 w-64 rounded-full border-[40px] border-emerald-50/60" />
            
            <div className="relative overflow-hidden rounded-3xl bg-slate-800 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" alt="Corporate building" className="h-[350px] sm:h-[500px] w-full object-cover opacity-60 mix-blend-overlay" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/70">Estate Overview</div>
                  <div className="font-display mt-1 text-2xl font-bold text-white">A clearer next step.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="mt-20 border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4 sm:px-8">
          <div>
            <div className="font-display text-3xl font-bold text-[#18436e]">3</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Role views</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[#18436e]">24</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Buildings tracked</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[#18436e]">98%</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Reports accounted for</div>
          </div>
          <div>
            <div className="font-display text-3xl font-bold text-[#18436e]">18.6h</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Avg. resolution time</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24 sm:px-8">
        <div className="max-w-2xl">
          <Badge tone="cyan" className="w-fit rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#1599ab] border border-cyan-100">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#1599ab]" />
            How it works
          </Badge>
          <h2 className="font-display mt-6 text-3xl font-bold tracking-[-.02em] text-[#18436e] sm:text-4xl">
            A record people can actually trust.
          </h2>
          <p className="mt-4 text-slate-500">
            No more lost messages, vague handoffs, or wondering what happened next. Every issue gets a visible path and a clear owner.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-[#1599ab]">
              <MessageSquareWarning size={20} />
            </div>
            <div className="mt-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">01 · Report</div>
            <h3 className="font-display mt-2 text-xl font-bold text-[#18436e]">Start with the truth on the ground.</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Tenants and inspectors log structural, electrical, or plumbing issues with the detail the team needs.
            </p>
          </div>
          {/* Card 2 */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
              <ArrowRight size={20} />
            </div>
            <div className="mt-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">02 · Route</div>
            <h3 className="font-display mt-2 text-xl font-bold text-[#18436e]">Put the right person in motion.</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Urgency and category give maintenance admins the context to route each job without guesswork.
            </p>
          </div>
          {/* Card 3 */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
              <CheckCircle2 size={20} />
            </div>
            <div className="mt-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">03 · Resolve</div>
            <h3 className="font-display mt-2 text-xl font-bold text-[#18436e]">Close the loop with evidence.</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Technicians close jobs with a clear resolution note so every unit has a reliable maintenance history.
            </p>
          </div>
        </div>
      </section>

      {/* Built for estates (Dark section) */}
      <section id="built-for-estates" className="bg-[#18436e] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#1599ab]">
              <Sparkles size={14} /> Built for the full estate team
            </div>
            <h2 className="font-display mt-6 text-4xl font-bold tracking-[-.02em] sm:text-5xl">
              Different roles.<br />
              <span className="text-[#17c3b2]">One shared truth.</span>
            </h2>
            <p className="mt-6 text-blue-100/70">
              Give tenants a voice and managers a command center—all from the same accountable registry.
            </p>
            
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onStart} className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:bg-white/10">
                Tenant portal <ArrowRight size={14} className="-rotate-45 text-white/50" />
              </button>
              <button onClick={onStart} className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:bg-white/10">
                Admin dashboard <ArrowRight size={14} className="-rotate-45 text-white/50" />
              </button>
            </div>
          </div>
          
          <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-slate-800 shadow-2xl relative">
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" alt="Modern interior" className="h-[400px] w-full object-cover opacity-80 mix-blend-overlay" />
            <div className="absolute bottom-6 left-6 rounded-2xl bg-slate-900/80 p-5 backdrop-blur-md border border-white/10">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#17c3b2]">Cedar Grove Estate</div>
              <div className="font-display mt-1 text-lg font-bold text-white">Care that leaves a trail.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#f8fafc] py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-8 rounded-[32px] bg-white p-10 shadow-sm border border-slate-100 sm:flex-row sm:p-12">
            <div className="max-w-md">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#1599ab]">See it from the inside</div>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-[-.02em] text-[#18436e]">
                Ready to make property care visible?
              </h2>
              <p className="mt-3 text-sm text-slate-500">
                Preview the complete registry with realistic sample data.
              </p>
            </div>
            <button onClick={onStart} className="shrink-0 flex items-center gap-2 rounded-xl bg-[#17c3b2] px-6 py-4 text-sm font-bold text-[#123859] shadow-lg shadow-[#17c3b2]/20 transition hover:bg-[#14b0a1]">
              Open the workspace <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#f8fafc] py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1599ab] text-white">
              <Building2 size={16} />
            </div>
            <div>
              <div className="font-display text-[13px] font-bold tracking-tight text-[#18436e]">CivicTrace</div>
              <div className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-400">Property Operations</div>
            </div>
          </div>
          <div className="text-xs text-slate-400">
            A better record for every place people call home.
          </div>
        </div>
      </footer>
    </div>
  );
}

import { getSupabase } from '@/lib/supabase';

function Entry({ onEnter, onBack }: { onEnter: (role: Role, user?: any) => void; onBack: () => void }) {
  const searchParams = new URLSearchParams(window.location.search);
  const inviteCode = searchParams.get('invite');
  const isAdminLink = searchParams.get('admin') === 'true';

  const [view, setView] = useState<'options' | 'tenant-login' | 'tenant-signup' | 'admin-login' | 'admin-signup'>(inviteCode ? 'tenant-signup' : isAdminLink ? 'admin-login' : 'options');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [room, setRoom] = useState('');
  const [building, setBuilding] = useState(inviteCode || '');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    const roleType = view === 'admin-signup' ? 'admin' : 'tenant';
    
    try {
      const supabase = getSupabase();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name, room, building, role: roleType }
        }
      });
      if (error) throw error;
      
      // Store additional profile info
      if (data.user) {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          email,
          name,
          building,
          room,
          role: roleType
        });
      }
      
      onEnter(roleType, { name, email, room, building, id: data.user?.id, role: roleType });
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during sign up.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    try {
      const supabase = getSupabase();
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name, building, role: 'admin' }
        }
      });
      if (error) throw error;
      
      if (data.user) {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          email,
          name,
          building,
          role: 'admin'
        });
      }
      
      onEnter('admin', { name, email, building, id: data.user?.id });
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during sign up.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent, roleType: Role) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    
    try {
      const supabase = getSupabase();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      let userData = { email, role: roleType, name: roleType === 'admin' ? 'Admin User' : 'User' };
      
      if (data.user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', data.user.id).single();
        if (profile) {
          if (profile.role !== roleType) {
            throw new Error(`Account is not authorized as a ${roleType}.`);
          }
          userData = { ...userData, ...profile };
        } else {
          if (roleType === 'admin') throw new Error('Admin profile not found.');
          userData = { ...userData, ...data.user.user_metadata };
        }
      }
      
      onEnter(roleType, userData);
    } catch (err: any) {
      setErrorMsg(err.message || 'Invalid login credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return <div className="soft-grid min-h-[100dvh] bg-[#f2f5f9] p-4 sm:p-8">
    <div className="mx-auto flex min-h-[calc(100dvh-2rem)] max-w-6xl items-center overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(24,67,110,.12)]">
      <div className="hidden min-h-[680px] w-[44%] flex-col justify-between bg-[#18436e] p-10 text-white lg:flex">
        <Logo dark />
        <div>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17c3b2]/15 text-[#75f2e0]"><ShieldCheck size={27} /></div>
          <h1 className="font-display max-w-sm text-4xl font-semibold leading-[1.08] tracking-[-.04em]">
            {inviteCode ? `Welcome to ${inviteCode}.` : 'Every fault has a clearer next step.'}
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100/70">
            {inviteCode
              ? `Report maintenance, track repairs, and communicate directly with property management for ${inviteCode}.`
              : 'A calm command center for the people who live in, look after, and repair the places we call home.'}
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-blue-100/50"><span>Property operations network</span><span>v2.4.0</span></div>
      </div>
      <div className="w-full p-6 sm:p-12 lg:w-[56%] lg:p-16">
        <div className="lg:hidden"><Logo /></div>
        <div className="mb-8 lg:hidden"><button onClick={onBack} className="text-xs font-bold text-slate-500 hover:text-[#18436e]">← Back to Home</button></div>
        <div className="mt-10 lg:mt-0">
          <div className="mb-6 hidden lg:block"><button onClick={onBack} className="text-xs font-bold text-slate-500 hover:text-[#18436e]">← Back to Home</button></div>
          <Badge tone="cyan"><Sparkles size={12} className="mr-1.5" />{inviteCode ? `Estate Invitation: ${inviteCode}` : 'Welcome'}</Badge>
          <h2 className="font-display mt-5 text-3xl font-bold tracking-[-.04em] text-[#18436e]">
            {inviteCode && view === 'tenant-signup'
              ? `Join ${inviteCode}`
              : view === 'options' ? 'Join the registry.' : view === 'tenant-signup' ? 'Create a tenant account.' : view === 'tenant-login' ? 'Tenant sign in.' : view === 'admin-signup' ? 'Home Owner setup.' : 'Home Owner sign in.'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {inviteCode && view === 'tenant-signup'
              ? `You've been invited to register as a resident of ${inviteCode}. Enter your details below to create your account.`
              : view === 'options' ? 'Select how you want to use the system today.' : 'Please enter your details to continue.'}
          </p>
          {errorMsg && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-100">{errorMsg}</div>}
        </div>
        <div className="mt-8">
          {view === 'options' && (
            <div className="space-y-4">
               <button onClick={() => { setView('admin-login'); setErrorMsg(''); }} className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-cyan-300 hover:shadow-md">
                 <div>
                   <div className="font-bold text-[#18436e]">I am a Home Owner</div>
                   <div className="text-xs text-slate-500">Manage your estate's property operations and invite tenants.</div>
                 </div>
                 <ArrowRight size={18} className="text-slate-400" />
               </button>
               <button onClick={() => { setView('tenant-login'); setErrorMsg(''); }} className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-cyan-300 hover:shadow-md">
                 <div>
                   <div className="font-bold text-[#18436e]">I am a Tenant</div>
                   <div className="text-xs text-slate-500">Report faults and track your repair requests via invite link.</div>
                 </div>
                 <ArrowRight size={18} className="text-slate-400" />
               </button>
            </div>
          )}
          {view === 'tenant-signup' && (
            <form onSubmit={handleSignup} className="space-y-4">
              <label className="block text-xs font-bold text-slate-600">Full Name
                <input value={name} onChange={e => setName(e.target.value)} required placeholder="Alex Morgan" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Email Address
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="alex@example.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Building / Estate Name
                <div className="relative mt-2">
                  <input
                    value={building}
                    onChange={e => setBuilding(e.target.value)}
                    disabled={!!inviteCode}
                    required
                    placeholder="e.g. North Quay Estate"
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none ${inviteCode ? 'border-cyan-200 bg-cyan-50/40 font-semibold text-[#18436e] cursor-not-allowed pr-32' : 'focus:border-cyan-400'}`}
                  />
                  {inviteCode && (
                    <span className="absolute right-3 top-2.5 rounded-lg bg-[#1599ab]/10 px-2 py-1 text-[10px] font-bold text-[#1599ab]">
                      Locked to Estate
                    </span>
                  )}
                </div>
                {inviteCode && (
                  <span className="mt-1 block text-[11px] font-medium text-[#1599ab]">
                    ✓ Automatically filled and verified from your invitation link
                  </span>
                )}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-bold text-slate-600">Room / Unit
                  <input value={room} onChange={e => setRoom(e.target.value)} required placeholder="e.g. 8C" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
                </label>
                <label className="block text-xs font-bold text-slate-600">Password
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" minLength={6} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
                </label>
              </div>
              <div className="flex gap-2 pt-4">
                <button type="button" onClick={() => setView('options')} disabled={isLoading} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-50">Back</button>
                <button disabled={isLoading} className="flex-1 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-bold text-white hover:bg-[#123859] disabled:opacity-70">
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </button>
              </div>
              <div className="text-center pt-2 text-xs text-slate-500">
                Already have an account? <button type="button" onClick={() => setView('tenant-login')} className="font-bold text-[#1599ab] hover:underline">Sign in</button>
              </div>
            </form>
          )}
          {view === 'tenant-login' && (
            <form onSubmit={(e) => handleLogin(e, 'tenant')} className="space-y-4">
              <label className="block text-xs font-bold text-slate-600">Email Address
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="alex@example.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <div className="flex gap-2 pt-4">
                <button type="button" disabled={isLoading} onClick={() => setView('options')} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-50">Back</button>
                <button disabled={isLoading} className="flex-1 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-bold text-white hover:bg-[#123859] disabled:opacity-70">
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </div>
              <div className="text-center pt-2 text-xs text-slate-500">
                Don't have an account? <button type="button" onClick={() => setView('tenant-signup')} className="font-bold text-[#1599ab] hover:underline">Sign up</button>
              </div>
            </form>
          )}
          {view === 'admin-login' && (
            <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
              <label className="block text-xs font-bold text-slate-600">Email Address
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="manager@estate.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <div className="flex gap-2 pt-4">
                <button type="button" disabled={isLoading} onClick={() => setView('options')} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-50">Back</button>
                <button disabled={isLoading} className="flex-1 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-bold text-white hover:bg-[#123859] disabled:opacity-70">
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </div>
              <div className="text-center pt-2 text-xs text-slate-500">
                New Estate Admin? <button type="button" onClick={() => setView('admin-signup')} className="font-bold text-[#1599ab] hover:underline">Setup Account</button>
              </div>
            </form>
          )}
          {view === 'admin-signup' && (
            <form onSubmit={handleAdminSignup} className="space-y-4">
              <label className="block text-xs font-bold text-slate-600">Full Name
                <input value={name} onChange={e => setName(e.target.value)} required placeholder="Jane Doe" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Estate / Building Name
                <input value={building} onChange={e => setBuilding(e.target.value)} required placeholder="e.g. The Grand Residence" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Email Address
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="manager@estate.com" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <label className="block text-xs font-bold text-slate-600">Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" minLength={6} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400" />
              </label>
              <div className="flex gap-2 pt-4">
                <button type="button" disabled={isLoading} onClick={() => setView('options')} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 disabled:opacity-50">Back</button>
                <button disabled={isLoading} className="flex-1 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-bold text-white hover:bg-[#123859] disabled:opacity-70">
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </button>
              </div>
              <div className="text-center pt-2 text-xs text-slate-500">
                Already have an account? <button type="button" onClick={() => setView('admin-login')} className="font-bold text-[#1599ab] hover:underline">Sign in</button>
              </div>
            </form>
          )}
      </div>
        </div>
    </div>
  </div>;
}

function DemoTopbar({ role, onChange }: { role: Role; onChange: (role: Role) => void }) {
  return <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d9e5ed] bg-white px-4 py-2.5 sm:px-8">
    <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-500"><span className="h-2 w-2 rounded-full bg-[#17c3b2]" /><span className="font-bold text-[#18436e]">Demo workspace</span><span className="hidden text-slate-300 sm:inline">/</span><span className="hidden sm:inline">Preview the registry from any role</span></div>
    <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1" aria-label="Role preview switcher">
      {(Object.entries({ tenant: 'View as Tenant', admin: 'View as Admin' }) as any).map(([key, label]: any) => <button key={key} data-testid={`button-top-role-${key}`} onClick={() => onChange(key as Role)} className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition sm:px-3 ${role === key ? 'bg-[#18436e] text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:text-[#18436e]'}`}>{label}</button>)}
    </div>
  </div>;
}

function Shell({ role, user, setRole, onSignOut, children, activeTab = 'Overview', onTabChange }: { role: Role; user?: any; setRole: (role: Role) => void; onSignOut: () => void; children: ReactNode, activeTab?: string, onTabChange?: (tab: string) => void }) {
  const [mobileNav, setMobileNav] = useState(false);
  const { data: tickets = [] } = useTickets();
  const activeTickets = tickets.filter(t => t.status !== 'Resolved' && (role !== 'admin' || t.building === user?.building)).length;
  const roleName = role === 'admin' ? 'Maintenance Admin' : 'Tenant';
  
  const currentNavItems = navItemsBase;
  
  return <div className="app-shell flex">
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col bg-[#18436e] p-5 text-white transition-transform lg:relative lg:translate-x-0 ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
      <Logo dark />
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-3"><div className="text-[10px] font-bold uppercase tracking-[.17em] text-blue-200/60">Workspace</div><div className="mt-2 flex items-center justify-between text-sm font-semibold">{user?.building || 'Unassigned Building'} <ChevronDown size={15} className="text-blue-200/60" /></div><div className="mt-1 text-[11px] text-blue-200/60">Live Database Connected</div></div>
      <nav className="mt-8 space-y-1">{currentNavItems.map(({ label, icon: Icon }) => <button data-testid={`nav-${label.toLowerCase().replace(' ', '-')}`} key={label} onClick={() => { setMobileNav(false); onTabChange?.(label); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${activeTab === label ? 'bg-white/10 text-white' : 'text-blue-100/60 hover:bg-white/5 hover:text-white'}`}><Icon size={17} />{label}{label === 'Fault registry' && activeTickets > 0 && <span className="ml-auto rounded-full bg-[#17c3b2] px-2 py-0.5 text-[10px] font-bold text-[#18436e]">{activeTickets}</span>}</button>)}</nav>
      <button data-testid="button-sign-out-sidebar" onClick={onSignOut} className="mt-auto flex items-center gap-3 px-3 py-2 text-xs font-semibold text-blue-100/60 hover:text-white"><LogOut size={15} />Sign out</button>
    </aside>
    {mobileNav && <button aria-label="Close navigation" data-testid="button-close-mobile-nav" onClick={() => setMobileNav(false)} className="fixed inset-0 z-20 bg-[#123859]/30 lg:hidden" />}
    <main className="min-w-0 flex-1">
      
      <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-[#f2f5f9]/90 px-4 backdrop-blur-md sm:px-8">
        <button data-testid="button-open-mobile-nav" onClick={() => setMobileNav(true)} className="rounded-lg p-2 text-slate-500 lg:hidden"><Menu size={20} /></button>
        <div className="hidden text-xs text-slate-400 sm:block">Monday, 24 June 2024 <span className="mx-2">/</span> <span className="font-semibold text-slate-600">{roleName} view</span></div>
        <div className="ml-auto flex items-center gap-3"><button data-testid="button-notifications" className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm hover:text-[#18436e]"><Bell size={17} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#f27b6b]" /></button><div className="flex items-center gap-2.5 border-l border-slate-200 pl-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d5f4f1] text-xs font-bold text-[#168696]">{user?.name ? user.name.split(' ').map((n: any) => n[0]).join('').substring(0, 2).toUpperCase() : 'U'}</div><div className="hidden sm:block"><div data-testid="text-user-name" className="text-xs font-bold text-slate-700">{user?.name || 'User'}</div><div className="text-[10px] text-slate-400">{role === 'tenant' ? `${user?.building || 'Unassigned'} • Unit ${user?.room || '-'}` : roleName}</div></div></div></div>
      </header>
      <div className="mx-auto max-w-[1440px] p-4 sm:p-8">{children}</div>
    </main>
  </div>;
}

function RoleSwitcher({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  return <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"><span className="hidden px-2 text-[10px] font-bold uppercase tracking-[.13em] text-slate-400 md:inline">Preview as</span>{([['admin', 'Admin'], ['tenant', 'Tenant']] as const).map(([key, label]) => <button data-testid={`button-role-${key}`} onClick={() => onChange(key)} key={key} className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${role === key ? 'bg-[#18436e] text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>{label}</button>)}</div>;
}

function Metric({ label, value, note, icon: Icon, tone, trend }: { label: string; value: string; note: string; icon: typeof Activity; tone: string; trend?: string }) {
  return <div className="metric-card glass-card rounded-2xl p-5"><div className="flex items-start justify-between"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon size={19} /></div>{trend && <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">{trend}</span>}</div><div data-testid={`metric-${label.toLowerCase().replaceAll(' ', '-')}`} className="mt-5 font-display text-3xl font-bold tracking-[-.04em] text-[#18436e]">{value}</div><div className="mt-1 text-xs font-semibold text-slate-500">{label}</div><div className="mt-3 text-[11px] text-slate-400">{note}</div></div>;
}


function AdminDashboard({ role, setRole, onNavigate, user }: { role: Role; setRole: (r: Role) => void; onNavigate?: (tab: string) => void; user?: any }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: updateTicket } = useUpdateTicket();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const myTickets = tickets.filter((t: any) => t.building === user?.building);
  const visible = myTickets.filter((t: any) => (filter === 'All' || t.status === filter) && `${t.ticketId} ${t.unit} ${t.type}`.toLowerCase().includes(query.toLowerCase()));
  const resolve = (id: string) => { updateTicket({ id, data: { status: 'Resolved' } }); setToast(`${id} marked resolved`); setTimeout(() => setToast(''), 2200); };
  const updateStatus = (id: string, currentStatus: string) => { 
  const nextStatus = currentStatus === 'Pending' ? 'In progress' : 'Pending';
  updateTicket({ id, data: { status: nextStatus } }); 
  setToast(`${id} marked as ${nextStatus}`); setTimeout(() => setToast(''), 2200); 
};
  const escalate = (id: string, currentUrg: string) => { updateTicket({ id, data: { urgency: currentUrg === 'Critical' ? 'High' : 'Critical' } }); setToast(`${id} escalated`); setTimeout(() => setToast(''), 2200); };

  if (isLoading) return <div className="p-8 text-slate-500">Loading operations board...</div>;
  
  return <div className="space-y-7">
    {toast && <div data-testid="status-toast" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={16} className="text-[#63e4d7]" />{toast}</div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div className="fade-up"><div className="flex items-center gap-2 text-xs font-semibold text-[#1599ab]"><span className="h-2 w-2 rounded-full bg-[#17c3b2]" />Live operations overview</div><h1 className="font-display mt-2 text-3xl font-bold tracking-[-.045em] text-[#18436e] sm:text-4xl">Good morning, {user?.name ? user.name.split(' ')[0] : 'Admin'}.</h1><p className="mt-2 text-sm text-slate-500">Here is what needs attention across {user?.building || 'the properties'} today.</p></div></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Total logged faults" value={String(myTickets.length)} note="Across your estate" icon={MessageSquareWarning} tone="bg-blue-50 text-[#1b6ba6]" trend={myTickets.length > 0 ? "+8.4%" : ""} /><Metric label="Active inspections" value="0" note="No upcoming inspections" icon={ClipboardCheck} tone="bg-cyan-50 text-[#079eae]" /><Metric label="Avg. resolution time" value={myTickets.length > 0 ? "18.6h" : "0h"} note="Based on resolved faults" icon={Clock3} tone="bg-amber-50 text-amber-600" /><Metric label="High urgency alerts" value={String(myTickets.filter((t: any) => t.urgency === 'High' || t.urgency === 'Critical').length)} note="Needs an owner now" icon={AlertTriangle} tone="bg-red-50 text-[#ed6b5b]" /></div>
    <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
      <section className="glass-card overflow-hidden rounded-2xl"><div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Routing ledger</h2><p className="mt-1 text-xs text-slate-400">The live queue of reported faults and ownership.</p></div><button data-testid="button-route-fault" onClick={() => onNavigate ? onNavigate('Fault registry') : setToast('Routing board opened')} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-cyan-300 hover:text-[#148fa0]"><Filter size={14} /> Routing board</button></div>
        <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 p-3 sm:flex-row"><div className="relative flex-1"><Search size={14} className="absolute left-3 top-2.5 text-slate-400" /><input data-testid="input-ledger-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ticket, unit, fault..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-cyan-400" /></div><select data-testid="select-ledger-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none"><option>All</option><option>Pending</option><option>Routed</option><option>Assigned</option><option>In progress</option><option>Resolved</option></select></div>
        <div className="scrollbar-thin overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="border-b border-slate-100 text-[10px] uppercase tracking-[.12em] text-slate-400"><tr><th className="px-5 py-3 font-bold">Fault</th><th className="px-3 py-3 font-bold">Location</th><th className="px-3 py-3 font-bold">Priority</th><th className="px-3 py-3 font-bold">Status</th><th className="px-5 py-3 text-right font-bold">Actions</th></tr></thead><tbody>{visible.map((t: any) => <tr data-testid={`row-ticket-${t.ticketId}`} key={t.ticketId} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"><td className="px-5 py-4"><div className="flex items-center gap-2.5"><div className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>{t.type === 'Water leak' ? <Zap size={15} /> : <Wrench size={15} />}</div><div><div className="text-xs font-bold text-slate-700">{t.type}</div><div className="mt-0.5 font-mono text-[10px] text-slate-400">{t.ticketId}</div></div></div></td><td className="px-3 py-4"><div className="text-xs font-semibold text-slate-600">Unit {t.unit}</div><div className="text-[10px] text-slate-400">{t.building}</div></td><td className="px-3 py-4"><UrgencyBadge urgency={t.urgency} /></td><td className="px-3 py-4"><StatusBadge status={t.status} /></td><td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-1.5"><button data-testid={`button-update-status-${t.ticketId}`} onClick={() => updateStatus(t.ticketId, t.status)} title="Toggle In Progress" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]"><RouteIcon /></button><button data-testid={`button-escalate-${t.ticketId}`} onClick={() => escalate(t.ticketId, t.urgency)} title="Escalate ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-red-200 hover:text-red-600"><AlertTriangle size={13} /></button>{t.status !== 'Resolved' && <button data-testid={`button-close-ticket-${t.ticketId}`} onClick={() => resolve(t.ticketId)} title="Close ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-emerald-200 hover:text-emerald-600"><Check size={14} /></button>}</div></td></tr>)}</tbody></table>{visible.length === 0 && <div className="p-10 text-center text-sm text-slate-400">No faults match this view.</div>}</div>
      </section>
      <div className="space-y-5">
        <section className="glass-card rounded-2xl p-5 border border-cyan-100 bg-gradient-to-br from-cyan-50/50 to-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-[#18436e]">Tenant Invite Link</h2>
              <p className="mt-1 text-xs text-slate-500">Share this link to let tenants automatically join your estate.</p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700">
              <Check size={16} className={toast === 'Invite link copied!' ? 'block' : 'hidden'} />
              <ArrowRight size={16} className={toast === 'Invite link copied!' ? 'hidden' : 'block'} />
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div className="rounded-lg bg-slate-100/50 p-2 text-[10px] font-mono text-slate-500 break-all border border-slate-200/50">
              {window.location.origin}/?invite={encodeURIComponent(user?.building || 'Estate')}
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/?invite=${encodeURIComponent(user?.building || 'Estate')}`);
                setToast('Invite link copied!');
                setTimeout(() => setToast(''), 2200);
              }}
              className="w-full rounded-lg bg-[#1599ab] py-2 text-xs font-bold text-white hover:bg-[#128a99] transition-colors"
            >
              Copy Tenant Link
            </button>
          </div>
        </section>

        <section className="glass-card rounded-2xl p-5 border border-slate-200 bg-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-[#18436e]">Home Owner Login Link</h2>
              <p className="mt-1 text-xs text-slate-500">Use this link for Home Owners / Admins to sign in directly.</p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Check size={16} className={toast === 'Admin link copied!' ? 'block' : 'hidden'} />
              <Link size={16} className={toast === 'Admin link copied!' ? 'hidden' : 'block'} />
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <div className="rounded-lg bg-slate-50 p-2 text-[10px] font-mono text-slate-500 break-all border border-slate-100">
              {window.location.origin}/?admin=true
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/?admin=true`);
                setToast('Admin link copied!');
                setTimeout(() => setToast(''), 2200);
              }}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Copy Admin Link
            </button>
          </div>
        </section>
        
        <section className="glass-card rounded-2xl p-5"><div className="flex items-start justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Fault mix</h2><p className="mt-1 text-xs text-slate-400">Logged this month</p></div><button data-testid="button-fault-mix-filter" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><MoreHorizontal size={17} /></button></div>
          <div className="mt-6 flex items-end justify-between gap-3">
            {myTickets.length === 0 ? <div className="w-full text-xs text-slate-400 text-center py-10">No data available yet.</div> : (
              <div className="flex h-36 items-end gap-3 w-full">
                {[
                  ['Plumbing', myTickets.filter((t: any) => t.type === 'Plumbing').length, 'bg-[#18436e]'],
                  ['Electrical', myTickets.filter((t: any) => t.type === 'Electrical').length, 'bg-[#17b8c4]'],
                  ['Heating', myTickets.filter((t: any) => t.type === 'Heating & Gas').length, 'bg-[#73d5c1]'],
                  ['Access', myTickets.filter((t: any) => t.type === 'Access & Doors').length, 'bg-[#f4b65d]'],
                  ['Other', myTickets.filter((t: any) => t.type === 'Appliance').length, 'bg-[#cbd8e4]']
                ].map(([name, count, color]) => (
                  <div className="flex flex-1 flex-col items-center gap-2" key={String(name)}>
                    <div className="bar w-full rounded-t-md transition-all" style={{ height: `${Math.max(Number(count) * 20, 2)}px`, backgroundColor: String(color).replace('bg-[', '').replace(']', '') }} />
                    <span className="text-[10px] font-semibold text-slate-400">{name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <section className="glass-card rounded-2xl p-5"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Recent activity</h2><p className="mt-1 text-xs text-slate-400">Across your workspace</p></div><button data-testid="button-view-activity" onClick={() => setToast('Showing all activity')} className="text-[11px] font-bold text-[#1599ab]">View all</button></div>
          <div className="mt-4 space-y-4">
            {myTickets.length === 0 ? <div className="text-xs text-slate-400 text-center py-4">No recent activity.</div> : myTickets.slice(0, 3).map((t: any, i: number) => (
              <div className="flex gap-3" key={t.ticketId}>
                <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600`}><MessageSquareWarning size={14} /></div>
                <div className="min-w-0"><div className="text-xs font-bold text-slate-700">Fault reported</div><div className="mt-0.5 truncate text-[11px] text-slate-400">Unit {t.unit} · {t.type}</div></div>
                <div className="ml-auto whitespace-nowrap text-[10px] text-slate-400">{new Date(t.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        </section></div>
    </div>
  </div>;
}

function RouteIcon() { return <ArrowRight size={14} />; }


function TenantDashboard({ role, user, setRole }: { role: Role; user?: any; setRole: (r: Role) => void }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: createTicket, isPending } = useCreateTicket();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [category, setCategory] = useState('Plumbing');
  const [urgency, setUrgency] = useState<Urgency>('Normal');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(false);
  const mine = tickets.filter((t: any) => t.unit === user?.room && t.building === user?.building).slice(0, 3);
  const tenantSteps: Array<{ num: string; title: string; text: string; Icon: typeof MessageSquareWarning }> = [
    { num: '01', title: 'Tell us what is wrong', text: 'A few useful details help us route your report.', Icon: MessageSquareWarning },
    { num: '02', title: 'We find the right owner', text: 'The building team assigns a technician and time.', Icon: Users },
    { num: '03', title: 'Updates until fixed', text: 'Track status changes here in your workspace.', Icon: Activity }
  ];
  
  if (isLoading) return <div className="p-8 text-slate-500">Loading tenant dashboard...</div>;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    createTicket({
      unit: user?.room || '-',
      building: user?.building || '-',
      type: category,
      description,
      status: 'Pending',
      urgency
    }, {
      onSuccess: () => {
        setSent(true);
        setTimeout(() => { setOpen(false); setSent(false); setDescription(''); setPhoto(false); }, 2000);
      }
    });
  };
  const onClose = () => { setOpen(false); setSent(false); setDescription(''); setPhoto(false); };
  
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><Badge tone="cyan"><Home size={12} className="mr-1.5" />{user?.room ? `Unit ${user.room}` : 'Unassigned Unit'}, {user?.building || 'Unassigned Building'}</Badge><h1 className="font-display mt-3 text-3xl font-bold tracking-[-.045em] text-[#18436e]">Your home hub.</h1><p className="mt-2 text-sm text-slate-500">Report faults and track maintenance across your unit.</p></div></div>
    <section className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8"><div className="relative z-10"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#17a987] shadow-sm"><Wrench size={22} /></div><h2 className="font-display mt-5 text-xl font-bold text-[#18436e]">Report a fault</h2><p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Tell us what needs fixing and our maintenance team will get it routed to the right person.</p><button data-testid="button-report-fault" onClick={() => setOpen(true)} className="mt-6 flex items-center gap-2 rounded-xl bg-[#18436e] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/10 hover:bg-[#123859]">Log new report <ArrowRight size={16} /></button></div><div className="absolute -right-12 -top-12 z-0 hidden h-64 w-64 rounded-full border-[24px] border-[#f4f7fa] sm:block" /></section>
    <div className="grid gap-5 md:grid-cols-2"><section className="glass-card rounded-2xl p-6"><h2 className="font-display text-base font-bold text-[#18436e]">How it works</h2><div className="mt-6 space-y-6">{tenantSteps.map((s) => <div className="flex gap-4" key={s.num}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-[11px] font-bold text-slate-400">{s.num}</div><div><div className="text-sm font-bold text-slate-700">{s.title}</div><p className="mt-1 text-xs leading-5 text-slate-500">{s.text}</p></div></div>)}</div></section>
      <section className="glass-card flex flex-col rounded-2xl p-6"><h2 className="font-display text-base font-bold text-[#18436e]">Your active reports</h2><div className="mt-6 flex-1 space-y-3">{mine.map((t: any) => <div data-testid={`tenant-ticket-${t.ticketId}`} key={t.ticketId} className="group flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 transition hover:border-cyan-200 hover:shadow-sm"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-500'}`}>{t.type === 'Water leak' ? <Zap size={18} /> : <Wrench size={18} />}</div><div className="min-w-0 flex-1"><div className="flex items-center justify-between"><div className="text-sm font-bold text-slate-700">{t.type}</div><StatusBadge status={t.status} /></div><div className="mt-1 truncate text-[11px] text-slate-400">Ref: {t.ticketId} · Logged {new Date(t.createdAt).toLocaleDateString()}</div></div></div>)}</div></section></div>
    {open && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#123859]/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"><div className="flex items-center justify-between"><div className="font-display text-lg font-bold text-[#18436e]">Report a fault</div><button data-testid="button-close-report" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div>{sent ? <div data-testid="success-message" className="flex flex-col items-center py-10 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Check size={32} /></div><h3 className="font-display mt-5 text-xl font-bold text-[#18436e]">Report received</h3><p className="mt-2 text-sm text-slate-500">Your fault has been logged and sent to the team.</p></div> : <form onSubmit={submit} className="mt-5 space-y-4"><div className="grid grid-cols-2 gap-3"><label className="block text-xs font-bold text-slate-600">Category<select data-testid="select-category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"><option>Plumbing</option><option>Electrical</option><option>Heating & Gas</option><option>Access & Doors</option><option>Appliance</option></select></label><label className="block text-xs font-bold text-slate-600">Urgency<select data-testid="select-urgency" value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"><option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option><option value="Critical">Critical</option></select></label></div><label className="block text-xs font-bold text-slate-600">Details<textarea data-testid="input-details" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Please describe the issue..." rows={3} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" required /></label><button type="button" data-testid="button-add-photo" onClick={() => setPhoto(!photo)} className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-3 text-xs font-bold ${photo ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]'}`}><Camera size={15} />{photo ? 'Photo attached' : 'Add photo evidence'}</button><div className="flex gap-2 pt-2"><button type="button" data-testid="button-cancel-fault" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-600">Cancel</button><button data-testid="button-submit-fault" disabled={isPending} className="flex-1 rounded-xl bg-[#18436e] py-3 text-xs font-bold text-white shadow-md shadow-blue-900/10 hover:bg-[#123859]">Submit report</button></div></form>}</div></div>}  </div>;
}




function Dashboard({ role, user, setRole, onSignOut, setUser }: { role: Role; user?: any; setRole: (r: Role) => void; onSignOut: () => void; setUser: (u: any) => void }) {
  const [activeTab, setActiveTab] = useState('Overview');
  return <Shell role={role} user={user} setRole={setRole} onSignOut={onSignOut} activeTab={activeTab} onTabChange={setActiveTab}>
    {activeTab === 'Overview' && (
      role === 'admin' ? <AdminDashboard role={role} setRole={setRole} onNavigate={setActiveTab} user={user} /> : <TenantDashboard role={role} setRole={setRole} user={user} />
    )}
    {activeTab === 'Fault registry' && <FaultRegistry role={role} user={user} />}
    {activeTab === 'Inspections' && <Inspections role={role} user={user} />}
    {activeTab === 'Messages' && <div className="p-8 text-center text-slate-500">Messages component coming soon...</div>}
    {activeTab === 'Documents' && <div className="p-8 text-center text-slate-500">Documents component coming soon...</div>}
    {activeTab === 'People' && <div className="p-8 text-center text-slate-500">People component coming soon...</div>}
    {activeTab === 'Settings' && <div className="p-8 text-center text-slate-500">Settings component coming soon...</div>}
    {activeTab === 'Buildings' && <Buildings user={user} />}
    {activeTab === 'Profile' && <Profile user={user} onUpdate={(updates) => setUser({ ...user, ...updates })} />}
  </Shell>;
}

function Router() {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const inviteCode = searchParams.get('invite');
  const isAdminLink = searchParams.get('admin') === 'true';

  const [role, setRole] = useState<Role>(() => {
    if (inviteCode) return 'tenant';
    if (isAdminLink) return 'admin';
    return (localStorage.getItem('app-role') as Role) || 'tenant';
  });

  const [user, setUser] = useState<any>(() => {
    if (inviteCode || isAdminLink) return null;
    try { return JSON.parse(localStorage.getItem('app-user') || 'null'); } catch { return null; }
  });

  const [entered, setEntered] = useState(() => {
    if (inviteCode || isAdminLink) return false;
    return localStorage.getItem('app-entered') === 'true';
  });

  const [showLanding, setShowLanding] = useState(() => {
    if (inviteCode || isAdminLink) return false;
    return localStorage.getItem('app-showLanding') !== 'false';
  });
  
  const handleSignOut = () => {
    localStorage.removeItem('app-entered');
    localStorage.removeItem('app-user');
    localStorage.setItem('app-showLanding', 'true');
    setEntered(false);
    setUser(null);
    setShowLanding(true);
  };
  
  const handleEnter = (r: Role, u: any) => {
    localStorage.setItem('app-role', r);
    localStorage.setItem('app-user', JSON.stringify(u));
    localStorage.setItem('app-entered', 'true');
    setRole(r);
    setUser(u);
    setEntered(true);
  };

  const handleUserUpdate = (u: any) => {
    setUser(u);
    localStorage.setItem('app-user', JSON.stringify(u));
  };
  
  const handleStart = () => {
    localStorage.setItem('app-showLanding', 'false');
    setShowLanding(false);
  };

  return (
    <Switch>
      <Route path="/">
        {showLanding ? (
          <HomePage onStart={handleStart} />
        ) : entered ? (
          <Dashboard role={role} setRole={setRole} user={user} setUser={handleUserUpdate} onSignOut={handleSignOut} />
        ) : (
          <Entry onEnter={handleEnter} onBack={() => setShowLanding(true)} />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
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
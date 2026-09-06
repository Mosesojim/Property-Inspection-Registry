import re

with open('apps/property-inspection-registry/src/App.tsx', 'r') as f:
    content = f.read()

# 1. Add hook import
content = "import { useTickets, useUpdateTicket, useCreateTicket } from '@/hooks/use-tickets';\n" + content

# 2. Remove initialTickets
content = re.sub(r'const initialTickets: Ticket\[\] = \[.*?\];', '', content, flags=re.DOTALL)

# 3. Fix AdminDashboard
admin_replacement = """
function AdminDashboard({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: updateTicket } = useUpdateTicket();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const visible = tickets.filter((t: any) => (filter === 'All' || t.status === filter) && `${t.ticketId} ${t.unit} ${t.type}`.toLowerCase().includes(query.toLowerCase()));
  const resolve = (id: string) => { updateTicket({ id, data: { status: 'Resolved' } }); setToast(`${id} marked resolved`); setTimeout(() => setToast(''), 2200); };
  const reroute = (id: string, currentTech: string) => { updateTicket({ id, data: { technician: currentTech === 'Marcus Reed' ? 'Aisha Cole' : 'Marcus Reed', status: 'Routed' } }); setToast(`${id} re-routed`); setTimeout(() => setToast(''), 2200); };
  const escalate = (id: string, currentUrg: string) => { updateTicket({ id, data: { urgency: currentUrg === 'Critical' ? 'High' : 'Critical' } }); setToast(`${id} escalated`); setTimeout(() => setToast(''), 2200); };

  if (isLoading) return <div className="p-8 text-slate-500">Loading operations board...</div>;
  
  return <div className="space-y-7">
    {toast && <div data-testid="status-toast" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={16} className="text-[#63e4d7]" />{toast}</div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div className="fade-up"><div className="flex items-center gap-2 text-xs font-semibold text-[#1599ab]"><span className="h-2 w-2 rounded-full bg-[#17c3b2]" />Live operations overview</div><h1 className="font-display mt-2 text-3xl font-bold tracking-[-.045em] text-[#18436e] sm:text-4xl">Good morning, Alex.</h1><p className="mt-2 text-sm text-slate-500">Here is what needs attention across North Quay today.</p></div><RoleSwitcher role="admin" onChange={setRole} /></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Total logged faults" value={String(tickets.length)} note="Across 24 buildings" icon={MessageSquareWarning} tone="bg-blue-50 text-[#1b6ba6]" trend="+8.4%" /><Metric label="Active inspections" value="24" note="7 due before 14:00" icon={ClipboardCheck} tone="bg-cyan-50 text-[#079eae]" /><Metric label="Avg. resolution time" value="18.6h" note="Down from 22.1h last month" icon={Clock3} tone="bg-amber-50 text-amber-600" trend="-16%" /><Metric label="High urgency alerts" value={String(tickets.filter((t: any) => t.urgency === 'High' || t.urgency === 'Critical').length)} note="Needs an owner now" icon={AlertTriangle} tone="bg-red-50 text-[#ed6b5b]" /></div>
    <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
      <section className="glass-card overflow-hidden rounded-2xl"><div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Routing ledger</h2><p className="mt-1 text-xs text-slate-400">The live queue of reported faults and ownership.</p></div><button data-testid="button-route-fault" onClick={() => setToast('Routing board opened')} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:border-cyan-300 hover:text-[#148fa0]"><Filter size={14} /> Routing board</button></div>
        <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 p-3 sm:flex-row"><div className="relative flex-1"><Search size={14} className="absolute left-3 top-2.5 text-slate-400" /><input data-testid="input-ledger-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ticket, unit, fault..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-cyan-400" /></div><select data-testid="select-ledger-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none"><option>All</option><option>Pending</option><option>Routed</option><option>Assigned</option><option>In progress</option><option>Resolved</option></select></div>
        <div className="scrollbar-thin overflow-x-auto"><table className="w-full min-w-[760px] text-left"><thead className="border-b border-slate-100 text-[10px] uppercase tracking-[.12em] text-slate-400"><tr><th className="px-5 py-3 font-bold">Fault</th><th className="px-3 py-3 font-bold">Location</th><th className="px-3 py-3 font-bold">Priority</th><th className="px-3 py-3 font-bold">Owner</th><th className="px-3 py-3 font-bold">Status</th><th className="px-5 py-3 text-right font-bold">Actions</th></tr></thead><tbody>{visible.map((t: any) => <tr data-testid={`row-ticket-${t.ticketId}`} key={t.ticketId} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"><td className="px-5 py-4"><div className="flex items-center gap-2.5"><div className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>{t.type === 'Water leak' ? <Zap size={15} /> : <Wrench size={15} />}</div><div><div className="text-xs font-bold text-slate-700">{t.type}</div><div className="mt-0.5 font-mono text-[10px] text-slate-400">{t.ticketId}</div></div></div></td><td className="px-3 py-4"><div className="text-xs font-semibold text-slate-600">Unit {t.unit}</div><div className="text-[10px] text-slate-400">{t.building}</div></td><td className="px-3 py-4"><UrgencyBadge urgency={t.urgency} /></td><td className="px-3 py-4"><div className="flex items-center gap-2 text-xs font-semibold text-slate-600"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4edf5] text-[9px] font-bold text-[#40708e]">{t.technician === 'Unassigned' ? '?' : t.technician.split(' ').map((n: string) => n[0]).join('')}</span>{t.technician}</div></td><td className="px-3 py-4"><StatusBadge status={t.status} /></td><td className="px-5 py-4 text-right"><div className="flex items-center justify-end gap-1.5"><button data-testid={`button-reroute-${t.ticketId}`} onClick={() => reroute(t.ticketId, t.technician)} title="Re-route ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]"><RouteIcon /></button><button data-testid={`button-escalate-${t.ticketId}`} onClick={() => escalate(t.ticketId, t.urgency)} title="Escalate ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-red-200 hover:text-red-600"><AlertTriangle size={13} /></button>{t.status !== 'Resolved' && <button data-testid={`button-close-ticket-${t.ticketId}`} onClick={() => resolve(t.ticketId)} title="Close ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-emerald-200 hover:text-emerald-600"><Check size={14} /></button>}</div></td></tr>)}</tbody></table>{visible.length === 0 && <div className="p-10 text-center text-sm text-slate-400">No faults match this view.</div>}</div>
      </section>
      <div className="space-y-5"><section className="glass-card rounded-2xl p-5"><div className="flex items-start justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Fault mix</h2><p className="mt-1 text-xs text-slate-400">Logged this month</p></div><button data-testid="button-fault-mix-filter" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><MoreHorizontal size={17} /></button></div><div className="mt-6 flex items-end justify-between gap-3"><div className="flex h-36 items-end gap-3">{[['Water', 88, 'bg-[#18436e]'], ['Heat', 64, 'bg-[#17b8c4]'], ['Elec', 52, 'bg-[#73d5c1]'], ['Access', 35, 'bg-[#f4b65d]'], ['Other', 24, 'bg-[#cbd8e4]']].map(([name, height, color]) => <div className="flex flex-1 flex-col items-center gap-2" key={String(name)}><div className="bar w-full rounded-t-md" style={{ height: `${Number(height) * 1.35}px`, backgroundColor: String(color).replace('bg-[', '').replace(']', '') }} /><span className="text-[10px] font-semibold text-slate-400">{name}</span></div>)}</div></div></section>
        <section className="glass-card rounded-2xl p-5"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Recent activity</h2><p className="mt-1 text-xs text-slate-400">Across your workspace</p></div><button data-testid="button-view-activity" onClick={() => setToast('Showing all activity')} className="text-[11px] font-bold text-[#1599ab]">View all</button></div><div className="mt-4 space-y-4">{[['New fault logged', 'Unit 8C · flickering hallway light', '8m ago', 'bg-cyan-50 text-cyan-600'], ['Inspection completed', 'Block B · quarterly safety check', '42m ago', 'bg-emerald-50 text-emerald-600'], ['Job assigned', 'FLT-2838 routed to Aisha Cole', '1h ago', 'bg-amber-50 text-amber-600']].map(([title, text, time, color], i) => <div className="flex gap-3" key={title}><div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${color}`}>{i === 0 ? <MessageSquareWarning size={14} /> : i === 1 ? <ClipboardCheck size={14} /> : <RouteIcon />}</div><div className="min-w-0"><div className="text-xs font-bold text-slate-700">{title}</div><div className="mt-0.5 truncate text-[11px] text-slate-400">{text}</div></div><div className="ml-auto whitespace-nowrap text-[10px] text-slate-400">{time}</div></div>)}</div></section></div>
    </div>
  </div>;
}
"""

content = re.sub(r'function AdminDashboard.*?(?=\nfunction RouteIcon)', admin_replacement, content, flags=re.DOTALL)

# 4. Fix TenantDashboard
tenant_replacement = """
function TenantDashboard({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: createTicket, isPending } = useCreateTicket();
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
    { num: '03', title: 'Updates until fixed', text: 'Track status changes here in your workspace.', Icon: Activity }
  ];
  
  if (isLoading) return <div className="p-8 text-slate-500">Loading tenant dashboard...</div>;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    createTicket({
      ticketId: `FLT-${Math.floor(Math.random() * 9000) + 1000}`,
      unit: '4B',
      building: 'North Quay',
      type: category,
      detail: description,
      urgency,
      photo: photo ? 'uploaded.jpg' : null
    }, {
      onSuccess: () => {
        setSent(true);
        setTimeout(() => { setOpen(false); setSent(false); setDescription(''); setPhoto(false); }, 2000);
      }
    });
  };
  const onClose = () => { setOpen(false); setSent(false); setDescription(''); setPhoto(false); };
  
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><Badge tone="cyan"><Home size={12} className="mr-1.5" />Unit 4B, North Quay</Badge><h1 className="font-display mt-3 text-3xl font-bold tracking-[-.045em] text-[#18436e]">Your home hub.</h1><p className="mt-2 text-sm text-slate-500">Report faults and track maintenance across your unit.</p></div><RoleSwitcher role="tenant" onChange={setRole} /></div>
    <section className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8"><div className="relative z-10"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#17a987] shadow-sm"><Wrench size={22} /></div><h2 className="font-display mt-5 text-xl font-bold text-[#18436e]">Report a fault</h2><p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Tell us what needs fixing and our maintenance team will get it routed to the right person.</p><button data-testid="button-report-fault" onClick={() => setOpen(true)} className="mt-6 flex items-center gap-2 rounded-xl bg-[#18436e] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/10 hover:bg-[#123859]">Log new report <ArrowRight size={16} /></button></div><div className="absolute -right-12 -top-12 z-0 hidden h-64 w-64 rounded-full border-[24px] border-[#f4f7fa] sm:block" /></section>
    <div className="grid gap-5 md:grid-cols-2"><section className="glass-card rounded-2xl p-6"><h2 className="font-display text-base font-bold text-[#18436e]">How it works</h2><div className="mt-6 space-y-6">{tenantSteps.map((s) => <div className="flex gap-4" key={s.num}><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-[11px] font-bold text-slate-400">{s.num}</div><div><div className="text-sm font-bold text-slate-700">{s.title}</div><p className="mt-1 text-xs leading-5 text-slate-500">{s.text}</p></div></div>)}</div></section>
      <section className="glass-card flex flex-col rounded-2xl p-6"><h2 className="font-display text-base font-bold text-[#18436e]">Your active reports</h2><div className="mt-6 flex-1 space-y-3">{mine.map((t: any) => <div data-testid={`tenant-ticket-${t.ticketId}`} key={t.ticketId} className="group flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 transition hover:border-cyan-200 hover:shadow-sm"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-500'}`}>{t.type === 'Water leak' ? <Zap size={18} /> : <Wrench size={18} />}</div><div className="min-w-0 flex-1"><div className="flex items-center justify-between"><div className="text-sm font-bold text-slate-700">{t.type}</div><StatusBadge status={t.status} /></div><div className="mt-1 truncate text-[11px] text-slate-400">Ref: {t.ticketId} · Logged {new Date(t.createdAt).toLocaleDateString()}</div></div></div>)}</div></section></div>
    {open && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#123859]/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"><div className="flex items-center justify-between"><div className="font-display text-lg font-bold text-[#18436e]">Report a fault</div><button data-testid="button-close-report" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div>{sent ? <div data-testid="success-message" className="flex flex-col items-center py-10 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Check size={32} /></div><h3 className="font-display mt-5 text-xl font-bold text-[#18436e]">Report received</h3><p className="mt-2 text-sm text-slate-500">Your fault has been logged and sent to the team.</p></div> : <form onSubmit={submit} className="mt-5 space-y-4"><div className="grid grid-cols-2 gap-3"><label className="block text-xs font-bold text-slate-600">Category<select data-testid="select-category" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"><option>Plumbing</option><option>Electrical</option><option>Heating & Gas</option><option>Access & Doors</option><option>Appliance</option></select></label><label className="block text-xs font-bold text-slate-600">Urgency<select data-testid="select-urgency" value={urgency} onChange={(e) => setUrgency(e.target.value as Urgency)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"><option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option><option value="Critical">Critical</option></select></label></div><label className="block text-xs font-bold text-slate-600">Details<textarea data-testid="input-details" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Please describe the issue..." rows={3} className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" required /></label><button type="button" data-testid="button-add-photo" onClick={() => setPhoto(!photo)} className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed py-3 text-xs font-bold ${photo ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]'}`}><Camera size={15} />{photo ? 'Photo attached' : 'Add photo evidence'}</button><div className="flex gap-2 pt-2"><button type="button" data-testid="button-cancel-fault" onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-600">Cancel</button><button data-testid="button-submit-fault" disabled={isPending} className="flex-1 rounded-xl bg-[#18436e] py-3 text-xs font-bold text-white shadow-md shadow-blue-900/10 hover:bg-[#123859]">Submit report</button></div></form>}</div></div>}  </div>;
}
"""

content = re.sub(r'function TenantDashboard.*?(?=\nfunction TechnicianDashboard)', tenant_replacement, content, flags=re.DOTALL)

# 5. Fix TechnicianDashboard
tech_replacement = """
function TechnicianDashboard({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: updateTicket } = useUpdateTicket();
  const [selected, setSelected] = useState<any | null>(null);
  const [resolved, setResolved] = useState('');
  
  if (isLoading) return <div className="p-8 text-slate-500">Loading technician dashboard...</div>;
  
  const assigned = tickets.filter((t: any) => t.technician === 'Marcus Reed' || t.status === 'Assigned' || t.status === 'In progress');
  
  const complete = () => { 
    if (!selected) return; 
    updateTicket({ id: selected.ticketId, data: { status: 'Resolved' } }); 
    setResolved(selected.ticketId); 
    setSelected(null); 
    setTimeout(() => setResolved(''), 2600); 
  };
  
  return <div className="space-y-7">
    {resolved && <div data-testid="status-resolution-success" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-xl bg-[#18436e] px-4 py-3 text-sm font-semibold text-white shadow-xl"><CheckCircle2 size={16} className="text-[#63e4d7]" />{resolved} is now resolved</div>}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><Badge tone="blue"><Wrench size={12} className="mr-1.5" />Field operations</Badge><h1 className="font-display mt-3 text-3xl font-bold tracking-[-.045em] text-[#18436e]">Your work queue.</h1><p className="mt-2 text-sm text-slate-500">Tuesday route · {assigned.length} jobs need your attention.</p></div><RoleSwitcher role="technician" onChange={setRole} /></div>
    <div className="grid gap-4 sm:grid-cols-3"><Metric label="Assigned today" value={String(assigned.length)} note="2 high priority" icon={ClipboardCheck} tone="bg-blue-50 text-[#1b6ba6]" /><Metric label="In progress" value={String(assigned.filter((t: any) => t.status === 'In progress').length)} note="Next due in 48 min" icon={Clock3} tone="bg-amber-50 text-amber-600" /><Metric label="Resolved this week" value="19" note="Great pace, Marcus" icon={CheckCircle2} tone="bg-emerald-50 text-emerald-600" trend="+12%" /></div>
    <section className="glass-card rounded-2xl p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="font-display text-base font-bold text-[#18436e]">Assigned jobs</h2><p className="mt-1 text-xs text-slate-400">Prioritized by urgency and arrival window.</p></div><button data-testid="button-filter-jobs" className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"><SlidersIcon /> Filter</button></div><div className="mt-5 grid gap-3 lg:grid-cols-2">{assigned.slice(0, 4).map((t: any, index: number) => <div data-testid={`card-job-${t.ticketId}`} key={t.ticketId} className="rounded-xl border border-slate-100 bg-white p-4 transition hover:border-cyan-200 hover:shadow-sm"><div className="flex items-start justify-between"><div className="flex gap-3"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${t.urgency === 'Critical' ? 'bg-red-50 text-red-500' : 'bg-[#e8f5f7] text-[#1599ab]'}`}>{t.urgency === 'Critical' ? <Zap size={18} /> : <Wrench size={18} />}</div><div><div className="flex items-center gap-2 text-sm font-bold text-slate-700">{t.type}<UrgencyBadge urgency={t.urgency} /></div><div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={12} />Unit {t.unit} · {t.building}</div></div></div><button data-testid={`button-job-menu-${t.ticketId}`} className="rounded p-1 text-slate-400"><MoreHorizontal size={17} /></button></div><p className="mt-4 text-xs leading-5 text-slate-500">{t.detail}</p><div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3"><div className="flex items-center gap-2 text-[11px] text-slate-400"><Clock3 size={13} />{index === 0 ? 'Due by 10:30' : index === 1 ? 'Due by 12:00' : 'Today'}{t.photo && <><span className="mx-1 text-slate-300">·</span><Camera size={13} /> Evidence</>}</div>{t.status === 'Resolved' ? <StatusBadge status="Resolved" /> : <button data-testid={`button-open-job-${t.ticketId}`} onClick={() => setSelected(t)} className="flex items-center gap-1.5 rounded-lg bg-[#18436e] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#123859]">Open job <ArrowRight size={13} /></button>}</div></div>)}</div></section>
    {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#123859]/35 p-0 backdrop-blur-sm sm:items-center sm:p-4"><div className="w-full max-w-md rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"><div className="flex items-start justify-between"><div><Badge tone="coral">{selected.urgency} priority</Badge><h2 className="font-display mt-3 text-xl font-bold text-[#18436e]">{selected.type} · Unit {selected.unit}</h2><div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={13} />{selected.building}</div></div><button data-testid="button-close-job-modal" onClick={() => setSelected(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div><div className="mt-5 rounded-xl bg-slate-50 p-4"><div className="text-[10px] font-bold uppercase tracking-[.12em] text-slate-400">Reported fault</div><p className="mt-2 text-sm leading-6 text-slate-600">{selected.detail}</p></div><div className="mt-4 flex items-center gap-3 text-xs text-slate-500"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600"><Camera size={16} /></div><div><div className="font-bold text-slate-700">{selected.photo ? 'Photo evidence available' : 'No photo evidence'}</div><div className="text-[11px] text-slate-400">Review before arrival if needed</div></div></div><div className="mt-6 flex gap-2"><button data-testid="button-close-job" onClick={() => setSelected(null)} className="flex-1 rounded-xl border border-slate-200 py-3 text-xs font-bold text-slate-600">Keep open</button><button data-testid="button-mark-resolved" onClick={complete} className="flex-1 rounded-xl bg-[#17a987] py-3 text-xs font-bold text-white hover:bg-[#128c73]">Mark resolved <Check size={14} className="ml-1 inline" /></button></div></div></div>}
  </div>;
}
"""

content = re.sub(r'function TechnicianDashboard.*?(?=\nfunction Dashboard)', tech_replacement, content, flags=re.DOTALL)

# 6. Fix Dashboard and Router
dashboard_replacement = """
function Dashboard({ role, setRole, onSignOut }: { role: Role; setRole: (r: Role) => void; onSignOut: () => void }) {
  return <Shell role={role} setRole={setRole} onSignOut={onSignOut}>{role === 'admin' ? <AdminDashboard role={role} setRole={setRole} /> : role === 'tenant' ? <TenantDashboard role={role} setRole={setRole} /> : <TechnicianDashboard role={role} setRole={setRole} />}</Shell>;
}

function Router() {
  const [role, setRole] = useState<Role>('admin');
  const [entered, setEntered] = useState(true);
  return <Switch><Route path="/">{entered ? <Dashboard role={role} setRole={setRole} onSignOut={() => setEntered(false)} /> : <Entry onEnter={(r) => { setRole(r); setEntered(true); }} />}</Route><Route component={NotFound} /></Switch>;
}
"""
content = re.sub(r'function Dashboard.*?(?=\nfunction RoutedErrorBoundary)', dashboard_replacement, content, flags=re.DOTALL)

with open('apps/property-inspection-registry/src/App.tsx', 'w') as f:
    f.write(content)


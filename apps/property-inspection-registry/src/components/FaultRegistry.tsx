import { useTickets, useUpdateTicket } from '@/hooks/use-tickets';
import { useState } from 'react';
import { Search, Filter, Wrench, Zap, AlertTriangle, Check, ArrowRight } from 'lucide-react';
import { StatusBadge, UrgencyBadge } from '../App';

export function FaultRegistry({ role, user }: { role?: string; user?: any }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: updateTicket } = useUpdateTicket();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  
  if (isLoading) return <div className="p-8 text-slate-500">Loading registry...</div>;
  
  const myTickets = tickets.filter((t: any) => role !== 'admin' || t.building === user?.building);
  const visible = myTickets.filter((t: any) => (filter === 'All' || t.status === filter) && `${t.ticketId} ${t.unit} ${t.type}`.toLowerCase().includes(query.toLowerCase()));
  
  const resolve = (id: string) => updateTicket({ id, data: { status: 'Resolved' } });
  const updateStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Pending' ? 'In progress' : 'Pending';
    updateTicket({ id, data: { status: nextStatus } });
  };
  const escalate = (id: string, currentUrg: string) => {
    updateTicket({ id, data: { urgency: currentUrg === 'Critical' ? 'High' : 'Critical' } });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#18436e]">Fault Registry</h1>
          <p className="mt-1 text-sm text-slate-500">Manage and track all reported faults across the estate.</p>
        </div>
      </div>
      
      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-3 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ticket, unit, fault..." className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-cyan-400" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 outline-none">
            <option>All</option>
            <option>Pending</option>
            <option>In progress</option>
            <option>Resolved</option>
          </select>
        </div>
        
        <div className="scrollbar-thin overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="border-b border-slate-100 text-[10px] uppercase tracking-[.12em] text-slate-400">
              <tr>
                <th className="px-5 py-3 font-bold">Fault</th>
                <th className="px-3 py-3 font-bold">Location</th>
                <th className="px-3 py-3 font-bold">Priority</th>
                <th className="px-3 py-3 font-bold">Status</th>
                <th className="px-5 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((t: any) => (
                <tr key={t.ticketId} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${t.type === 'Water leak' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
                        {t.type === 'Water leak' ? <Zap size={15} /> : <Wrench size={15} />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-700">{t.type}</div>
                        <div className="mt-0.5 font-mono text-xs text-slate-400">{t.ticketId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4">
                    <div className="text-sm font-semibold text-slate-600">Unit {t.unit}</div>
                    <div className="text-xs text-slate-400">{t.building}</div>
                  </td>
                  <td className="px-3 py-4">
                    <UrgencyBadge urgency={t.urgency} />
                  </td>
                  <td className="px-3 py-4">
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => updateStatus(t.ticketId, t.status)} title="Toggle In Progress" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-cyan-300 hover:text-[#1599ab]">
                        <ArrowRight size={14} />
                      </button>
                      <button onClick={() => escalate(t.ticketId, t.urgency)} title="Escalate ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-red-200 hover:text-red-600">
                        <AlertTriangle size={13} />
                      </button>
                      {t.status !== 'Resolved' && (
                        <button onClick={() => resolve(t.ticketId)} title="Close ticket" className="rounded-lg border border-slate-200 px-2 py-1.5 text-[10px] font-bold text-slate-500 hover:border-emerald-200 hover:text-emerald-600">
                          <Check size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && (
            <div className="p-10 text-center text-sm text-slate-400">
              No faults match this view.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

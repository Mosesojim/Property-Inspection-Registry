import { ClipboardCheck } from 'lucide-react';

export function Inspections({ role, user }: { role?: string; user?: any }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#18436e]">Inspections</h1>
          <p className="mt-1 text-sm text-slate-500">Scheduled property and safety checks.</p>
        </div>
      </div>
      
      <div className="flex h-[40vh] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <ClipboardCheck size={24} />
        </div>
        <h2 className="mt-5 font-display text-xl font-bold text-slate-700">No scheduled inspections</h2>
        <p className="mt-2 text-sm text-slate-500">There are no upcoming inspections for your properties.</p>
      </div>
    </div>
  );
}

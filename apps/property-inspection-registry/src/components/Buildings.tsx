import { Building2 } from 'lucide-react';

export function Buildings({ user }: { user?: any }) {
  const defaultBuildings = [
    { name: 'North Quay Estate', units: 120, status: 'Operational' },
    { name: 'East Tower', units: 148, status: 'Operational' },
    { name: 'South View', units: 85, status: 'Maintenance active' },
    { name: 'West Block', units: 65, status: 'Operational' },
  ];

  const buildings = [...defaultBuildings];
  if (user?.building && !buildings.find(b => b.name === user.building)) {
    buildings.unshift({ name: user.building, units: 1, status: 'Operational' });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#18436e]">Buildings</h1>
          <p className="mt-1 text-sm text-slate-500">Manage properties and their corresponding units.</p>
        </div>
      </div>
      
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {buildings.map(b => (
          <div key={b.name} className="glass-card flex flex-col items-center justify-center rounded-2xl p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Building2 size={20} />
            </div>
            <div className="mt-4 font-bold text-slate-700">{b.name}</div>
            <div className="mt-1 text-xs text-slate-500">{b.units} units</div>
            <div className={`mt-3 rounded-full px-2 py-0.5 text-[10px] font-bold ${b.status === 'Operational' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
              {b.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

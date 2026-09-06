import { useState } from 'react';
import { getSupabase } from '@/lib/supabase';

export function Profile({ user, onUpdate }: { user: any; onUpdate: (user: any) => void }) {
  const [name, setName] = useState(user?.name || '');
  const [building, setBuilding] = useState(user?.building || '');
  const [room, setRoom] = useState(user?.room || '');
  const [isLoading, setIsLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const supabase = getSupabase();
      if (user?.id) {
        const { error } = await supabase.from('profiles').update({ name, building, room }).eq('id', user.id);
        if (error) throw error;
      }
      onUpdate({ name, building, room });
      setMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err: any) {
      setMsg({ type: 'error', text: err.message || 'Error updating profile.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#18436e]">Profile Settings</h1>
          <p className="mt-1 text-sm text-slate-500">Update your personal and property information.</p>
        </div>
      </div>
      
      <div className="glass-card overflow-hidden rounded-2xl p-6">
        {msg.text && (
          <div className={`mb-6 rounded-lg p-3 text-sm border ${msg.type === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
            {msg.text}
          </div>
        )}
        
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-600">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600">Building / Estate</label>
              <input value={building} onChange={e => setBuilding(e.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600">Room / Unit</label>
              <input value={room} onChange={e => setRoom(e.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100" />
            </div>
          </div>
          
          <div className="pt-2">
            <button disabled={isLoading} className="rounded-xl bg-[#18436e] px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-900/10 hover:bg-[#123859] disabled:opacity-70">
              {isLoading ? 'Saving changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

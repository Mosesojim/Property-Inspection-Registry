function SuperAdminDashboard() {
  const [email, setEmail] = useState('');
  const [building, setBuilding] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [admins, setAdmins] = useState<any[]>([]);

  const fetchAdmins = async () => {
    const supabase = getSupabase();
    const { data } = await supabase.from('profiles').select('*').eq('role', 'admin').order('created_at', { ascending: false });
    if (data) setAdmins(data);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-[-.045em] text-[#18436e] sm:text-4xl">Platform Operations</h1>
          <p className="mt-2 text-sm text-slate-500">View registered estate administrators.</p>
        </div>
      </div>
      
      <div className="grid gap-5">
        <section className="glass-card flex flex-col rounded-2xl p-0 overflow-hidden">
          <div className="border-b border-slate-100 p-6">
            <h2 className="font-display text-base font-bold text-[#18436e]">Estate Admins Directory</h2>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Building/Estate</th>
                  <th className="px-6 py-3 text-right">Joined On</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {admins.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50/50 transition">
                    <td className="px-6 py-4 font-medium text-slate-700">{a.name}</td>
                    <td className="px-6 py-4 text-slate-500">{a.email}</td>
                    <td className="px-6 py-4 text-slate-500">{a.building}</td>
                    <td className="px-6 py-4 text-right text-xs text-slate-400">{new Date(a.created_at || Date.now()).toLocaleDateString()}</td>
                  </tr>
                ))}
                {admins.length === 0 && (
                  <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500">No estate admins registered yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

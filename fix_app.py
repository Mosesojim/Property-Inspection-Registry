import re

with open('apps/property-inspection-registry/src/App.tsx', 'r') as f:
    content = f.read()

# Remove initialTickets definition
content = re.sub(r'const initialTickets: Ticket\[\] = \[.*?\];', '', content, flags=re.DOTALL)

# Add hooks imports
import_hook = "import { useTickets, useUpdateTicket, useCreateTicket } from '@/hooks/use-tickets';\n"
content = import_hook + content

# Replace setTickets logic in AdminDashboard
admin_replace = """
function AdminDashboard({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const { data: tickets = [], isLoading } = useTickets();
  const { mutate: updateTicket } = useUpdateTicket();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  
  if (isLoading) return <div className="p-8">Loading dashboard...</div>;
  
  const visible = tickets.filter((t: any) => (filter === 'All' || t.status === filter) && `${t.ticketId} ${t.unit} ${t.type}`.toLowerCase().includes(query.toLowerCase()));
  const resolve = (id: string) => { updateTicket({ id, data: { status: 'Resolved' }}); setToast(`${id} marked resolved`); setTimeout(() => setToast(''), 2200); };
  const reroute = (id: string, currentTech: string) => { updateTicket({ id, data: { technician: currentTech === 'Marcus Reed' ? 'Aisha Cole' : 'Marcus Reed', status: 'Routed' }}); setToast(`${id} re-routed to the next available technician`); setTimeout(() => setToast(''), 2200); };
  const escalate = (id: string, currentUrgency: string) => { updateTicket({ id, data: { urgency: currentUrgency === 'Critical' ? 'High' : 'Critical' }}); setToast(`${id} escalation flag updated`); setTimeout(() => setToast(''), 2200); };

"""
content = re.sub(r'function AdminDashboard\(\{ tickets, setTickets, setRole \}: \{ tickets: Ticket\[\]; setTickets: \(t: Ticket\[\]\) => void; setRole: \(r: Role\) => void \}\) \{.*?(?=  return <div)', admin_replace.strip() + '\n', content, flags=re.DOTALL)

content = content.replace('reroute(t.id)', 'reroute(t.ticketId, t.technician)')
content = content.replace('escalate(t.id)', 'escalate(t.ticketId, t.urgency)')
content = content.replace('resolve(t.id)', 'resolve(t.ticketId)')
content = content.replace('t.id}', 't.ticketId}')
content = content.replace('t.id', 't.ticketId')

# I will just write a python script to replace the components fully because regex is tricky

-- Supabase Schema for Property Inspection Registry

-- Create Tickets table
CREATE TABLE IF NOT EXISTS public.tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_id TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL,
  unit TEXT NOT NULL,
  building TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'In Progress',
  urgency TEXT NOT NULL DEFAULT 'Normal',
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access to all users
CREATE POLICY "Allow read access for all" ON public.tickets
  FOR SELECT USING (true);

-- Create policy to allow insert access for all users (for demo purposes)
CREATE POLICY "Allow insert access for all" ON public.tickets
  FOR INSERT WITH CHECK (true);

-- Create policy to allow update access for all users (for demo purposes)
CREATE POLICY "Allow update access for all" ON public.tickets
  FOR UPDATE USING (true);

-- Insert mock data
INSERT INTO public.tickets (ticket_id, type, unit, building, status, urgency, description)
VALUES 
  ('FLT-9284', 'Water leak', '4B', 'North Quay', 'In Progress', 'High', 'Water leaking from the ceiling in the bathroom.'),
  ('FLT-9281', 'Electrical', '12A', 'East Tower', 'Scheduled', 'Normal', 'Power outlet in the kitchen is not working.'),
  ('FLT-9279', 'Appliance', '8C', 'South View', 'Resolved', 'Low', 'Dishwasher is making a strange noise.')
ON CONFLICT (ticket_id) DO NOTHING;

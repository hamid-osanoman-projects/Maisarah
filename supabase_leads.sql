-- RUN THIS IN SUPABASE SQL EDITOR TO ENABLE PUBLIC REGISTRATIONS
-- Location: Supabase SQL Editor

CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  service_type TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Admins can manage everything in leads
CREATE POLICY "Admins can manage leads" ON leads 
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Public can create leads (Incoming registrations)
CREATE POLICY "Public can create leads" ON leads 
  FOR INSERT WITH CHECK (true);

-- SUPABASE DATABASE SCHEMA FOR MAISARAH PLATFORM
-- Location: Supabase SQL Editor

-- 1. Create Profiles table (Extends Auth.Users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  company_name TEXT,
  role TEXT DEFAULT 'client' CHECK (role IN ('admin', 'client')),
  phone_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Projects table (Tracking Work Progress)
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- e.g., 'External Audit', 'VAT Consultancy'
  status TEXT DEFAULT 'Awaiting Documents',
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  last_update TIMESTAMPTZ DEFAULT NOW(),
  assigned_admin UUID REFERENCES profiles(id)
);

-- 3. Create Documents table (Reports, Invoices, Certificates)
CREATE TABLE documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size TEXT,
  category TEXT DEFAULT 'Report', -- e.g., 'Report', 'Invoice', 'Audit'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Invoices table (Payments)
CREATE TABLE invoices (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  amount DECIMAL(10, 3) NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'Unpaid' CHECK (status IN ('Unpaid', 'Paid', 'Cancelled')),
  payment_link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies

-- Profiles: Users can view their own profile, Admins can view all
CREATE POLICY "Users can view own profile" ON profiles 
  FOR SELECT USING (auth.uid() = id);

-- Projects: Clients view their own, Admins view all
CREATE POLICY "Clients can view own projects" ON projects 
  FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Admins can manage projects" ON projects 
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Documents: Same logic as projects
CREATE POLICY "Clients can view own documents" ON documents 
  FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Admins can manage documents" ON documents 
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Invoices: Same logic
CREATE POLICY "Clients can view own invoices" ON invoices 
  FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Admins can manage invoices" ON invoices 
  FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

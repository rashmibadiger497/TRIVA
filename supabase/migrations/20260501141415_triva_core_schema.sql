
/*
  # TRIVA Core Schema

  ## Overview
  Full schema for India's Intelligent Maternal & Child Survival Network.

  ## Tables Created
  1. `mothers_profile` - Mother/caregiver profiles with pregnancy stage, LMP, EDD
  2. `child_profile` - Child profiles linked to mothers, with DOB and health status
  3. `pregnancy_timeline` - ANC visits, IFA, BP, hemoglobin, tetanus tracking
  4. `immunization_schedule` - National Immunization Schedule records per child
  5. `symptoms_logs` - Symptom submissions with AI triage results
  6. `scheme_eligibility` - Scheme enrollment and benefit tracking
  7. `healthcare_facilities` - PHC, CHC, hospitals, anganwadis with geolocation
  8. `asha_worker_registry` - ASHA/ANM worker profiles and jurisdiction data
  9. `assigned_households` - Mapping of ASHA workers to mothers/families
  10. `ai_chat_logs` - TRIVA Sakhi conversation history
  11. `emergency_alerts` - Red flag alerts and escalations

  ## Security
  - RLS enabled on all tables
  - Authenticated users can only access their own data
  - ASHA workers can view their assigned households
*/

-- Mothers Profile
CREATE TABLE IF NOT EXISTS mothers_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  full_name text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  state text DEFAULT '',
  district text DEFAULT '',
  pincode text DEFAULT '',
  language text DEFAULT 'hindi',
  lmp_date date,
  edd date,
  stage text DEFAULT 'pregnancy' CHECK (stage IN ('preconception','pregnancy','newborn','infant','under5')),
  age integer DEFAULT 0,
  gravida integer DEFAULT 1,
  para integer DEFAULT 0,
  high_risk boolean DEFAULT false,
  risk_factors text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE mothers_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Mothers can read own profile"
  ON mothers_profile FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Mothers can insert own profile"
  ON mothers_profile FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Mothers can update own profile"
  ON mothers_profile FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Child Profile
CREATE TABLE IF NOT EXISTS child_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mother_id uuid REFERENCES mothers_profile(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  full_name text NOT NULL DEFAULT '',
  date_of_birth date,
  gender text DEFAULT 'unknown' CHECK (gender IN ('male','female','unknown')),
  birth_weight_kg numeric(4,2),
  is_breastfed boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE child_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own children"
  ON child_profile FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own children"
  ON child_profile FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own children"
  ON child_profile FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Pregnancy Timeline (ANC)
CREATE TABLE IF NOT EXISTS pregnancy_timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mother_id uuid REFERENCES mothers_profile(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('anc_visit','ifa_dose','bp_check','hemoglobin_check','tetanus','ultrasound','other')),
  event_label text NOT NULL DEFAULT '',
  scheduled_date date NOT NULL,
  completed_date date,
  status text DEFAULT 'upcoming' CHECK (status IN ('upcoming','completed','missed','overdue')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pregnancy_timeline ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own timeline"
  ON pregnancy_timeline FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own timeline"
  ON pregnancy_timeline FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own timeline"
  ON pregnancy_timeline FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Immunization Schedule
CREATE TABLE IF NOT EXISTS immunization_schedule (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id uuid REFERENCES child_profile(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  vaccine_name text NOT NULL,
  dose_number integer DEFAULT 1,
  scheduled_age_days integer NOT NULL,
  scheduled_date date,
  administered_date date,
  status text DEFAULT 'upcoming' CHECK (status IN ('upcoming','completed','missed','overdue')),
  administered_at text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE immunization_schedule ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own immunizations"
  ON immunization_schedule FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own immunizations"
  ON immunization_schedule FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own immunizations"
  ON immunization_schedule FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Symptoms Logs
CREATE TABLE IF NOT EXISTS symptoms_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  mother_id uuid REFERENCES mothers_profile(id) ON DELETE SET NULL,
  symptoms text[] NOT NULL DEFAULT '{}',
  description text DEFAULT '',
  ai_classification text DEFAULT 'normal' CHECK (ai_classification IN ('normal','monitor','urgent','emergency')),
  ai_response text DEFAULT '',
  is_red_flag boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE symptoms_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own symptom logs"
  ON symptoms_logs FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own symptom logs"
  ON symptoms_logs FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Healthcare Facilities
CREATE TABLE IF NOT EXISTS healthcare_facilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  facility_type text NOT NULL CHECK (facility_type IN ('PHC','CHC','district_hospital','anganwadi','vaccination_center','private_hospital')),
  address text DEFAULT '',
  state text DEFAULT '',
  district text DEFAULT '',
  pincode text DEFAULT '',
  phone text DEFAULT '',
  latitude numeric(10,7),
  longitude numeric(10,7),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE healthcare_facilities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone authenticated can view facilities"
  ON healthcare_facilities FOR SELECT TO authenticated
  USING (true);

-- ASHA Worker Registry
CREATE TABLE IF NOT EXISTS asha_worker_registry (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  full_name text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  worker_type text DEFAULT 'asha' CHECK (worker_type IN ('asha','anm','supervisor')),
  state text DEFAULT '',
  district text DEFAULT '',
  block text DEFAULT '',
  village text DEFAULT '',
  pincode text DEFAULT '',
  assigned_households_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE asha_worker_registry ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Workers can read own registry"
  ON asha_worker_registry FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Workers can insert own registry"
  ON asha_worker_registry FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Workers can update own registry"
  ON asha_worker_registry FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Assigned Households
CREATE TABLE IF NOT EXISTS assigned_households (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asha_worker_id uuid REFERENCES asha_worker_registry(id) ON DELETE CASCADE NOT NULL,
  mother_id uuid REFERENCES mothers_profile(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active','inactive','transferred')),
  last_visit_date date,
  next_visit_date date,
  priority text DEFAULT 'normal' CHECK (priority IN ('normal','high','critical')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE assigned_households ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ASHA workers can read own assigned households"
  ON assigned_households FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM asha_worker_registry
      WHERE asha_worker_registry.id = assigned_households.asha_worker_id
      AND asha_worker_registry.user_id = auth.uid()
    )
  );

-- AI Chat Logs
CREATE TABLE IF NOT EXISTS ai_chat_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  session_id uuid DEFAULT gen_random_uuid(),
  role text NOT NULL CHECK (role IN ('user','assistant')),
  message text NOT NULL,
  language text DEFAULT 'english',
  is_emergency boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_chat_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own chat logs"
  ON ai_chat_logs FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat logs"
  ON ai_chat_logs FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Emergency Alerts
CREATE TABLE IF NOT EXISTS emergency_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  mother_id uuid REFERENCES mothers_profile(id) ON DELETE SET NULL,
  alert_type text NOT NULL,
  description text DEFAULT '',
  severity text DEFAULT 'medium' CHECK (severity IN ('low','medium','high','critical')),
  is_resolved boolean DEFAULT false,
  resolved_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE emergency_alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own alerts"
  ON emergency_alerts FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alerts"
  ON emergency_alerts FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts"
  ON emergency_alerts FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Insert sample healthcare facilities
INSERT INTO healthcare_facilities (name, facility_type, address, state, district, pincode, phone, latitude, longitude)
VALUES
  ('Safdarjung Hospital', 'district_hospital', 'Ansari Nagar West, New Delhi', 'Delhi', 'South West Delhi', '110029', '011-26707444', 28.5682, 77.2070),
  ('Kalawati Saran Children Hospital', 'district_hospital', 'Bangla Sahib Marg, New Delhi', 'Delhi', 'Central Delhi', '110001', '011-23366080', 28.6341, 77.2083),
  ('Primary Health Centre Mehrauli', 'PHC', 'Mehrauli, New Delhi', 'Delhi', 'South Delhi', '110030', '011-26641234', 28.5214, 77.1855),
  ('Community Health Centre Dwarka', 'CHC', 'Sector 10, Dwarka, New Delhi', 'Delhi', 'South West Delhi', '110075', '011-25082345', 28.5823, 77.0462),
  ('Anganwadi Centre Lajpat Nagar', 'anganwadi', 'Block C, Lajpat Nagar II', 'Delhi', 'South Delhi', '110024', '011-29812222', 28.5688, 77.2359)
ON CONFLICT DO NOTHING;

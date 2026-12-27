export type Stage = 'preconception' | 'pregnancy' | 'newborn' | 'infant';

export interface AshaWorker {
  id: string;
  name: string;
  phone: string | null;
  village: string | null;
  district: string | null;
  state: string | null;
}

export interface Mother {
  id: string;
  name: string;
  phone: string | null;
  village: string | null;
  district: string | null;
  state: string | null;
  pincode: string | null;
  stage: Stage;
  lmp_date: string | null;
  edd_date: string | null;
  child_dob: string | null;
  child_name: string | null;
  high_risk: boolean;
  risk_notes: string | null;
  asha_id: string | null;
}

export interface VaccineDose {
  id: string;
  mother_id: string;
  vaccine_code: string;
  completed_date: string;
}

export interface AncVisit {
  id: string;
  mother_id: string;
  visit_number: number;
  completed_date: string;
  weight_kg: number | null;
  bp_sys: number | null;
  bp_dia: number | null;
  hemoglobin: number | null;
  notes: string | null;
}

export interface SymptomLog {
  id: string;
  mother_id: string;
  symptoms: string;
  is_red_flag: boolean;
  created_at: string;
}

export interface SchemeEnrollment {
  id: string;
  mother_id: string;
  scheme_code: string;
  status: 'enrolled' | 'pending' | 'not_enrolled';
}

export interface EmergencyAlert {
  id: string;
  mother_id: string | null;
  alert_type: string;
  message: string;
  status: 'open' | 'acknowledged' | 'resolved';
  created_at: string;
}

export interface ChatLog {
  id: string;
  mother_id: string | null;
  role: 'user' | 'assistant';
  message: string;
  created_at: string;
}

export interface Facility {
  id: string;
  name: string;
  type: 'PHC' | 'CHC' | 'District Hospital' | 'Anganwadi' | 'Vaccination Center';
  address: string | null;
  village: string | null;
  district: string | null;
  pincode: string | null;
  phone: string | null;
}

export interface Scheme {
  id: string;
  code: string;
  name: string;
  category: string | null;
  benefit: string | null;
  eligibility: string | null;
  documents: string | null;
  how_to_apply: string | null;
  department: string | null;
  source: string | null;
}

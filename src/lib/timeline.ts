// National Immunization Schedule (MoHFW) + WHO ANC visit model.
// Timelines are generated deterministically from anchors (LMP / EDD / child DOB).

import type { Stage, VaccineDose } from './types';

export const DAY = 24 * 60 * 60 * 1000;

export function today(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function parseDate(s: string | null | undefined): Date | null {
  if (!s) return null;
  const d = new Date(s + 'T00:00:00');
  return isNaN(d.getTime()) ? null : d;
}

export function fmtDate(d: Date | string | null | undefined): string {
  const dd = typeof d === 'string' ? parseDate(d) : d;
  if (!dd) return '—';
  return dd.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function daysUntil(d: Date | string): number {
  const target = typeof d === 'string' ? parseDate(d) : d;
  if (!target) return 0;
  return Math.round((target.getTime() - today().getTime()) / DAY);
}

export function weeksPregnant(lmp: string | null): number | null {
  const d = parseDate(lmp);
  if (!d) return null;
  return Math.max(0, Math.floor((today().getTime() - d.getTime()) / (DAY * 7)));
}

export function childAgeDays(dob: string | null): number | null {
  const d = parseDate(dob);
  if (!d) return null;
  return Math.max(0, daysUntil(d) * -1);
}

export function childAgeLabel(dob: string | null): string {
  const days = childAgeDays(dob);
  if (days === null) return '—';
  if (days < 28) return `${days} day${days === 1 ? '' : 's'} old`;
  const months = Math.floor(days / 30.44);
  if (months < 24) return `${months} month${months === 1 ? '' : 's'} old`;
  return `${Math.floor(days / 365.25)} yr old`;
}

export function addDays(base: Date, n: number): Date {
  return new Date(base.getTime() + n * DAY);
}

// ------------------------------------------------------------------
// Immunization schedule — India National Immunization Schedule (child)
// anchor = child date of birth. code is stable for completion tracking.
// ------------------------------------------------------------------
export interface VaccineItem {
  code: string;
  name: string;
  offsetDays: number; // from birth
  desc: string;
}

export const IMMUNIZATION_SCHEDULE: VaccineItem[] = [
  { code: 'BCG', name: 'BCG', offsetDays: 0, desc: 'Tuberculosis — given at birth' },
  { code: 'HEPB0', name: 'Hepatitis B (Birth)', offsetDays: 0, desc: 'Birth dose' },
  { code: 'OPV0', name: 'OPV-0', offsetDays: 0, desc: 'Polio — birth dose' },
  { code: 'OPV1', name: 'OPV-1', offsetDays: 42, desc: 'Polio — 6 weeks' },
  { code: 'PENTA1', name: 'Pentavalent-1 (DPT+HepB+Hib)', offsetDays: 42, desc: '6 weeks' },
  { code: 'ROTA1', name: 'Rotavirus-1', offsetDays: 42, desc: '6 weeks' },
  { code: 'PCV1', name: 'PCV-1', offsetDays: 42, desc: 'Pneumococcal — 6 weeks' },
  { code: 'IPV1', name: 'IPV-1', offsetDays: 42, desc: 'Polio (injectable) — 6 weeks' },
  { code: 'OPV2', name: 'OPV-2', offsetDays: 70, desc: 'Polio — 10 weeks' },
  { code: 'PENTA2', name: 'Pentavalent-2', offsetDays: 70, desc: '10 weeks' },
  { code: 'ROTA2', name: 'Rotavirus-2', offsetDays: 70, desc: '10 weeks' },
  { code: 'PCV2', name: 'PCV-2', offsetDays: 70, desc: '10 weeks' },
  { code: 'OPV3', name: 'OPV-3', offsetDays: 98, desc: 'Polio — 14 weeks' },
  { code: 'PENTA3', name: 'Pentavalent-3', offsetDays: 98, desc: '14 weeks' },
  { code: 'ROTA3', name: 'Rotavirus-3', offsetDays: 98, desc: '14 weeks' },
  { code: 'PCV3', name: 'PCV-3', offsetDays: 98, desc: '14 weeks' },
  { code: 'IPV2', name: 'IPV-2', offsetDays: 98, desc: '14 weeks' },
  { code: 'MCV1', name: 'MR-1 (Measles-Rubella)', offsetDays: 273, desc: '9 months' },
  { code: 'JE1', name: 'JE-1', offsetDays: 273, desc: 'Japanese Encephalitis — 9 months' },
  { code: 'VITAMINA', name: 'Vitamin A (1st dose)', offsetDays: 273, desc: '9 months' },
  { code: 'DPTB1', name: 'DPT Booster-1', offsetDays: 547, desc: '16–18 months' },
  { code: 'MCVB1', name: 'MR-2', offsetDays: 547, desc: '16–18 months' },
  { code: 'JE2', name: 'JE-2', offsetDays: 547, desc: '16–18 months' },
  { code: 'VITAMINB', name: 'Vitamin A (booster)', offsetDays: 547, desc: '16–18 months' },
];

export interface TimelineItem {
  code: string;
  name: string;
  desc: string;
  due: Date;
  status: 'completed' | 'due' | 'overdue' | 'upcoming';
}

export function buildImmunizationTimeline(
  childDob: string | null,
  completed: VaccineDose[]
): TimelineItem[] {
  const dob = parseDate(childDob);
  if (!dob) return [];
  const doneMap = new Map(completed.map((c) => [c.vaccine_code, c.completed_date]));
  return IMMUNIZATION_SCHEDULE.map((v) => {
    const due = addDays(dob, v.offsetDays);
    const completedDate = doneMap.get(v.code);
    let status: TimelineItem['status'];
    if (completedDate) status = 'completed';
    else if (daysUntil(due) < 0) status = 'overdue';
    else if (daysUntil(due) <= 7) status = 'due';
    else status = 'upcoming';
    return { code: v.code, name: v.name, desc: v.desc, due, status };
  });
}

// ------------------------------------------------------------------
// ANC schedule — WHO model (8 contacts) + Td + IFA windows
// anchor = LMP. Td1 at 13w, Td2 at 29w (approx of MoHFW schedule)
// ------------------------------------------------------------------
export interface AncItem {
  code: string;
  name: string;
  week: number; // gestational week
  desc: string;
  due: Date;
  status: TimelineItem['status'];
  visitNumber?: number;
}

export const ANC_TEMPLATE: AncItem[] = [
  { code: 'ANC1', name: 'ANC Visit 1 (registration)', week: 12, desc: 'Registration, blood tests, BP, hemoglobin', visitNumber: 1 },
  { code: 'TD1', name: 'Td-1 Tetanus Injection', week: 13, desc: 'Tetanus toxoid dose 1' },
  { code: 'ANC2', name: 'ANC Visit 2', week: 20, desc: 'BP, weight, hemoglobin, fetal growth', visitNumber: 2 },
  { code: 'USG', name: 'Ultrasound Window (18–22 wks)', week: 21, desc: 'Anomaly scan' },
  { code: 'ANC3', name: 'ANC Visit 3', week: 26, desc: 'BP, weight, anemia check', visitNumber: 3 },
  { code: 'TD2', name: 'Td-2 Tetanus Injection', week: 29, desc: 'Tetanus toxoid dose 2' },
  { code: 'ANC4', name: 'ANC Visit 4', week: 31, desc: 'BP, hemoglobin, fetal movement', visitNumber: 4 },
  { code: 'ANC5', name: 'ANC Visit 5', week: 34, desc: 'BP, weight, presentation check', visitNumber: 5 },
  { code: 'ANC6', name: 'ANC Visit 6', week: 36, desc: 'BP, hemoglobin, delivery planning', visitNumber: 6 },
  { code: 'ANC7', name: 'ANC Visit 7', week: 38, desc: 'BP, fetal monitoring', visitNumber: 7 },
  { code: 'ANC8', name: 'ANC Visit 8', week: 40, desc: 'Final assessment before delivery', visitNumber: 8 },
];

export function buildAncTimeline(lmp: string | null, visits: { visit_number: number }[]): AncItem[] {
  const lmpDate = parseDate(lmp);
  if (!lmpDate) return [];
  const done = new Set(visits.map((v) => v.visit_number));
  return ANC_TEMPLATE.map((a) => {
    const due = addDays(lmpDate, a.week * 7);
    let status: TimelineItem['status'];
    if (a.visitNumber && done.has(a.visitNumber)) status = 'completed';
    else if (daysUntil(due) < 0) status = 'overdue';
    else if (daysUntil(due) <= 7) status = 'due';
    else status = 'upcoming';
    return { ...a, due, status };
  });
}

export function stageOf(m: { stage: Stage; lmp_date: string | null; edd_date: string | null; child_dob: string | null }): Stage {
  return m.stage;
}

export function nextAction(m: {
  stage: Stage;
  lmp_date: string | null;
  edd_date: string | null;
  child_dob: string | null;
}, immunization: TimelineItem[], anc: AncItem[]): { title: string; detail: string; urgency: 'critical' | 'warning' | 'info' } {
  const overdueVax = immunization.find((i) => i.status === 'overdue');
  if (overdueVax) return { title: `${overdueVax.name} is OVERDUE`, detail: `Was due ${fmtDate(overdueVax.due)} — visit nearest Vaccination Center today.`, urgency: 'critical' };
  const dueVax = immunization.find((i) => i.status === 'due');
  if (dueVax) return { title: `${dueVax.name} due ${daysUntil(dueVax.due) === 0 ? 'today' : fmtDate(dueVax.due)}`, detail: dueVax.desc, urgency: 'warning' };
  const overdueAnc = anc.find((a) => a.status === 'overdue');
  if (overdueAnc) return { title: `${overdueAnc.name} is OVERDUE`, detail: `Was due ${fmtDate(overdueAnc.due)} — book at PHC/CHC now.`, urgency: 'critical' };
  const dueAnc = anc.find((a) => a.status === 'due');
  if (dueAnc) return { title: `${dueAnc.name} due ${daysUntil(dueAnc.due) === 0 ? 'today' : fmtDate(dueAnc.due)}`, detail: dueAnc.desc, urgency: 'warning' };
  const upcoming = immunization.find((i) => i.status === 'upcoming') ?? anc.find((a) => a.status === 'upcoming');
  if (upcoming) return { title: `Up next: ${(upcoming as TimelineItem).name ?? upcoming.name}`, detail: `Scheduled for ${fmtDate((upcoming as TimelineItem).due ?? (upcoming as AncItem).due)}`, urgency: 'info' };
  if (m.stage === 'pregnancy') return { title: 'All antenatal milestones on track', detail: 'Keep taking IFA tablets daily and watch for danger signs.', urgency: 'info' };
  return { title: 'Everything on track', detail: 'All scheduled care is complete for now.', urgency: 'info' };
}

export function compliancePercent(items: TimelineItem[]): number {
  if (items.length === 0) return 0;
  const done = items.filter((i) => i.status === 'completed').length;
  return Math.round((done / items.length) * 100);
}

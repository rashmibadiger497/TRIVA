// TRIVA Sakhi — Retrieval-Augmented answer engine.
// Curated knowledge vault (MoHFW / WHO / UNICEF sourced snippets) + keyword retrieval
// + deterministic emergency red-flag triage. Runs fully client-side for offline resilience.

export interface VaultDoc {
  id: string;
  title: string;
  source: string;
  tags: string[];
  text: string;
}

export const KNOWLEDGE_VAULT: VaultDoc[] = [
  // ---- Emergency red flags (WHO / MoHFW) ----
  {
    id: 'rf-bleeding', title: 'Postpartum / pregnancy bleeding', source: 'WHO IMNCI · MoHFW Guidance',
    tags: ['bleeding', 'blood', 'hemorrhage', 'pph', 'spotting'],
    text: 'Bleeding during pregnancy or after delivery is an EMERGENCY. Any heavy bleeding, or any bleeding with clots, dizziness or fainting in pregnancy or after birth needs immediate hospital transfer. Do not wait. Call 108 (free ambulance) or 102 (mother & child transport) and go to the nearest facility. Inform your ASHA worker immediately.',
  },
  {
    id: 'rf-convulsion', title: 'Convulsions / seizures (eclampsia risk)', source: 'WHO IMNCI · MoHFW Guidance',
    tags: ['convulsion', 'seizure', 'fits', 'unconscious', 'eclampsia'],
    text: 'Convulsions in a pregnant woman or new mother are a danger sign of eclampsia — a life-threatening condition. Lay her on her side, do not put anything in her mouth, and rush to hospital. Call 108 immediately. This can happen with high blood pressure and needs emergency magnesium sulfate treatment in hospital.',
  },
  {
    id: 'rf-blurred', title: 'Blurred vision & severe headache (pre-eclampsia)', source: 'MoHFW Guidance',
    tags: ['blurred', 'vision', 'headache', 'swelling', 'preeclampsia', 'bp', 'pressure'],
    text: 'Blurred vision, severe headache, upper abdominal pain, or swelling of face and hands in pregnancy can signal pre-eclampsia (dangerously high blood pressure). This threatens both mother and baby. Get BP checked at the PHC TODAY. If symptoms are severe or came on suddenly, go to hospital now — call 108.',
  },
  {
    id: 'rf-fetal', title: 'Reduced fetal movement', source: 'WHO Antenatal Care Guidelines',
    tags: ['fetal', 'movement', 'kick', 'baby moving', 'not moving'],
    text: 'If the baby in the womb moves less than usual or stops moving, this is a danger sign after 24 weeks of pregnancy. Go to the nearest facility for fetal monitoring today. Do not wait for the next ANC visit. Call 102/108 if transport is needed.',
  },
  {
    id: 'rf-newborn', title: 'Newborn danger signs', source: 'WHO IMNCI Newborn Care',
    tags: ['newborn', 'baby not feeding', 'lethargy', 'cold body', 'yellow', 'jaundice', 'grunting'],
    text: 'Take the baby to hospital IMMEDIATELY (call 108) if the baby: does not feed or stops feeding, is drowsy or limp, has fast or difficult breathing with chest in-drawing or grunting, has fever (37.5°C+ / feels hot) or is cold to touch, has yellow palms/soles within 24h of birth, has convulsions, or passes blood in stool. Do not give home remedies — newborns can deteriorate within hours.',
  },
  {
    id: 'rf-fever', title: 'Fever after vaccination or in infancy', source: 'MoHFW Immunization Handbook',
    tags: ['fever', 'vaccine fever', 'after vaccine', 'temperature'],
    text: 'Mild fever for 1–2 days after vaccination is common. Give extra breastfeeding/pfeeds, keep the child lightly dressed, and give paracetamol at weight-appropriate dose as advised at the vaccine session. HOWEVER, go to a doctor NOW if: fever is above 39°C, lasts more than 48 hours, the baby is under 2 months old with ANY fever, or there is persistent crying, convulsions, or refusal to feed. Babies under 2 months with fever must always be seen by a doctor the same day.',
  },
  {
    id: 'rf-breathing', title: 'Breathing difficulty (mother or child)', source: 'WHO IMNCI',
    tags: ['breathing', 'breathless', 'chest pain', 'wheezing', 'grunting', 'rapid breathing'],
    text: 'Difficulty breathing is always an emergency. For mothers: sudden breathlessness with chest pain in pregnancy can mean a clot and needs hospital now (108). For children: if breathing is fast (60+/min under 2m, 50+/min 2–12m), with chest in-drawing, grunting, or bluish lips — go to hospital immediately. Count breaths for one full minute while the child is calm.',
  },
  {
    id: 'rf-dehydration', title: 'Diarrhea & dehydration in children', source: 'WHO IMNCI · UNICEF',
    tags: ['diarrhea', 'loose motion', 'dehydration', 'vomit', 'sunken eyes', 'ors'],
    text: 'Continue breastfeeding and give ORS after every loose stool (prepare: 1 sachet in 1 litre clean water, sip over 24h). Danger signs needing hospital NOW: sunken eyes, no tears, very dry mouth, skin pinch goes back slowly, blood in stool, repeated vomiting, or the child is unusually sleepy. Zinc for 14 days helps recovery. Never give sugary drinks instead of ORS.',
  },
  // ---- ANC ----
  {
    id: 'anc-schedule', title: 'ANC visit schedule (8 contacts)', source: 'WHO ANC Model · MoHFW',
    tags: ['anc', 'checkup', 'antenatal', 'visit', 'schedule'],
    text: 'WHO recommends 8 antenatal contacts: first before 12 weeks, then at 20, 26, 30, 34, 36, 38 and 40 weeks. In India, register at the PHC/Anganwadi in the first trimester. Each visit includes BP, weight, hemoglobin and fetal checks. Td-1 around 13 weeks, Td-2 around 29 weeks. 180 IFA tablets + 360 calcium tablets across pregnancy. 4 ANC+ (complete package) is the national target.',
  },
  {
    id: 'anc-nutrition', title: 'Pregnancy nutrition & IFA', source: 'MoHFW · UNICEF',
    tags: ['nutrition', 'iron', 'ifa', 'anemia', 'food', 'diet', 'calcium'],
    text: 'Eat one extra meal daily during pregnancy. Include dal, milk, eggs, green leafy vegetables, seasonal fruits, and whole grains. Take one IFA (iron-folic acid) tablet daily starting from the first trimester — with lemon water or on alternate days if it upsets the stomach; take after food, never on empty stomach. Avoid tea/coffee within 1 hour of IFA as it blocks iron. Take calcium tablets separately from IFA. Deworming tablet once after the first trimester.',
  },
  {
    id: 'anc-danger', title: 'Pregnancy danger signs (memorize these)', source: 'MoHFW Pradhan Mantri Surakshit Matritva',
    tags: ['danger', 'emergency', 'signs', 'when hospital'],
    text: 'Go to hospital immediately for: bleeding, severe headache with blurred vision, convulsions, fever with discharge, watery fluid leaking before term, reduced or no fetal movement, severe abdominal pain, or persistent vomiting. These kill mothers when delayed. Call 108 free ambulance. Keep your blood group and papers ready.',
  },
  // ---- Newborn / infant care ----
  {
    id: 'nb-breastfeed', title: 'Breastfeeding essentials', source: 'UNICEF Infant Feeding',
    tags: ['breastfeed', 'milk', 'latch', 'colostrum', 'formula'],
    text: 'Put the baby to the breast within ONE hour of birth (colostrum is the first vaccine). Exclusive breastfeeding only — no water, honey, ghutti or formula — for the first 6 months. Feed 8–12 times a day, on demand, day and night. Good latch = baby’s mouth wide open, more areola above than below. Continue breastfeeding up to 2 years alongside complementary foods from 6 months.',
  },
  {
    id: 'nb-6m', title: 'Complementary feeding (6 months+)', source: 'UNICEF Infant Feeding',
    tags: ['solid food', '6 months', 'complementary', 'weaning', 'ragi'],
    text: 'Start thick complementary food at exactly 6 months along with breastfeeding. Begin with thick dal, mashed rice, ragi porridge, mashed banana/egg yolk. Increase texture gradually; by 9–12 months give 3–4 meals plus 2 snacks. Add ghee/oil for energy. Never add salt or sugar before 1 year. Continue breastfeeding up to 2 years.',
  },
  {
    id: 'nb-thermal', title: 'Newborn care at home', source: 'WHO Essential Newborn Care',
    tags: ['newborn care', 'cord', 'skin to skin', 'kangaroo', 'bath'],
    text: 'Keep the baby warm: dry immediately, skin-to-skin contact (kangaroo care), delay the first bath for 24 hours. Keep the cord stump clean and dry — do NOT apply anything (no oil, ash, or herbs). Dress the baby one layer more than adults. Rooming-in with mother. Do not use pacifiers or animal milk.',
  },
  // ---- Postpartum ----
  {
    id: 'pp-recovery', title: 'Postpartum recovery & family planning', source: 'MoHFW Guidance',
    tags: ['postpartum', 'recovery', 'family planning', 'contraception', 'after delivery'],
    text: 'Rest, eat well, continue IFA for at least 6 months postpartum. Watch the bleeding — heavy fresh bleeding, fever, foul-smelling discharge, or breast pain with fever need a doctor. Family planning: exclusive breastfeeding protects partially (LAM) for 6 months only if periods have not returned; options include condoms immediately, IUCD (PPIUCD) within 48h of delivery, injectables, or Antara (chhaya) pills. Discuss with your ANM.',
  },
  {
    id: 'pp-mental', title: 'Postpartum mental health', source: 'WHO · MoHFW',
    tags: ['depression', 'sad', 'crying', 'mental', 'anxiety', 'sleep'],
    text: 'Feeling very low, crying without reason, or loss of interest beyond 2 weeks after delivery may be postpartum depression — it is common (affects 1 in 5 Indian mothers) and treatable. Talk to your ASHA or ANM, keep family support close, rest when the baby sleeps. Severe thoughts of self-harm or harming the baby need a doctor visit within days, not weeks.',
  },
  // ---- Schemes ----
  {
    id: 'sc-jsy', title: 'Janani Suraksha Yojana (JSY)', source: 'MoHFW JSY Guidelines',
    tags: ['jsy', 'delivery money', 'cash', 'institutional'],
    text: 'JSY gives cash to mothers delivering in a government facility: ₹1,400 in rural areas (₹1,000 urban) for LPS states (₹700/₹600 in HPS) for home births by ASHA-facilitated BPL mothers. Paid after institutional delivery, usually with the mother & child protection card. ASHA also receives transport assistance. Apply through the PHC/block at delivery registration — no separate fee.',
  },
  {
    id: 'sc-jssk', title: 'Janani Shishu Suraksha Karyakram (JSSK)', source: 'MoHFW JSSK Manual',
    tags: ['jssk', 'free delivery', 'free c-section', 'entitlements'],
    text: 'JSSK makes delivery completely FREE in government facilities: free C-section, free medicines, diagnostics, blood, diet for up to 3 (normal) / 7 (C-section) days, free transport to home, and free treatment for sick newborns up to 1 year. Nobody can charge you for delivery in a government hospital. Complain to the facility MO or 104 helpline if asked to pay.',
  },
  {
    id: 'sc-pmmvy', title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)', source: 'PMMVY Operational Guidelines',
    tags: ['pmmvy', '5000', 'maternity benefit', 'first child'],
    text: 'PMMVY pays ₹5,000 directly to the bank account for the FIRST living child (₹6,000 for a second child if the first is a girl): ₹1,000 on registration, ₹2,000 after the 6th-month ANC + at least one TT/Td, ₹2,000 after institutional delivery + first cycle of immunization. Documents: MCP card, bank account (mother’s own, DBT-enabled), Aadhaar-linked. Apply at the Anganwadi/PHC or on pmmvy.wcd.gov.in within 730 days of LMP.',
  },
  {
    id: 'sc-pmmawc', title: 'PM Matru Vandana (2nd child) & other schemes', source: 'MoHFW/WCD',
    tags: ['second child', 'girl', 'benefit', 'state scheme'],
    text: '₹6,000 under PMMVY 2.0 applies when the second child is a girl. Many states add their own schemes: e.g. Indira Gandhi Matritva Sahyog Yojana, Mamata (Odisha), Dr. Muthulakshmi Reddy (TN), Pradhan Mantri Poshan Shakti related programs. Your ASHA knows the exact state list — ask during the next visit. All maternity benefits require the mother’s own bank account.',
  },
  {
    id: 'sc-poshan', title: 'Poshan & child nutrition entitlements', source: 'Ministry of WCD',
    tags: ['poshan', 'nutrition', 'anganwadi', 'take home ration', 'supplements'],
    text: 'At the Anganwadi: pregnant/lactating women get Take-Home Ration or hot cooked meals, and children 6m–6y get supplementary nutrition, growth monitoring, and immunization support. If a child is malnourished (weight-for-height low), the Anganwadi provides additional nutrition. Check your child’s growth chart at every session — falling across two lines needs attention.',
  },
  // ---- General safety ----
  {
    id: 'gen-meds', title: 'Medicines in pregnancy', source: 'MoHFW',
    tags: ['medicine', 'tablet', 'drug', 'paracetamol'],
    text: 'Do NOT take any medicine in pregnancy or while breastfeeding without a doctor’s advice — many common medicines cross the placenta or pass into milk. Paracetamol at standard dose is the generally accepted fever/pain option in pregnancy; avoid aspirin/ibuprofen unless prescribed. Always confirm with your ANM, PHC doctor, or 104 helpline.',
  },
  {
    id: 'gen-helplines', title: 'Emergency & support helplines', source: 'MoHFW',
    tags: ['helpline', 'ambulance', '108', '102', '104', 'emergency number'],
    text: '108 — free emergency ambulance. 102 — free transport for pregnant women and sick infants (to and from facility). 104 — national health helpline (advice + complaints). 181 — women’s helpline. 1098 — childline. Save these numbers in your phone and share with family. In an emergency, always prefer 108/102 for ambulance transport.',
  },
];

// ------------------------------------------------------------------
// Red-flag triage
// ------------------------------------------------------------------
export interface RedFlagResult {
  triggered: boolean;
  matchedKeywords: string[];
  message: string;
}

const RED_FLAG_KEYWORDS: Record<string, string> = {
  bleeding: 'Heavy bleeding during pregnancy or after delivery',
  'heavy blood': 'Heavy bleeding',
  blurred: 'Blurred vision / pre-eclampsia signs',
  convulsion: 'Convulsions',
  fits: 'Convulsions',
  seizure: 'Convulsions',
  unconscious: 'Unconsciousness',
  'not moving': 'Reduced fetal movement / baby not moving',
  'reduced fetal movement': 'Reduced fetal movement',
  'baby not feeding': 'Newborn not feeding',
  'not feeding': 'Newborn not feeding',
  'refusing feed': 'Newborn not feeding',
  breathless: 'Breathing difficulty',
  'difficulty breathing': 'Breathing difficulty',
  'trouble breathing': 'Breathing difficulty',
  grunting: 'Newborn breathing distress',
  'chest in-drawing': 'Child chest in-drawing',
  'blue lips': 'Cyanosis — breathing emergency',
  'sunken eyes': 'Severe dehydration',
  convulsions: 'Convulsions',
  'severe headache': 'Possible pre-eclampsia',
  'fluid leaking': 'Water bag may have ruptured',
  'water broke': 'Labour — go to facility',
  'no fetal movement': 'Fetal emergency',
  'cold body': 'Newborn hypothermia',
  'very hot': 'High fever — check temperature now',
};

export function triageRedFlag(text: string): RedFlagResult {
  const lower = text.toLowerCase();
  const matched: string[] = [];
  for (const [kw, label] of Object.entries(RED_FLAG_KEYWORDS)) {
    if (lower.includes(kw) && !matched.includes(label)) matched.push(label);
  }
  if (matched.length === 0) return { triggered: false, matchedKeywords: [], message: '' };
  return {
    triggered: true,
    matchedKeywords: matched,
    message: `EMERGENCY WARNING — ${matched.join('; ')}. This can be a danger sign. Call 108 (ambulance) or 102 (mother & child transport) NOW, and inform your ASHA worker. Do not wait for the next checkup.`,
  };
}

// ------------------------------------------------------------------
// Retrieval: score vault docs against query tokens
// ------------------------------------------------------------------
const STOP = new Set(['my', 'i', 'is', 'a', 'the', 'has', 'have', 'what', 'when', 'how', 'do', 'does', 'and', 'or', 'for', 'in', 'on', 'of', 'to', 'me', 'you', 'it', 'with', 'after', 'can', 'not', 'no', 'she', 'he', 'her', 'his', 'be', 'am', 'are', 'was', 'were', 'will', 'please', 'sir', 'madam', 'about', 'from', 'get', 'got', 'this', 'that']);

function tokenize(q: string): string[] {
  return q.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
    .filter((t) => t.length > 2 && !STOP.has(t));
}

export function retrieve(query: string, topK = 3): VaultDoc[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];
  const scored = KNOWLEDGE_VAULT.map((doc) => {
    const titleL = doc.title.toLowerCase();
    const textL = doc.text.toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (titleL.includes(t)) score += 3;
      if (textL.includes(t)) score += 1;
      if (doc.tags.some((tag) => tag === t)) score += 4;
      if (doc.tags.some((tag) => t.length > 3 && tag.includes(t))) score += 2;
    }
    return { doc, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map((s) => s.doc);
}

export interface SakhiReply {
  answer: string;
  sources: string[];
  redFlag: RedFlagResult | null;
}

const GREETINGS = ['hello', 'hi', 'namaste', 'hey', 'namaskar', 'sat sri akal'];
const THANKS = ['thank', 'dhanyavad', 'shukriya'];

export function askSakhi(query: string, context?: { stage?: string; childMonths?: number | null }): SakhiReply {
  const lower = query.toLowerCase().trim();

  const flag = triageRedFlag(query);
  if (flag.triggered) {
    const docs = retrieve(query, 2);
    const detail = docs.map((d) => d.text).join('\n\n');
    return {
      answer: `🚨 ${flag.message}\n\n${detail}`,
      sources: docs.map((d) => d.source),
      redFlag: flag,
    };
  }

  if (GREETINGS.some((g) => lower === g || lower.startsWith(g + ' '))) {
    return {
      answer: `Namaste! I am TRIVA Sakhi, your maternal health companion. You can ask me about:\n• ANC checkups and pregnancy care\n• Your child's vaccines and feeding\n• Danger signs and what to do\n• Government schemes like JSY, JSSK, PMMVY\n\nWhat would you like to know today?${context?.stage ? ` I can see your journey stage is: ${context.stage}.` : ''}`,
      sources: [],
      redFlag: null,
    };
  }

  if (THANKS.some((t) => lower.includes(t))) {
    return { answer: 'You are most welcome. Remember — for anything urgent, call 108/102 immediately. I am here 24×7. Take care!', sources: [], redFlag: null };
  }

  const docs = retrieve(query, 3);
  if (docs.length === 0) {
    return {
      answer: "I could not find a verified answer for that in my knowledge vault. Please try different words — for example 'vaccine due', 'bleeding', 'PMMVY money', or 'ANC visit'. For anything urgent, call 104 (health helpline) or your ASHA worker. I never guess on medical matters — your and your baby's safety comes first.",
      sources: [],
      redFlag: null,
    };
  }

  const primary = docs[0];
  let answer = `${primary.text}`;
  if (docs.length > 1) {
    answer += `\n\nAlso know this — ${docs[1].title}: ${docs[1].text}`;
  }
  if (context?.stage === 'pregnancy') {
    answer += '\n\n(You are in your pregnancy journey — keep your next ANC visit on schedule and continue daily IFA.)';
  }
  return { answer, sources: [...new Set(docs.map((d) => d.source))], redFlag: null };
}

export const SUGGESTED_QUESTIONS = [
  'My 3 month old has fever after yesterday vaccine',
  'What money will I get under PMMVY?',
  'When should my next ANC checkup happen?',
  'Baby is not feeding — what should I do?',
  'What should I eat during pregnancy?',
  'How do I apply for JSY benefit?',
];

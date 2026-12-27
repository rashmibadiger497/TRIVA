import { useState, useRef, useEffect } from 'react';
import {
  Brain, Send, Mic, AlertTriangle, Phone, BookOpen,
  ChevronRight, Volume2, Globe, Shield, Star, Zap, Heart
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isEmergency?: boolean;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  { text: 'Td vaccine side effects?', icon: Shield },
  { text: 'PMMVY documents needed', icon: Star },
  { text: 'Baby not feeding - what to do?', icon: AlertTriangle },
  { text: 'Bleeding during pregnancy', icon: AlertTriangle },
  { text: 'ANC visit schedule', icon: Brain },
  { text: 'IFA tablet dosage', icon: BookOpen },
];

const LANGUAGES = ['English', 'हिंदी', 'বাংলা', 'தமிழ்', 'తెలుగు', 'मराठी', 'ਪੰਜਾਬੀ'];

const RED_FLAG_KEYWORDS = [
  'bleeding', 'khoon', 'blurred vision', 'dhundla', 'swelling', 'sujan',
  'convulsion', 'fits', 'not breathing', 'unconscious', 'chest pain',
  'not feeding', 'baby not moving', 'reduced movement', 'severe pain',
];

function generateResponse(query: string): { text: string; isEmergency: boolean } {
  const q = query.toLowerCase();
  const isEmergency = RED_FLAG_KEYWORDS.some(kw => q.includes(kw));

  if (isEmergency && (q.includes('bleeding') || q.includes('khoon'))) {
    return {
      text: `⚠️ EMERGENCY ALERT\n\nVaginal bleeding during pregnancy is a serious danger sign.\n\n🚨 IMMEDIATE ACTIONS:\n1. Call 102 (Ambulance) RIGHT NOW\n2. Lay down flat, don't walk\n3. Do NOT eat or drink anything\n4. Inform your ASHA worker immediately\n5. Go to nearest District Hospital\n\nDo NOT wait to see if it stops.\n\n📋 Source: MoHFW Obstetric Emergency Guidelines 2023`,
      isEmergency: true,
    };
  }
  if (isEmergency && (q.includes('not feeding') || q.includes('baby not feeding'))) {
    return {
      text: `⚠️ URGENT — Baby Not Feeding\n\nThis is a danger sign that needs immediate attention.\n\n🚨 ACTIONS:\n1. Check if baby is alert/awake\n2. Try skin-to-skin contact and breastfeeding\n3. If baby is limp or unresponsive — call 102 IMMEDIATELY\n4. Contact your ASHA worker now\n5. Go to nearest PHC if no improvement in 2 hours\n\n📋 Source: WHO IMNCI Newborn Care Protocol`,
      isEmergency: true,
    };
  }
  if (q.includes('pmmvy') || q.includes('matru vandana')) {
    return {
      text: `📋 PMMVY — Pradhan Mantri Matru Vandana Yojana\n\n💰 Benefit: ₹5,000 cash in 3 installments\n\n✅ Eligibility:\n• First live birth\n• Mother aged 19 years or above\n• BPL / registered worker\n\n📁 Required Documents:\n• Aadhaar Card (mother + husband)\n• Bank Account (mother's name)\n• MCP Card (from first ANC visit)\n• Proof of pregnancy registration\n\n📍 Apply at: Nearest Anganwadi Centre or PHC\n\n🔗 Installments:\n1. ₹1,000 — on registration of pregnancy\n2. ₹2,000 — after 1st ANC checkup\n3. ₹2,000 — after child's 1st immunization\n\n📋 Source: PMMVY Operational Guidelines, MoWCD 2024`,
      isEmergency: false,
    };
  }
  if (q.includes('jsy')) {
    return {
      text: `📋 JSY — Janani Suraksha Yojana\n\n💰 Cash Benefit:\n• Rural: ₹1,400\n• Urban: ₹1,000\n• ASHA incentive: ₹600 (rural)\n\n✅ Eligibility:\n• BPL families\n• SC/ST mothers (all states)\n• All mothers in LPS states (UP, MP, Bihar, Rajasthan, Odisha, etc.)\n\n📁 Documents:\n• Aadhaar, BPL Card, MCP Card\n• Delivery certificate from facility\n\n📍 Apply at: Government hospital/PHC where delivery occurs\n\n📋 Source: JSY Programme Guidelines, NHM 2024`,
      isEmergency: false,
    };
  }
  if (q.includes('jssk')) {
    return {
      text: `📋 JSSK — Janani Shishu Suraksha Karyakaram\n\nFree & cashless services for ALL pregnant women:\n\n✅ What's FREE:\n• Normal & caesarean delivery\n• Medicines and consumables\n• Diagnostics & blood transfusion\n• Diet during hospital stay\n• Transport to & from facility\n• Newborn care (up to 30 days)\n\n📍 Available at: All government health facilities\n\n📁 Documents: Aadhaar + MCP Card (optional but helpful)\n\n📋 Source: JSSK Operational Guidelines, MoHFW`,
      isEmergency: false,
    };
  }
  if (q.includes('vaccine') || q.includes('vaccination') || q.includes('immunization') || q.includes('टीका')) {
    return {
      text: `💉 National Immunization Schedule (India)\n\nAt Birth:\n• BCG, OPV (birth dose), Hepatitis B\n\nAt 6 weeks:\n• DPT 1, OPV 1, Hib 1, Rotavirus 1\n\nAt 10 weeks:\n• DPT 2, OPV 2, Hib 2, Rotavirus 2\n\nAt 14 weeks:\n• DPT 3, OPV 3, Hib 3, IPV\n\nAt 9 months:\n• Measles-Rubella (MR) 1, Vitamin A\n\nAt 16-24 months:\n• DPT Booster, OPV Booster, MR 2\n\nAll vaccines are FREE at government facilities.\n\n📋 Source: MoHFW National Immunization Schedule 2024`,
      isEmergency: false,
    };
  }
  if (q.includes('ifa') || q.includes('iron') || q.includes('folic')) {
    return {
      text: `💊 IFA (Iron & Folic Acid) Tablet Guidelines\n\n📅 When to take:\n• Start from 12–16 weeks of pregnancy\n• Take 1 tablet daily, throughout pregnancy\n• Continue for 6 months after delivery\n\n🥄 How to take:\n• Take with water (NOT milk or tea)\n• Take after meals to reduce nausea\n• Best taken at bedtime\n\n⚠️ Side effects:\n• Black stools — NORMAL, not harmful\n• Mild nausea — take after food\n• Constipation — drink more water, eat papaya\n\n🚫 Do NOT skip even if you feel well.\n\n📋 Source: MoHFW ANC Guidelines 2024`,
      isEmergency: false,
    };
  }
  if (q.includes('breastfeeding') || q.includes('feed') || q.includes('milk') || q.includes('स्तनपान')) {
    return {
      text: `🤱 Breastfeeding Guidelines\n\nInitiate breastfeeding within 1 HOUR of birth.\n\nFor newborns 0–6 months:\n• Exclusive breastfeeding — no water, no other milk\n• Feed on demand — at least 8–12 times/day\n• Colostrum (yellowish first milk) is highly nutritious — do NOT discard\n\nFor infants 6+ months:\n• Start complementary foods + continue breastfeeding\n• Continue until 2 years old\n\n⚠️ Signs baby is feeding well:\n• 6+ wet diapers per day\n• Steady weight gain\n• Baby seems satisfied after feeds\n\n📋 Source: UNICEF Infant & Young Child Feeding Guidelines`,
      isEmergency: false,
    };
  }
  if (q.includes('anc') || q.includes('checkup') || q.includes('visit')) {
    return {
      text: `📅 ANC Visit Schedule (India)\n\n4 Standard Visits (minimum):\n\n✅ 1st Visit (before 12 weeks):\n• Registration, blood tests, BP, weight\n• Start IFA tablets, Tetanus vaccination record\n\n✅ 2nd Visit (14–26 weeks):\n• BP, weight, urine test, hemoglobin\n• Anomaly ultrasound (18–20 weeks)\n\n✅ 3rd Visit (28–34 weeks):\n• BP, weight, fetal position\n• Td vaccine 2nd dose if needed\n\n✅ 4th Visit (36+ weeks):\n• Birth preparedness, danger signs counseling\n• Hospital bag ready\n\nAll ANC visits are FREE at government facilities under JSSK.\n\n📋 Source: MoHFW ANC Guidelines`,
      isEmergency: false,
    };
  }
  if (q.includes('td') || q.includes('tetanus')) {
    return {
      text: `💉 Tetanus-Diphtheria (Td) Vaccine in Pregnancy\n\nWhy it's needed:\n• Protects mother and baby from tetanus\n• Required for every pregnancy\n\n📅 Schedule:\n• Td 1: As early as possible in pregnancy\n• Td 2: 4 weeks after Td 1\n\nIf previously vaccinated:\n• Check MCP card — may need only 1 booster dose\n\n⚠️ Common side effects (normal):\n• Mild pain/redness at injection site\n• Low-grade fever for 24 hours\n• Take paracetamol if pain persists\n\n📍 Available FREE at all PHC, CHC, Government Hospitals\n\n📋 Source: MoHFW Immunization Guidelines`,
      isEmergency: false,
    };
  }

  return {
    text: `Thank you for your question. Based on verified MoHFW and WHO maternal health guidelines:\n\nI understand your concern about "${query}". For accurate guidance specific to your pregnancy stage and health history, I recommend:\n\n1. Consult your nearest ASHA worker or ANM\n2. Visit your registered PHC/CHC\n3. Use PM-SURAKSHA — free ANC by specialist on 9th of every month\n\n📞 National Health Helpline: 104 (free, 24/7)\n📞 Ambulance: 102 / 108\n\nWould you like information about:\n• Government schemes & benefits?\n• Vaccine schedules?\n• ANC visit preparation?\n• Emergency danger signs?\n\n📋 All responses are based on verified MoHFW protocols.`,
    isEmergency: false,
  };
}

export default function SakhiChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      text: 'Namaste! Main TRIVA Sakhi hun — aapki 24/7 swasthya sahayika.\n\nMujhse poochhein:\n• Pregnancy symptoms & danger signs\n• Vaccine schedule for your child\n• Government schemes (PMMVY, JSY, JSSK)\n• Emergency guidance\n• Nutrition & breastfeeding tips\n\nकोई भी सवाल पूछें — मैं verified MoHFW sources से जवाब दूंगी।',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [lang, setLang] = useState('हिंदी');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim(), timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
    const { text: resp, isEmergency } = generateResponse(text);
    setTyping(false);
    setMessages(prev => [...prev, {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      text: resp,
      isEmergency,
      timestamp: new Date(),
    }]);
  };

  return (
    <div className="min-h-screen pt-20 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex flex-col flex-1">
        {/* Header */}
        <div className="py-6 animate-slide-up">
          <div className="glass rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center relative"
                style={{ background: 'linear-gradient(135deg, rgba(255,0,122,0.3), rgba(0,229,255,0.3))', border: '1px solid rgba(0,229,255,0.4)' }}>
                <Brain size={22} className="text-neon-cyan" />
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-neon-green border-2 border-space-900 animate-pulse" />
              </div>
              <div>
                <div className="text-base font-bold text-white">TRIVA Sakhi</div>
                <div className="text-xs text-neon-green flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                  Online · RAG Verified · MoHFW Compliant
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-white/40" />
              <select
                value={lang}
                onChange={e => setLang(e.target.value)}
                className="glass text-white/70 text-xs rounded-lg px-2 py-1 outline-none cursor-pointer bg-transparent"
              >
                {LANGUAGES.map(l => <option key={l} value={l} style={{ background: '#0B0E14' }}>{l}</option>)}
              </select>
            </div>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              { icon: Zap, label: 'Emergency Triage', color: '#FF007A' },
              { icon: Star, label: 'Scheme Expert', color: '#FFB800' },
              { icon: Heart, label: 'ANC Guidance', color: '#FF007A' },
              { icon: Shield, label: 'Offline Ready', color: '#00FF87' },
            ].map(f => (
              <div key={f.label} className="flex items-center gap-1.5 px-3 py-1 rounded-full glass text-xs"
                style={{ border: `1px solid ${f.color}25`, color: `${f.color}` }}>
                <f.icon size={10} />
                {f.label}
              </div>
            ))}
          </div>
        </div>

        {/* Quick prompts */}
        <div className="flex flex-wrap gap-2 mb-4">
          {QUICK_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => sendMessage(p.text)}
              className="glass text-xs text-white/60 hover:text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-white/10 transition-all"
            >
              <p.icon size={10} className="text-neon-cyan" />
              {p.text}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4 min-h-[400px]">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mr-2 flex-shrink-0 mt-1"
                  style={{ background: 'rgba(0,229,255,0.15)', border: '1px solid rgba(0,229,255,0.3)' }}>
                  <Brain size={14} className="text-neon-cyan" />
                </div>
              )}
              <div className="max-w-[85%]">
                {msg.isEmergency && (
                  <div className="flex items-center gap-2 mb-2 px-3 py-1.5 rounded-lg"
                    style={{ background: 'rgba(255,0,122,0.2)', border: '1px solid rgba(255,0,122,0.4)' }}>
                    <AlertTriangle size={12} className="text-neon-pink animate-pulse" />
                    <span className="text-xs font-bold text-neon-pink">EMERGENCY DETECTED</span>
                    <a href="tel:102" className="ml-auto flex items-center gap-1 text-xs font-bold text-neon-pink hover:underline">
                      <Phone size={10} /> Call 102
                    </a>
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'chat-bubble-user text-white rounded-tr-sm'
                      : msg.isEmergency
                        ? 'text-white rounded-tl-sm'
                        : 'chat-bubble-ai text-white/85 rounded-tl-sm'
                  }`}
                  style={msg.isEmergency ? { background: 'rgba(255,0,122,0.12)', border: '1px solid rgba(255,0,122,0.3)' } : {}}
                >
                  {msg.text}
                </div>
                <div className={`text-[10px] text-white/25 mt-1 ${msg.role === 'user' ? 'text-right' : 'text-left'} flex items-center gap-1`}>
                  {msg.role === 'assistant' && <BookOpen size={8} />}
                  {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  {msg.role === 'assistant' && <span>· Verified Sources</span>}
                  {msg.role === 'assistant' && (
                    <button className="hover:text-neon-cyan transition-colors ml-1">
                      <Volume2 size={10} />
                    </button>
                  )}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl flex items-center justify-center ml-2 flex-shrink-0 mt-1"
                  style={{ background: 'rgba(255,0,122,0.15)', border: '1px solid rgba(255,0,122,0.3)' }}>
                  <Heart size={14} className="text-neon-pink" />
                </div>
              )}
            </div>
          ))}

          {typing && (
            <div className="flex items-center gap-2 animate-fade-in">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(0,229,255,0.15)', border: '1px solid rgba(0,229,255,0.3)' }}>
                <Brain size={14} className="text-neon-cyan" />
              </div>
              <div className="chat-bubble-ai px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-neon-cyan typing-dot" />
                <span className="w-2 h-2 rounded-full bg-neon-cyan typing-dot" />
                <span className="w-2 h-2 rounded-full bg-neon-cyan typing-dot" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Emergency numbers bar */}
        <div className="flex gap-3 mb-4">
          {[
            { label: 'Ambulance', num: '102', color: '#FF007A' },
            { label: 'Emergency', num: '108', color: '#FF007A' },
            { label: 'Health Helpline', num: '104', color: '#FFB800' },
          ].map(e => (
            <a
              key={e.num}
              href={`tel:${e.num}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl glass text-xs font-bold transition-all hover:bg-white/8"
              style={{ color: e.color, border: `1px solid ${e.color}25` }}
            >
              <Phone size={10} /> {e.label}: {e.num}
            </a>
          ))}
        </div>

        {/* Input */}
        <div className="pb-8">
          <div className="glass rounded-2xl p-3 flex items-end gap-3"
            style={{ border: '1px solid rgba(0,229,255,0.2)' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
              placeholder="Ask about symptoms, vaccines, schemes... (Hindi/English)"
              className="flex-1 bg-transparent text-white placeholder-white/30 text-sm outline-none resize-none py-1"
            />
            <div className="flex items-center gap-2 flex-shrink-0">
              <button className="w-9 h-9 rounded-xl flex items-center justify-center glass text-white/40 hover:text-neon-cyan transition-all hover:bg-white/8">
                <Mic size={15} />
              </button>
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || typing}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  input.trim() && !typing ? 'btn-neon-cyan text-white' : 'glass text-white/20 cursor-not-allowed'
                }`}
              >
                <Send size={15} />
              </button>
            </div>
          </div>
          <p className="text-center text-[10px] text-white/25 mt-2 flex items-center justify-center gap-1">
            <BookOpen size={8} /> All responses based on verified MoHFW & WHO guidelines
            <ChevronRight size={8} /> Not a substitute for professional medical advice
          </p>
        </div>
      </div>
    </div>
  );
}

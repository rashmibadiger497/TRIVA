import { useEffect, useRef, useState } from 'react';
import {
  Activity, Brain, Shield, Users, Map, Zap, ChevronRight,
  Heart, Baby, Stethoscope, Bell, Globe, ArrowRight, Star,
  CheckCircle, Phone, TrendingUp
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {children}
    </div>
  );
}

const stats = [
  { value: '47K+', label: 'Mothers Protected', color: '#FF007A' },
  { value: '1.2M', label: 'Vaccines Tracked', color: '#00E5FF' },
  { value: '99.2%', label: 'AI Accuracy', color: '#00FF87' },
  { value: '18', label: 'States Covered', color: '#FFB800' },
];

const features = [
  {
    icon: Brain,
    title: 'TRIVA Sakhi AI',
    desc: 'Multilingual AI companion for real-time symptom triage, scheme guidance, and emergency escalation in local languages.',
    color: '#FF007A',
    glow: 'rgba(255,0,122,0.3)',
    tag: 'AI Powered',
  },
  {
    icon: Activity,
    title: 'Life-Sync Dashboard',
    desc: 'Dynamic predictive dashboard that shifts with each pregnancy stage — from preconception to under-5 child care.',
    color: '#00E5FF',
    glow: 'rgba(0,229,255,0.3)',
    tag: 'Smart Tracking',
  },
  {
    icon: Shield,
    title: 'Emergency Red Flags',
    desc: 'Instant danger classification with one-tap emergency calls, nearest facility routing, and ASHA escalation.',
    color: '#00FF87',
    glow: 'rgba(0,255,135,0.3)',
    tag: 'Life Saving',
  },
  {
    icon: Globe,
    title: 'Scheme Navigator',
    desc: 'PMMVY, JSY, JSSK, POSHAN — complete benefit walkthroughs with eligibility checks and document checklists.',
    color: '#FFB800',
    glow: 'rgba(255,184,0,0.3)',
    tag: 'Benefits',
  },
  {
    icon: Users,
    title: 'ASHA Command Center',
    desc: 'Jurisdiction-based mother registry with risk status lights, due lists, and household visit priority queues.',
    color: '#FF007A',
    glow: 'rgba(255,0,122,0.3)',
    tag: 'Worker Tools',
  },
  {
    icon: TrendingUp,
    title: 'Admin Analytics',
    desc: 'District-level ANC compliance, vaccine coverage heatmaps, scheme utilization and ASHA performance metrics.',
    color: '#00E5FF',
    glow: 'rgba(0,229,255,0.3)',
    tag: 'Intelligence',
  },
];

const personas = [
  {
    icon: Heart,
    title: 'Mothers & Caregivers',
    desc: 'Daily guidance, symptom clarity, vaccine reminders, and benefit access — in your own language.',
    actions: ['Pregnancy timeline', 'AI health companion', 'Government schemes'],
    color: '#FF007A',
    img: 'https://images.pexels.com/photos/3807571/pexels-photo-3807571.jpeg?w=400',
    cta: 'dashboard',
  },
  {
    icon: Stethoscope,
    title: 'ASHA / ANM Workers',
    desc: 'Know exactly who needs you today. Risk-sorted household lists, missed follow-up alerts, and digital records.',
    actions: ['Household registry', 'Risk status lights', 'Visit priority queue'],
    color: '#00E5FF',
    img: 'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?w=400',
    cta: 'asha',
  },
  {
    icon: TrendingUp,
    title: 'Health Administrators',
    desc: 'Macro visibility into district compliance, scheme penetration, and intervention gap analysis — in real time.',
    actions: ['ANC coverage %', 'Vaccine adherence', 'District heatmaps'],
    color: '#00FF87',
    img: 'https://images.pexels.com/photos/7176026/pexels-photo-7176026.jpeg?w=400',
    cta: 'admin',
  },
];

const immunizationItems = [
  { vaccine: 'BCG', age: 'Birth', done: true },
  { vaccine: 'OPV 0', age: 'Birth', done: true },
  { vaccine: 'DPT 1', age: '6 weeks', done: true },
  { vaccine: 'Hib 1', age: '6 weeks', done: true },
  { vaccine: 'IPV', age: '14 weeks', done: false },
  { vaccine: 'MR', age: '9 months', done: false },
];

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [particlePositions] = useState(() =>
    Array.from({ length: 20 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      dur: Math.random() * 4 + 4,
    }))
  );

  return (
    <div className="min-h-screen">
      {/* ─── Hero Section ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
        {/* Background glow orbs */}
        <div className="absolute inset-0 hero-gradient pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FF007A, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00E5FF, transparent)', filter: 'blur(80px)' }} />

        {/* Floating particles */}
        {particlePositions.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: i % 2 === 0 ? '#00E5FF' : '#FF007A',
              opacity: 0.4,
              animation: `float ${p.dur}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center pt-28 pb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8"
            style={{ border: '1px solid rgba(0,229,255,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse-neon" />
            <span className="text-xs text-neon-cyan font-medium tracking-widest uppercase">
              India's First Maternal Survival Network
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]">
            <span className="text-white">Every</span>{' '}
            <span className="gradient-text">Mother.</span>
            <br />
            <span className="text-white">Every</span>{' '}
            <span className="gradient-text">Child.</span>
            <br />
            <span className="text-white/60 text-4xl sm:text-5xl lg:text-6xl font-normal">Tracked. Protected. Empowered.</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            TRIVA merges AI triage, predictive healthcare timelines, government scheme intelligence,
            and frontline worker synchronization into one intelligent survival ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => onNavigate('dashboard')}
              className="btn-neon-pink text-white font-bold text-base px-8 py-4 rounded-2xl flex items-center justify-center gap-2"
            >
              <Heart size={18} /> Start Your Journey
            </button>
            <button
              onClick={() => onNavigate('sakhi')}
              className="glass text-white font-semibold text-base px-8 py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
              style={{ border: '1px solid rgba(0,229,255,0.3)' }}
            >
              <Brain size={18} className="text-neon-cyan" /> Talk to Sakhi AI
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map(s => (
              <div key={s.label} className="glass rounded-2xl p-4 card-hover">
                <div className="text-2xl sm:text-3xl font-bold mb-1" style={{ color: s.color }}>
                  {s.value}
                </div>
                <div className="text-xs text-white/50 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-float opacity-50">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-neon-cyan" />
          <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
        </div>
      </section>

      {/* ─── Features Grid ─── */}
      <section className="py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimSection>
          <div className="text-center mb-16">
            <div className="text-xs text-neon-pink font-semibold tracking-[0.3em] uppercase mb-4">Intelligence Modules</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Six Layers of Protection
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From AI-powered symptom triage to district-level analytics — every layer works together.
            </p>
          </div>
        </AnimSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <AnimSection key={f.title} delay={i * 80}>
              <div
                className="glass rounded-2xl p-6 card-hover cursor-pointer h-full"
                style={{ borderColor: 'rgba(255,255,255,0.08)' }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${f.glow}`, border: `1px solid ${f.color}40` }}
                  >
                    <f.icon size={22} style={{ color: f.color }} />
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide"
                    style={{ background: `${f.color}15`, color: f.color, border: `1px solid ${f.color}30` }}
                  >
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-24 px-4 sm:px-6 bg-space-800/40">
        <div className="max-w-6xl mx-auto">
          <AnimSection>
            <div className="text-center mb-16">
              <div className="text-xs text-neon-cyan font-semibold tracking-[0.3em] uppercase mb-4">Predictive Intelligence</div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Live Immunization Tracking
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                Auto-generated vaccine calendars using India's National Immunization Schedule with real-time due and overdue alerts.
              </p>
            </div>
          </AnimSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimSection>
              <div className="glass rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">Aryan Sharma</div>
                    <div className="text-xl font-bold text-white">Immunization Timeline</div>
                  </div>
                  <Baby size={28} className="text-neon-pink" />
                </div>
                <div className="space-y-3">
                  {immunizationItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-xl"
                      style={{ background: item.done ? 'rgba(0,255,135,0.06)' : 'rgba(255,255,255,0.04)' }}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        item.done ? 'bg-neon-green/20 text-neon-green' : 'glass text-white/30'
                      }`}>
                        {item.done ? <CheckCircle size={16} /> : <Bell size={14} />}
                      </div>
                      <div className="flex-1">
                        <div className={`text-sm font-semibold ${item.done ? 'text-white' : 'text-white/60'}`}>
                          {item.vaccine}
                        </div>
                        <div className="text-xs text-white/40">{item.age}</div>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        item.done ? 'status-green' : 'status-yellow'
                      }`}>
                        {item.done ? 'Done' : 'Upcoming'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimSection>

            <AnimSection delay={200}>
              <div className="space-y-6">
                {[
                  { icon: Zap, title: 'Smart Predictions', desc: 'AI calculates exact vaccine dates from date of birth, auto-adjusting for holidays and clinic schedules.', color: '#FF007A' },
                  { icon: Bell, title: 'Multi-layer Alerts', desc: 'SMS, push notification, and ASHA worker alerts 7 days, 3 days, and 1 day before each due vaccine.', color: '#00E5FF' },
                  { icon: Map, title: 'Nearest Center Routing', desc: 'One tap routes to the closest functioning vaccination center with real-time availability.', color: '#00FF87' },
                ].map(item => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                      <item.icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ─── Persona Section ─── */}
      <section className="py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <AnimSection>
          <div className="text-center mb-16">
            <div className="text-xs text-neon-green font-semibold tracking-[0.3em] uppercase mb-4">Built For Everyone</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Three Portals. One Network.
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Whether you're a mother, a frontline worker, or a public health official — TRIVA speaks your language.
            </p>
          </div>
        </AnimSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {personas.map((p, i) => (
            <AnimSection key={p.title} delay={i * 120}>
              <div
                className="glass rounded-3xl overflow-hidden card-hover cursor-pointer group"
                onClick={() => onNavigate(p.cta)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0"
                    style={{ background: `linear-gradient(to bottom, transparent 30%, rgba(11,14,20,0.9))` }} />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: `${p.color}30`, border: `1px solid ${p.color}50` }}>
                      <p.icon size={16} style={{ color: p.color }} />
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase" style={{ color: p.color }}>
                      {p.title.split(' ')[0]}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-white/50 mb-4 leading-relaxed">{p.desc}</p>
                  <div className="space-y-2 mb-5">
                    {p.actions.map(a => (
                      <div key={a} className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-1 h-1 rounded-full" style={{ background: p.color }} />
                        {a}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold" style={{ color: p.color }}>
                    Open Portal <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ─── Sakhi AI Preview ─── */}
      <section className="py-24 px-4 sm:px-6 bg-space-800/40">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimSection>
              <div className="text-xs text-neon-pink font-semibold tracking-[0.3em] uppercase mb-4">AI Companion</div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Meet <span className="text-neon-cyan">Sakhi</span> —<br />
                Your 24/7 Health Guide
              </h2>
              <p className="text-white/50 leading-relaxed mb-8">
                TRIVA Sakhi is a RAG-powered AI trained on verified MoHFW protocols, WHO guidelines,
                and government scheme manuals. Available in Hindi, English, Tamil, Bengali, and more.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { label: 'Emergency Triage', desc: 'Detects red-flag symptoms and escalates instantly' },
                  { label: 'Scheme Expert', desc: 'Guides through PMMVY, JSY, JSSK eligibility' },
                  { label: 'Vernacular Support', desc: '12+ Indian languages with voice input' },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-neon-green mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-semibold text-white">{item.label} </span>
                      <span className="text-sm text-white/50">— {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('sakhi')}
                className="btn-neon-pink text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <Brain size={16} /> Talk to Sakhi Now
              </button>
            </AnimSection>

            <AnimSection delay={200}>
              <div className="glass rounded-3xl p-5 space-y-3" style={{ border: '1px solid rgba(0,229,255,0.2)' }}>
                <div className="flex items-center gap-3 pb-3 border-b border-white/8">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #FF007A30, #00E5FF30)', border: '1px solid rgba(0,229,255,0.3)' }}>
                    <Brain size={16} className="text-neon-cyan" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">TRIVA Sakhi</div>
                    <div className="text-xs text-neon-green flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                      Online · Verified Sources
                    </div>
                  </div>
                </div>

                {[
                  { role: 'user', msg: 'मेरे बच्चे को कल vaccine के बाद बुखार है' },
                  { role: 'ai', msg: 'Vaccine के बाद हल्का बुखार (up to 38.5°C) सामान्य है। Doctor-advised paracetamol दें, ठंडे कपड़े से पोंछें, और स्तनपान जारी रखें। अगर बुखार 48 घंटे से ज़्यादा रहे या 39°C से ऊपर जाए तो तुरंत 104 पर call करें।\n\nSource: MoHFW Immunization Guidelines 2024' },
                  { role: 'user', msg: 'PMMVY के लिए कौन से documents चाहिए?' },
                  { role: 'ai', msg: 'PMMVY के लिए आवश्यक दस्तावेज़:\n• Aadhaar Card (माँ और पिता)\n• Bank Account (माँ के नाम)\n• MCP Card (पहली ANC से)\n• Pregnancy registration proof\n\nआवेदन नजदीकी Anganwadi या PHC से करें। ₹5,000 तीन किस्तों में मिलते हैं।' },
                ].map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                        m.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-ai text-white/80'
                      }`}
                    >
                      {m.msg}
                    </div>
                  </div>
                ))}

                <div className="flex gap-2 pt-1">
                  <input
                    readOnly
                    placeholder="अपना सवाल पूछें..."
                    className="flex-1 glass rounded-xl px-4 py-2.5 text-sm text-white/60 placeholder-white/30 outline-none"
                  />
                  <button
                    onClick={() => onNavigate('sakhi')}
                    className="btn-neon-pink px-4 py-2.5 rounded-xl text-white font-semibold text-sm"
                  >
                    Send
                  </button>
                </div>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ─── Emergency Section ─── */}
      <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <AnimSection>
          <div className="glass rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
            style={{ border: '1px solid rgba(255,0,122,0.3)', background: 'rgba(255,0,122,0.05)' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,0,122,0.08), transparent)' }} />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(255,0,122,0.15)', border: '2px solid rgba(255,0,122,0.4)' }}>
                <Shield size={28} className="text-neon-pink" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Offline Emergency Cards
              </h2>
              <p className="text-white/50 max-w-xl mx-auto mb-8">
                Six life-saving emergency guides stored offline. Available instantly — even without internet.
                Covers hemorrhage, eclampsia, neonatal distress, dehydration, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onNavigate('emergency')}
                  className="btn-neon-pink text-white font-bold px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2"
                >
                  <Shield size={16} /> View Emergency Cards
                </button>
                <button className="glass text-white/70 font-semibold px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:text-white transition-all"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  <Phone size={16} /> Emergency: 102 / 108
                </button>
              </div>
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ─── Testimonial strip ─── */}
      <section className="py-20 px-4 sm:px-6 bg-space-800/40">
        <div className="max-w-5xl mx-auto">
          <AnimSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">Trusted by Healthcare Workers</h2>
            </div>
          </AnimSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { quote: 'TRIVA ne meri household list itni clear kar di ki main ek bhi follow-up miss nahi karti.', author: 'Savita, ASHA Worker', loc: 'Rajasthan', stars: 5 },
              { quote: 'Sakhi AI ne raat ko meri beti ke symptoms dekh ke turat hospital jaane ki salah di. Woh theek hai ab.', author: 'Kamla Devi, Mother', loc: 'Bihar', stars: 5 },
              { quote: 'District compliance data itna clear tha ki humne 3 high-risk clusters identify kiye pehli hi week mein.', author: 'Dr. Pradeep, CMHO', loc: 'Madhya Pradesh', stars: 5 },
            ].map((t, i) => (
              <AnimSection key={i} delay={i * 100}>
                <div className="glass rounded-2xl p-6 card-hover">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={12} fill="#FFB800" className="text-neon-amber" />
                    ))}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed mb-4 italic">"{t.quote}"</p>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.author}</div>
                    <div className="text-xs text-white/40">{t.loc}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Footer ─── */}
      <section className="py-28 px-4 sm:px-6 max-w-4xl mx-auto text-center">
        <AnimSection>
          <div className="text-xs text-neon-cyan font-semibold tracking-[0.3em] uppercase mb-6">Join TRIVA</div>
          <h2 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            No Pregnancy.<br />
            No Newborn.<br />
            <span className="gradient-text">Untracked.</span>
          </h2>
          <p className="text-white/50 text-lg mb-12 max-w-xl mx-auto">
            Technology for Real-time Intelligent Vernacular Assistance.
          </p>
          <button
            onClick={() => onNavigate('dashboard')}
            className="btn-neon-pink text-white font-bold text-lg px-12 py-5 rounded-2xl inline-flex items-center gap-3"
          >
            <Activity size={20} /> Open TRIVA Network
          </button>
        </AnimSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FF007A, #00E5FF)' }}>
              <Activity size={14} className="text-white" />
            </div>
            <span className="text-sm font-bold text-white">TRIVA</span>
            <span className="text-xs text-white/30 ml-1">— Maternal & Child Survival Network</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/30">
            <span>MoHFW Compliant</span>
            <span>·</span>
            <span>RAG Verified AI</span>
            <span>·</span>
            <span>PWA Offline Ready</span>
          </div>
          <div className="text-xs text-white/30">© 2026 TRIVA. India's Survival Network.</div>
        </div>
      </footer>
    </div>
  );
}

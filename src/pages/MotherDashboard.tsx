import { useState } from 'react';
import {
  Heart, Baby, Activity, Bell, CheckCircle, Clock, AlertTriangle,
  ChevronRight, Zap, Droplets, Thermometer, Calendar, TrendingUp,
  Shield, Star, ArrowRight, Volume2
} from 'lucide-react';
import { mockMotherProfile, mockANCTimeline, mockVaccines } from '../lib/mockData';

interface Props {
  onNavigate: (page: string) => void;
}

function ProgressRing({ pct, size = 80, stroke = 6, color }: { pct: number; size?: number; stroke?: number; color: string }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        className="progress-ring-circle"
      />
    </svg>
  );
}

const weeklyTips = [
  'Eat iron-rich foods: green leafy veggies, legumes, lean meat every day.',
  'Take folic acid tablet before breakfast to reduce nausea.',
  'Sleep on your left side to improve blood flow to baby.',
  'Do light prenatal yoga for 20 minutes. Avoid lying flat on your back.',
  'Drink 8–10 glasses of water daily. Dehydration can trigger preterm labor.',
  'Count baby kicks — at least 10 movements in 2 hours after 28 weeks.',
  'Attend your next ANC visit. Bring your MCP card.',
];

const ancStatusColor: Record<string, string> = {
  completed: '#00FF87',
  upcoming: '#00E5FF',
  missed: '#FF007A',
  overdue: '#FFB800',
};
const ancStatusLabel: Record<string, string> = {
  completed: 'Done',
  upcoming: 'Upcoming',
  missed: 'Missed',
  overdue: 'Overdue',
};
const ancIcon: Record<string, React.ElementType> = {
  anc_visit: Heart,
  ifa_dose: Droplets,
  bp_check: Activity,
  hemoglobin_check: Thermometer,
  tetanus: Shield,
  ultrasound: Star,
  other: Calendar,
};

export default function MotherDashboard({ onNavigate }: Props) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'vaccines' | 'tips'>('timeline');
  const profile = mockMotherProfile;
  const weeksLeft = Math.max(0, Math.round(((new Date(profile.edd).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 7))));
  const pct = Math.min(100, Math.round((profile.weeks_pregnant / 40) * 100));
  const completedANC = mockANCTimeline.filter(e => e.status === 'completed').length;
  const completedVax = mockVaccines.filter(v => v.status === 'completed').length;
  const nextAction = mockANCTimeline.find(e => e.status === 'upcoming');
  const nextVax = mockVaccines.find(v => v.status === 'upcoming');

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="animate-slide-up">
            <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">Life-Sync Dashboard</div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Namaste, <span className="text-neon-pink">{profile.full_name}</span> 🌸
            </h1>
            <p className="text-white/50 text-sm mt-1">{profile.district}, {profile.state}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('sakhi')}
              className="btn-neon-pink text-white text-sm font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Heart size={14} /> Ask Sakhi
            </button>
            <button className="glass text-white/70 text-sm font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 hover:text-white transition-all">
              <Bell size={14} /> Alerts
            </button>
          </div>
        </div>

        {/* Priority Action Card */}
        {nextAction && (
          <div className="glass rounded-2xl p-5 mb-6 animate-slide-up"
            style={{ border: '1px solid rgba(255,0,122,0.4)', background: 'rgba(255,0,122,0.06)' }}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse"
                  style={{ background: 'rgba(255,0,122,0.2)', border: '1px solid rgba(255,0,122,0.5)' }}>
                  <Zap size={22} className="text-neon-pink" />
                </div>
                <div>
                  <div className="text-[10px] text-neon-pink tracking-widest uppercase font-bold mb-0.5">Next Critical Action</div>
                  <div className="text-lg font-bold text-white">{nextAction.event_label}</div>
                  <div className="text-sm text-white/50">
                    Scheduled: {new Date(nextAction.scheduled_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
              <button className="glass text-neon-pink text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1 hover:bg-white/10 transition-all flex-shrink-0"
                style={{ border: '1px solid rgba(255,0,122,0.3)' }}>
                Schedule <ChevronRight size={12} />
              </button>
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Weeks Pregnant', value: profile.weeks_pregnant, unit: 'weeks', color: '#FF007A', sub: `${weeksLeft}w remaining` },
            { label: 'ANC Visits', value: `${completedANC}/${mockANCTimeline.filter(e => e.event_type==='anc_visit').length}`, unit: '', color: '#00E5FF', sub: 'completed' },
            { label: 'Vaccines Done', value: `${completedVax}/${mockVaccines.length}`, unit: '', color: '#00FF87', sub: 'child immunized' },
            { label: 'Health Score', value: '87', unit: '%', color: '#FFB800', sub: 'compliance rate' },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-2xl p-4 card-hover">
              <div className="text-xs text-white/40 mb-1 font-medium">{stat.label}</div>
              <div className="text-2xl font-bold mb-0.5" style={{ color: stat.color }}>
                {stat.value}<span className="text-sm ml-0.5 font-normal">{stat.unit}</span>
              </div>
              <div className="text-xs text-white/40">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Pregnancy progress */}
          <div className="glass rounded-2xl p-6 card-hover">
            <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-4">Pregnancy Progress</div>
            <div className="flex items-center gap-5 mb-5">
              <div className="relative flex-shrink-0">
                <ProgressRing pct={pct} size={90} stroke={7} color="#FF007A" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-neon-pink">{pct}%</span>
                  <span className="text-[9px] text-white/40">complete</span>
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-0.5">Week {profile.weeks_pregnant}</div>
                <div className="text-sm text-white/50">of 40 weeks</div>
                <div className="text-xs text-neon-pink mt-2 font-semibold">EDD: {new Date(profile.edd).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-white/8 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #FF007A, #FF6B9D)' }} />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-white/30">1st Trimester</span>
              <span className="text-[10px] text-white/30">3rd Trimester</span>
            </div>
            {profile.high_risk && (
              <div className="mt-4 flex items-center gap-2 p-2 rounded-lg status-red text-xs">
                <AlertTriangle size={12} /> High-Risk Pregnancy — Extra monitoring required
              </div>
            )}
          </div>

          {/* Next vaccine */}
          {nextVax && (
            <div className="glass rounded-2xl p-6 card-hover">
              <div className="text-xs text-neon-green tracking-widest uppercase font-semibold mb-4">Next Vaccination</div>
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{ background: 'rgba(0,255,135,0.12)', border: '2px solid rgba(0,255,135,0.3)' }}>
                  <Baby size={28} className="text-neon-green" />
                </div>
                <div className="text-xl font-bold text-white mb-1">{nextVax.vaccine_name}</div>
                <div className="text-sm text-white/50 mb-1">Dose {nextVax.dose_number}</div>
                <div className="text-neon-green text-sm font-semibold">
                  {new Date(nextVax.scheduled_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
                </div>
              </div>
              <button
                onClick={() => onNavigate('schemes')}
                className="w-full mt-2 glass text-neon-green text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-white/8 transition-all"
                style={{ border: '1px solid rgba(0,255,135,0.3)' }}
              >
                Find Vaccination Center <ArrowRight size={14} />
              </button>
            </div>
          )}

          {/* Daily tip */}
          <div className="glass rounded-2xl p-6 card-hover">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs text-neon-amber tracking-widest uppercase font-semibold">Today's Tip</div>
              <button className="w-7 h-7 rounded-lg flex items-center justify-center glass hover:bg-white/10 transition-all text-white/50 hover:text-neon-cyan">
                <Volume2 size={13} />
              </button>
            </div>
            <div className="text-sm text-white/70 leading-relaxed mb-4">
              {weeklyTips[profile.weeks_pregnant % weeklyTips.length]}
            </div>
            <div className="flex items-center gap-2 p-3 rounded-xl"
              style={{ background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)' }}>
              <TrendingUp size={14} className="text-neon-amber flex-shrink-0" />
              <span className="text-xs text-white/60">Week {profile.weeks_pregnant} — Second Trimester</span>
            </div>
          </div>
        </div>

        {/* Tabs: Timeline / Vaccines / Tips */}
        <div className="mt-8">
          <div className="flex gap-2 mb-6 glass rounded-xl p-1 w-fit">
            {(['timeline', 'vaccines', 'tips'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 capitalize ${
                  activeTab === tab
                    ? 'bg-white/10 text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                {tab === 'timeline' ? 'ANC Timeline' : tab === 'vaccines' ? 'Vaccines' : 'Nutrition Tips'}
              </button>
            ))}
          </div>

          {activeTab === 'timeline' && (
            <div className="glass rounded-2xl p-6">
              <div className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Calendar size={16} className="text-neon-pink" />
                Antenatal Care Timeline
              </div>
              <div className="space-y-3">
                {mockANCTimeline.map((item, i) => {
                  const Icon = ancIcon[item.event_type] || Calendar;
                  const color = ancStatusColor[item.status];
                  return (
                    <div key={item.id}
                      className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                        item.status === 'completed' ? 'opacity-70' : 'opacity-100'
                      }`}
                      style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
                        <Icon size={14} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{item.event_label}</div>
                        <div className="text-xs text-white/40">
                          {new Date(item.scheduled_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                        {ancStatusLabel[item.status]}
                      </span>
                      {item.status === 'completed' && <CheckCircle size={14} style={{ color: '#00FF87' }} />}
                      {item.status === 'upcoming' && <Clock size={14} style={{ color: '#00E5FF' }} />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'vaccines' && (
            <div className="glass rounded-2xl p-6">
              <div className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Shield size={16} className="text-neon-green" />
                National Immunization Schedule — Aryan Sharma
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mockVaccines.map(v => (
                  <div key={v.id}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{
                      background: v.status === 'completed' ? 'rgba(0,255,135,0.06)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${v.status === 'completed' ? 'rgba(0,255,135,0.2)' : 'rgba(255,255,255,0.06)'}`,
                    }}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                      v.status === 'completed' ? 'text-neon-green' : 'text-white/30'
                    }`}
                      style={{
                        background: v.status === 'completed' ? 'rgba(0,255,135,0.15)' : 'rgba(255,255,255,0.05)',
                        border: `1px solid ${v.status === 'completed' ? 'rgba(0,255,135,0.3)' : 'rgba(255,255,255,0.08)'}`,
                      }}>
                      {v.dose_number}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold ${v.status === 'completed' ? 'text-white' : 'text-white/60'}`}>
                        {v.vaccine_name}
                      </div>
                      <div className="text-xs text-white/30">
                        {new Date(v.scheduled_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      v.status === 'completed' ? 'status-green' : 'status-yellow'
                    }`}>
                      {v.status === 'completed' ? 'Done' : 'Due'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="glass rounded-2xl p-6">
              <div className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={16} className="text-neon-amber" />
                Nutrition & Wellness Guide — Week {profile.weeks_pregnant}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Iron & Folate', desc: 'Take IFA tablets daily. Eat spinach, beans, jaggery, dates.', icon: Droplets, color: '#FF007A' },
                  { title: 'Calcium', desc: 'Drink 3 cups of milk or consume curd, paneer, ragi daily.', icon: Activity, color: '#00E5FF' },
                  { title: 'Protein', desc: 'Include dal, eggs, fish, nuts in every major meal.', icon: Zap, color: '#00FF87' },
                  { title: 'Hydration', desc: 'Drink 8–10 glasses of clean water. Avoid salty or processed foods.', icon: Droplets, color: '#FFB800' },
                  { title: 'Rest & Sleep', desc: 'Sleep 8 hours. Lie on your left side for optimal blood flow.', icon: Heart, color: '#FF007A' },
                  { title: 'Gentle Movement', desc: 'Walk 20 minutes daily. Prenatal yoga reduces labor pain.', icon: TrendingUp, color: '#00E5FF' },
                ].map(tip => (
                  <div key={tip.title} className="flex gap-3 p-4 rounded-xl glass card-hover">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${tip.color}15`, border: `1px solid ${tip.color}25` }}>
                      <tip.icon size={16} style={{ color: tip.color }} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">{tip.title}</div>
                      <div className="text-xs text-white/50 leading-relaxed">{tip.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Government Schemes', icon: Star, color: '#FFB800', page: 'schemes' },
            { label: 'Emergency Cards', icon: Shield, color: '#FF007A', page: 'emergency' },
            { label: 'Ask Sakhi AI', icon: Heart, color: '#00E5FF', page: 'sakhi' },
            { label: 'Find Facilities', icon: Calendar, color: '#00FF87', page: 'schemes' },
          ].map(link => (
            <button
              key={link.label}
              onClick={() => onNavigate(link.page)}
              className="glass rounded-2xl p-4 card-hover flex flex-col items-center gap-2 text-center"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}>
                <link.icon size={18} style={{ color: link.color }} />
              </div>
              <span className="text-xs font-semibold text-white/70">{link.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

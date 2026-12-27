import { useState } from 'react';
import {
  TrendingUp, Users, AlertTriangle, Activity, Shield, Star,
  MapPin, BarChart2, ChevronUp, ChevronDown, Minus, Calendar,
  Eye, Zap
} from 'lucide-react';
import { mockAdminStats } from '../lib/mockData';

function ProgressBar({ value, max = 100, color }: { value: number; max?: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="h-2 w-full rounded-full bg-white/8 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

function Trend({ dir }: { dir: 'up' | 'down' | 'same' }) {
  if (dir === 'up') return <span className="flex items-center gap-0.5 text-[10px] font-bold text-neon-green"><ChevronUp size={10} />+3.2%</span>;
  if (dir === 'down') return <span className="flex items-center gap-0.5 text-[10px] font-bold text-neon-pink"><ChevronDown size={10} />-1.8%</span>;
  return <span className="flex items-center gap-0.5 text-[10px] font-bold text-white/30"><Minus size={10} />0%</span>;
}

const kpiData = [
  { label: 'Total Mothers', value: '1,247', icon: Users, color: '#FF007A', trend: 'up' as const, sub: 'registered' },
  { label: 'ANC Compliance', value: '72%', icon: Activity, color: '#00E5FF', trend: 'up' as const, sub: '897 mothers' },
  { label: 'Vaccine Adherence', value: '84%', icon: Shield, color: '#00FF87', trend: 'up' as const, sub: '1,047 children' },
  { label: 'High Risk Cases', value: '89', icon: AlertTriangle, color: '#FF007A', trend: 'down' as const, sub: 'active alerts' },
  { label: 'Scheme Enrollment', value: '61%', icon: Star, color: '#FFB800', trend: 'up' as const, sub: '761 enrolled' },
  { label: 'ASHA Workers', value: '34', icon: Users, color: '#00E5FF', trend: 'same' as const, sub: 'active this week' },
];

const weeklyData = [
  { week: 'W1', anc: 65, vaccines: 78, schemes: 52 },
  { week: 'W2', anc: 70, vaccines: 80, schemes: 58 },
  { week: 'W3', anc: 68, vaccines: 82, schemes: 60 },
  { week: 'W4', anc: 72, vaccines: 84, schemes: 61 },
];

const barMax = 100;

export default function AdminDashboard() {
  const [activeDistrict, setActiveDistrict] = useState<string | null>(null);
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter'>('month');

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-16">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">Admin Intelligence</div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">District Analytics Dashboard</h1>
              <p className="text-white/50 text-sm mt-1">Delhi NCR · May 2026 · Real-time data</p>
            </div>
            <div className="flex items-center gap-2">
              {(['week', 'month', 'quarter'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize ${
                    period === p ? 'glass-md text-white' : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Alert banner */}
        {mockAdminStats.redFlagAlerts > 0 && (
          <div className="glass rounded-2xl p-4 mb-6 flex items-center justify-between"
            style={{ border: '1px solid rgba(255,0,122,0.4)', background: 'rgba(255,0,122,0.06)' }}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center animate-pulse"
                style={{ background: 'rgba(255,0,122,0.2)', border: '1px solid rgba(255,0,122,0.4)' }}>
                <Zap size={16} className="text-neon-pink" />
              </div>
              <div>
                <div className="text-sm font-bold text-neon-pink">{mockAdminStats.redFlagAlerts} Active Emergency Alerts</div>
                <div className="text-xs text-white/50">Across {mockAdminStats.districts.length} districts — requires immediate review</div>
              </div>
            </div>
            <button className="glass text-neon-pink text-xs font-bold px-4 py-2 rounded-xl hover:bg-white/8 transition-all"
              style={{ border: '1px solid rgba(255,0,122,0.3)' }}>
              Review All
            </button>
          </div>
        )}

        {/* KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {kpiData.map(kpi => (
            <div key={kpi.label} className="glass rounded-2xl p-4 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${kpi.color}15`, border: `1px solid ${kpi.color}25` }}>
                  <kpi.icon size={14} style={{ color: kpi.color }} />
                </div>
                <Trend dir={kpi.trend} />
              </div>
              <div className="text-xl font-bold text-white mb-0.5" style={{ textShadow: `0 0 20px ${kpi.color}40` }}>
                {kpi.value}
              </div>
              <div className="text-[10px] text-white/40">{kpi.label}</div>
              <div className="text-[10px] text-white/25">{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Bar chart */}
          <div className="lg:col-span-2 glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">Compliance Trends</div>
                <div className="text-base font-bold text-white">Weekly Performance</div>
              </div>
              <div className="flex items-center gap-4 text-[10px]">
                <span className="flex items-center gap-1 text-white/50"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#00E5FF' }} />ANC</span>
                <span className="flex items-center gap-1 text-white/50"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#00FF87' }} />Vaccines</span>
                <span className="flex items-center gap-1 text-white/50"><span className="w-2 h-2 rounded-full inline-block" style={{ background: '#FFB800' }} />Schemes</span>
              </div>
            </div>
            <div className="flex items-end gap-4 h-40">
              {weeklyData.map((d, i) => (
                <div key={d.week} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end h-32">
                    {[
                      { value: d.anc, color: '#00E5FF' },
                      { value: d.vaccines, color: '#00FF87' },
                      { value: d.schemes, color: '#FFB800' },
                    ].map((bar, j) => (
                      <div
                        key={j}
                        className="flex-1 rounded-t-sm transition-all duration-1000"
                        style={{
                          height: `${(bar.value / barMax) * 100}%`,
                          background: bar.color,
                          opacity: i === weeklyData.length - 1 ? 1 : 0.5,
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-[10px] text-white/30">{d.week}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Missed vaccines */}
          <div className="glass rounded-2xl p-6">
            <div className="text-xs text-neon-pink tracking-widest uppercase font-semibold mb-1">Critical Gap</div>
            <div className="text-base font-bold text-white mb-5">Missed Vaccines</div>
            <div className="flex flex-col items-center justify-center gap-3 py-4">
              <div className="text-5xl font-bold text-neon-pink">{mockAdminStats.missedVaccines}</div>
              <div className="text-sm text-white/50">children with overdue vaccines</div>
              <div className="w-full h-px bg-white/8 my-2" />
              {[
                { label: 'MR Vaccine', count: 48, color: '#FF007A' },
                { label: 'DPT Booster', count: 37, color: '#FFB800' },
                { label: 'OPV Doses', count: 29, color: '#00E5FF' },
                { label: 'Hib Series', count: 25, color: '#00FF87' },
              ].map(v => (
                <div key={v.label} className="w-full">
                  <div className="flex justify-between text-xs text-white/60 mb-1">
                    <span>{v.label}</span>
                    <span style={{ color: v.color }}>{v.count}</span>
                  </div>
                  <ProgressBar value={v.count} max={60} color={v.color} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* District table */}
        <div className="glass rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">District Intelligence</div>
              <div className="text-base font-bold text-white">Compliance by District</div>
            </div>
            <button className="glass text-white/50 text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:text-white hover:bg-white/8 transition-all">
              <BarChart2 size={12} /> Export Report
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[10px] text-white/30 uppercase tracking-widest border-b border-white/8">
                  <th className="text-left pb-3 font-semibold">District</th>
                  <th className="text-center pb-3 font-semibold">Mothers</th>
                  <th className="text-left pb-3 font-semibold w-32">ANC Compliance</th>
                  <th className="text-left pb-3 font-semibold w-32">High Risk</th>
                  <th className="text-center pb-3 font-semibold">Status</th>
                  <th className="text-center pb-3 font-semibold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {mockAdminStats.districts.map(d => {
                  const complianceColor = d.compliance >= 75 ? '#00FF87' : d.compliance >= 60 ? '#FFB800' : '#FF007A';
                  const riskStatus = d.risk > 20 ? 'red' : d.risk > 15 ? 'yellow' : 'green';
                  const riskStatusConfig = {
                    red: { label: 'High', color: '#FF007A', bg: 'rgba(255,0,122,0.1)' },
                    yellow: { label: 'Medium', color: '#FFB800', bg: 'rgba(255,184,0,0.1)' },
                    green: { label: 'Low', color: '#00FF87', bg: 'rgba(0,255,135,0.1)' },
                  };
                  const rc = riskStatusConfig[riskStatus];
                  return (
                    <tr
                      key={d.name}
                      onClick={() => setActiveDistrict(activeDistrict === d.name ? null : d.name)}
                      className={`cursor-pointer transition-all ${activeDistrict === d.name ? 'bg-white/5' : 'hover:bg-white/3'}`}
                    >
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <MapPin size={12} className="text-white/30" />
                          <span className="text-sm text-white font-medium">{d.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center text-sm text-white/70">{d.mothers}</td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <ProgressBar value={d.compliance} color={complianceColor} />
                          <span className="text-xs font-bold flex-shrink-0" style={{ color: complianceColor, minWidth: '32px' }}>
                            {d.compliance}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <ProgressBar value={d.risk} max={50} color={rc.color} />
                          <span className="text-xs font-bold flex-shrink-0" style={{ color: rc.color, minWidth: '16px' }}>
                            {d.risk}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 text-center">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ background: rc.bg, color: rc.color, border: `1px solid ${rc.color}30` }}>
                          {rc.label} Risk
                        </span>
                      </td>
                      <td className="py-3 text-center">
                        <Eye size={12} className="text-white/20 inline hover:text-neon-cyan transition-colors" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ASHA performance + scheme penetration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6">
            <div className="text-xs text-neon-green tracking-widest uppercase font-semibold mb-1">Worker Intelligence</div>
            <div className="text-base font-bold text-white mb-5">ASHA Performance</div>
            <div className="space-y-4">
              {[
                { name: 'Savita (Mehrauli)', visits: 92, color: '#00FF87' },
                { name: 'Pushpa (Tughlakabad)', visits: 78, color: '#00FF87' },
                { name: 'Rekha (Lado Sarai)', visits: 65, color: '#FFB800' },
                { name: 'Anita (Khanpur)', visits: 58, color: '#FFB800' },
                { name: 'Meena (Deoli)', visits: 43, color: '#FF007A' },
              ].map(w => (
                <div key={w.name}>
                  <div className="flex justify-between text-xs text-white/60 mb-1.5">
                    <span>{w.name}</span>
                    <span style={{ color: w.color }} className="font-bold">{w.visits}% visits</span>
                  </div>
                  <ProgressBar value={w.visits} color={w.color} />
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <div className="text-xs text-neon-amber tracking-widest uppercase font-semibold mb-1">Benefits Intelligence</div>
            <div className="text-base font-bold text-white mb-5">Scheme Penetration</div>
            <div className="space-y-4">
              {[
                { name: 'PMMVY', enrolled: 74, total: 100, color: '#FF007A' },
                { name: 'JSY', enrolled: 81, total: 100, color: '#00E5FF' },
                { name: 'JSSK', enrolled: 67, total: 100, color: '#00FF87' },
                { name: 'POSHAN', enrolled: 58, total: 100, color: '#FFB800' },
                { name: 'RBSK', enrolled: 45, total: 100, color: '#00E5FF' },
              ].map(s => (
                <div key={s.name}>
                  <div className="flex justify-between text-xs text-white/60 mb-1.5">
                    <span>{s.name}</span>
                    <span style={{ color: s.color }} className="font-bold">{s.enrolled}% enrolled</span>
                  </div>
                  <ProgressBar value={s.enrolled} color={s.color} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { title: 'Red Flag Alerts This Month', value: mockAdminStats.redFlagAlerts, color: '#FF007A', icon: AlertTriangle, sub: '18 resolved, 5 pending' },
            { title: 'ANC Compliance Rate', value: `${mockAdminStats.ancCompliance}%`, color: '#00E5FF', icon: Activity, sub: 'Target: 85% by Q3 2026' },
            { title: 'Scheme Enrollment Gap', value: `${100 - mockAdminStats.schemeEnrollment}%`, color: '#FFB800', icon: Calendar, sub: '486 mothers not yet enrolled' },
          ].map(card => (
            <div key={card.title} className="glass rounded-2xl p-5 card-hover">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${card.color}15`, border: `1px solid ${card.color}25` }}>
                <card.icon size={18} style={{ color: card.color }} />
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: card.color }}>{card.value}</div>
              <div className="text-xs font-semibold text-white mb-1">{card.title}</div>
              <div className="text-[10px] text-white/35">{card.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

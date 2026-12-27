import { useState } from 'react';
import {
  Users, AlertTriangle, CheckCircle, Clock, Phone, MapPin,
  ChevronRight, Filter, Search, Calendar, Activity, Home,
  Bell, TrendingUp, Zap
} from 'lucide-react';
import { mockASHAMothers } from '../lib/mockData';

interface Props {
  onNavigate: (page: string) => void;
}

const statusConfig = {
  green: { label: 'Compliant', dot: '#00FF87', bg: 'rgba(0,255,135,0.1)', border: 'rgba(0,255,135,0.3)', text: '#00FF87' },
  yellow: { label: 'Due Soon', dot: '#FFB800', bg: 'rgba(255,184,0,0.1)', border: 'rgba(255,184,0,0.3)', text: '#FFB800' },
  red: { label: 'Overdue / High Risk', dot: '#FF007A', bg: 'rgba(255,0,122,0.1)', border: 'rgba(255,0,122,0.3)', text: '#FF007A' },
};

export default function ASHAPortal({ onNavigate }: Props) {
  const [filter, setFilter] = useState<'all' | 'red' | 'yellow' | 'green'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = mockASHAMothers.filter(m => {
    const matchStatus = filter === 'all' || m.status === filter;
    const matchSearch = m.full_name.toLowerCase().includes(search.toLowerCase()) ||
      m.village.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const selectedMother = mockASHAMothers.find(m => m.id === selected);
  const redCount = mockASHAMothers.filter(m => m.status === 'red').length;
  const yellowCount = mockASHAMothers.filter(m => m.status === 'yellow').length;
  const greenCount = mockASHAMothers.filter(m => m.status === 'green').length;

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-1">ASHA Command Center</div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Household Registry</h1>
              <p className="text-white/50 text-sm mt-1">Mehrauli Village Block · 8 households assigned</p>
            </div>
            <button className="btn-neon-pink text-white text-sm font-semibold px-5 py-2 rounded-xl flex items-center gap-1.5 w-fit">
              <Bell size={14} /> Send Bulk Reminder
            </button>
          </div>
        </div>

        {/* Status summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { status: 'red', count: redCount, icon: AlertTriangle, label: 'High Risk' },
            { status: 'yellow', count: yellowCount, icon: Clock, label: 'Due Soon' },
            { status: 'green', count: greenCount, icon: CheckCircle, label: 'Compliant' },
          ].map(s => {
            const cfg = statusConfig[s.status as keyof typeof statusConfig];
            return (
              <button
                key={s.status}
                onClick={() => setFilter(filter === s.status ? 'all' : s.status as typeof filter)}
                className={`glass rounded-2xl p-4 card-hover flex flex-col items-center gap-2 transition-all ${
                  filter === s.status ? 'ring-1' : ''
                }`}
                style={filter === s.status ? { ringColor: cfg.dot } : {}}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                  <s.icon size={16} style={{ color: cfg.dot }} />
                </div>
                <div className="text-2xl font-bold" style={{ color: cfg.dot }}>{s.count}</div>
                <div className="text-xs text-white/50">{s.label}</div>
              </button>
            );
          })}
        </div>

        {/* Priority alert */}
        {redCount > 0 && (
          <div className="glass rounded-2xl p-4 mb-6 flex items-center gap-3 animate-pulse-neon"
            style={{ border: '1px solid rgba(255,0,122,0.4)', background: 'rgba(255,0,122,0.06)' }}>
            <AlertTriangle size={18} className="text-neon-pink flex-shrink-0" />
            <div>
              <div className="text-sm font-bold text-neon-pink">Priority Alert</div>
              <div className="text-xs text-white/60">{redCount} households require immediate follow-up today. Check red-flagged entries first.</div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Mother list */}
          <div className="lg:col-span-3">
            {/* Search + filter */}
            <div className="flex gap-3 mb-4">
              <div className="flex-1 glass rounded-xl flex items-center gap-2 px-3 py-2"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                <Search size={14} className="text-white/30 flex-shrink-0" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search name or village..."
                  className="bg-transparent text-white text-sm placeholder-white/30 outline-none flex-1"
                />
              </div>
              <button
                onClick={() => setFilter('all')}
                className={`glass px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  filter === 'all' ? 'text-neon-cyan' : 'text-white/40 hover:text-white/70'
                }`}>
                <Filter size={12} /> All
              </button>
            </div>

            <div className="space-y-3">
              {filtered.map(mother => {
                const cfg = statusConfig[mother.status as keyof typeof statusConfig];
                const isSelected = selected === mother.id;
                return (
                  <div
                    key={mother.id}
                    onClick={() => setSelected(isSelected ? null : mother.id)}
                    className={`glass rounded-2xl p-4 cursor-pointer transition-all ${
                      isSelected ? 'ring-1' : 'card-hover'
                    }`}
                    style={isSelected ? { ringColor: cfg.dot, borderColor: cfg.border } : {}}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {/* Status light */}
                        <div className="relative flex-shrink-0">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                            <Home size={16} style={{ color: cfg.dot }} />
                          </div>
                          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-space-900"
                            style={{ background: cfg.dot }} />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{mother.full_name}</div>
                          <div className="text-xs text-white/50 flex items-center gap-2">
                            <MapPin size={10} className="text-white/30" />
                            {mother.village}
                            <span className="text-white/20">·</span>
                            {mother.stage === 'pregnancy' ? `${mother.weeks}w pregnant` : `Child ${mother.child_age}`}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ background: cfg.bg, color: cfg.dot, border: `1px solid ${cfg.border}` }}>
                          {cfg.label}
                        </span>
                        <span className="text-[10px] text-white/30">
                          Last: {new Date(mother.last_visit).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/6">
                      <div className="flex items-center gap-2">
                        {mother.status === 'red' && <AlertTriangle size={12} className="text-neon-pink flex-shrink-0" />}
                        {mother.status === 'yellow' && <Clock size={12} className="text-neon-amber flex-shrink-0" />}
                        {mother.status === 'green' && <CheckCircle size={12} className="text-neon-green flex-shrink-0" />}
                        <span className="text-xs text-white/60">{mother.next_action}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              {filtered.length === 0 && (
                <div className="glass rounded-2xl p-8 text-center text-white/30 text-sm">
                  No households match your filter.
                </div>
              )}
            </div>
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2 space-y-4">
            {selectedMother ? (
              <>
                <div className="glass rounded-2xl p-5">
                  <div className="text-xs text-neon-cyan tracking-widest uppercase font-semibold mb-4">Household Detail</div>
                  {(() => {
                    const cfg = statusConfig[selectedMother.status as keyof typeof statusConfig];
                    return (
                      <>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                            <Users size={20} style={{ color: cfg.dot }} />
                          </div>
                          <div>
                            <div className="text-base font-bold text-white">{selectedMother.full_name}</div>
                            <div className="text-xs" style={{ color: cfg.dot }}>{cfg.label}</div>
                          </div>
                        </div>

                        <div className="space-y-3 mb-5">
                          {[
                            { icon: MapPin, label: 'Village', value: selectedMother.village },
                            { icon: Activity, label: 'Stage', value: selectedMother.stage === 'pregnancy' ? `Pregnancy (${selectedMother.weeks} weeks)` : `${selectedMother.stage} — ${selectedMother.child_age}` },
                            { icon: Calendar, label: 'Last Visit', value: new Date(selectedMother.last_visit).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }) },
                          ].map(item => (
                            <div key={item.label} className="flex items-start gap-2.5">
                              <item.icon size={13} className="text-white/30 mt-0.5 flex-shrink-0" />
                              <div>
                                <div className="text-[10px] text-white/30 uppercase tracking-wider">{item.label}</div>
                                <div className="text-xs text-white/80 font-medium">{item.value}</div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-3 rounded-xl mb-4"
                          style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                          <div className="text-xs font-bold mb-1" style={{ color: cfg.dot }}>Required Action</div>
                          <div className="text-xs text-white/70">{selectedMother.next_action}</div>
                        </div>

                        <div className="flex gap-2">
                          <a href="tel:102" className="flex-1 btn-neon-pink text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                            <Phone size={12} /> Call
                          </a>
                          <button className="flex-1 glass text-neon-cyan text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:bg-white/8 transition-all"
                            style={{ border: '1px solid rgba(0,229,255,0.3)' }}>
                            <Calendar size={12} /> Schedule Visit
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </div>

                {/* Quick actions */}
                <div className="glass rounded-2xl p-5">
                  <div className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">Quick Actions</div>
                  <div className="space-y-2">
                    {[
                      { label: 'Mark Visit Completed', icon: CheckCircle, color: '#00FF87' },
                      { label: 'Flag as High Risk', icon: AlertTriangle, color: '#FF007A' },
                      { label: 'Send Vaccine Reminder', icon: Bell, color: '#FFB800' },
                      { label: 'Escalate to PHC', icon: Zap, color: '#00E5FF' },
                    ].map(a => (
                      <button key={a.label} className="w-full flex items-center gap-2.5 p-2.5 rounded-xl glass text-xs font-medium text-white/70 hover:text-white hover:bg-white/8 transition-all text-left">
                        <a.icon size={12} style={{ color: a.color }} />
                        {a.label}
                        <ChevronRight size={10} className="ml-auto opacity-40" />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="glass rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.2)' }}>
                  <Users size={24} className="text-neon-cyan opacity-50" />
                </div>
                <div className="text-sm text-white/40">Select a household to view details and take actions</div>
              </div>
            )}

            {/* ASHA stats */}
            <div className="glass rounded-2xl p-5">
              <div className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-3">Your Stats — May 2026</div>
              <div className="space-y-3">
                {[
                  { label: 'Visits Completed', value: '12/15', color: '#00FF87', pct: 80 },
                  { label: 'Vaccines Facilitated', value: '9', color: '#00E5FF', pct: 75 },
                  { label: 'Schemes Enrolled', value: '6', color: '#FFB800', pct: 60 },
                  { label: 'Red Flags Escalated', value: '2', color: '#FF007A', pct: 100 },
                ].map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs text-white/60 mb-1">
                      <span>{s.label}</span>
                      <span style={{ color: s.color }}>{s.value}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${s.pct}%`, background: s.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('admin')}
              className="w-full glass rounded-xl py-3 text-sm font-semibold text-white/60 hover:text-white flex items-center justify-center gap-2 hover:bg-white/8 transition-all"
            >
              <TrendingUp size={14} /> View District Analytics <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

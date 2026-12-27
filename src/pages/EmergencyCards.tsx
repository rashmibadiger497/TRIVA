import { useState } from 'react';
import {
  Shield, Phone, AlertTriangle, ChevronRight, ChevronDown,
  Wifi, WifiOff, Heart, Activity, Baby, Droplets
} from 'lucide-react';
import { mockEmergencyCards } from '../lib/mockData';

const categoryIcons: Record<string, React.ElementType> = {
  'Maternal Emergency': Heart,
  'Newborn Emergency': Baby,
  'Pregnancy Emergency': Activity,
  'Child Emergency': Droplets,
};

export default function EmergencyCards() {
  const [expanded, setExpanded] = useState<string | null>('e1');
  const [offline] = useState(false);

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-16">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="text-xs text-neon-pink tracking-widest uppercase font-semibold mb-1">Emergency Survival Network</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Emergency Cards</h1>
          <p className="text-white/50 text-sm mb-4">Life-saving guides available offline. Know what to do before help arrives.</p>

          {/* Offline indicator */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
              style={{
                background: offline ? 'rgba(255,184,0,0.1)' : 'rgba(0,255,135,0.1)',
                border: `1px solid ${offline ? 'rgba(255,184,0,0.3)' : 'rgba(0,255,135,0.3)'}`,
              }}>
              {offline
                ? <WifiOff size={13} className="text-neon-amber" />
                : <Wifi size={13} className="text-neon-green" />}
              <span className="text-xs font-semibold" style={{ color: offline ? '#FFB800' : '#00FF87' }}>
                {offline ? 'Offline Mode — Cached Cards Available' : 'All Cards Available Offline'}
              </span>
            </div>
          </div>
        </div>

        {/* Emergency quick dial */}
        <div className="glass rounded-2xl p-4 mb-8"
          style={{ border: '1px solid rgba(255,0,122,0.3)', background: 'rgba(255,0,122,0.05)' }}>
          <div className="text-xs text-neon-pink font-bold tracking-widest uppercase mb-3">Quick Emergency Dial</div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: '102', desc: 'Ambulance', color: '#FF007A' },
              { label: '108', desc: 'Emergency', color: '#FF007A' },
              { label: '104', desc: 'Health Helpline', color: '#FFB800' },
              { label: '181', desc: 'Women Helpline', color: '#00E5FF' },
            ].map(e => (
              <a
                key={e.label}
                href={`tel:${e.label}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all hover:opacity-80 active:scale-95"
                style={{ background: `${e.color}15`, border: `1px solid ${e.color}40`, color: e.color }}
              >
                <Phone size={13} />
                <div>
                  <div className="text-sm font-bold leading-none">{e.label}</div>
                  <div className="text-[9px] opacity-70">{e.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {mockEmergencyCards.map(card => {
            const CategoryIcon = categoryIcons[card.category] || Shield;
            const isExpanded = expanded === card.id;

            return (
              <div
                key={card.id}
                className="glass rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  border: `1px solid ${card.color}${isExpanded ? '50' : '25'}`,
                  background: isExpanded ? `${card.color}05` : undefined,
                }}
              >
                <button
                  onClick={() => setExpanded(isExpanded ? null : card.id)}
                  className="w-full p-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${card.color}15`,
                        border: `1px solid ${card.color}35`,
                        boxShadow: isExpanded ? `0 0 20px ${card.color}30` : 'none',
                      }}
                    >
                      <CategoryIcon size={22} style={{ color: card.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-base font-bold text-white">{card.title}</span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: card.severity === 'critical' ? 'rgba(255,0,122,0.15)' : 'rgba(255,184,0,0.15)',
                            color: card.severity === 'critical' ? '#FF007A' : '#FFB800',
                            border: `1px solid ${card.severity === 'critical' ? 'rgba(255,0,122,0.3)' : 'rgba(255,184,0,0.3)'}`,
                          }}
                        >
                          {card.severity === 'critical' ? '⚠ Critical' : card.severity === 'high' ? 'High Priority' : 'Medium'}
                        </span>
                      </div>
                      <div className="text-xs text-white/50">{card.category}</div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    {isExpanded ? <ChevronDown size={18} className="text-white/40" /> : <ChevronRight size={18} className="text-white/40" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-0 border-t border-white/8 animate-fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5">
                      {/* Warning signs */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle size={13} style={{ color: card.color }} />
                          <span className="text-xs font-bold uppercase tracking-widest text-white/50">Warning Signs</span>
                        </div>
                        <div className="space-y-2">
                          {card.signs.map((sign, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-white/75">
                              <span className="text-neon-pink mt-0.5 font-bold flex-shrink-0">•</span>
                              {sign}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Shield size={13} className="text-neon-green" />
                          <span className="text-xs font-bold uppercase tracking-widest text-white/50">Immediate Actions</span>
                        </div>
                        <div className="space-y-2">
                          {card.actions.map((action, i) => (
                            <div key={i} className="flex items-start gap-2.5">
                              <span
                                className="text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                                style={{ background: `${card.color}20`, color: card.color, border: `1px solid ${card.color}30` }}
                              >
                                {i + 1}
                              </span>
                              <span className="text-sm text-white/80">{action}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Emergency call */}
                    <div className="mt-5 flex gap-3">
                      <a
                        href={`tel:${card.emergency_number}`}
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 active:scale-95"
                        style={{
                          background: `linear-gradient(135deg, ${card.color}, ${card.color}BB)`,
                          boxShadow: `0 0 20px ${card.color}40`,
                        }}
                      >
                        <Phone size={16} /> Call {card.emergency_number} Now
                      </a>
                      <button className="glass text-white/60 text-sm font-semibold px-4 py-3 rounded-xl flex items-center gap-2 hover:text-white hover:bg-white/8 transition-all">
                        <WifiOff size={14} /> Save Offline
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 glass rounded-2xl p-5 text-center"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <Shield size={18} className="text-neon-cyan mx-auto mb-2 opacity-50" />
          <p className="text-xs text-white/35 leading-relaxed">
            These emergency cards are based on verified MoHFW and WHO clinical protocols. They provide first-response guidance only and are not a substitute for professional emergency medical care. Always call emergency services (102/108) in life-threatening situations.
          </p>
        </div>
      </div>
    </div>
  );
}

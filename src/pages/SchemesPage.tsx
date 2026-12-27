import { useState } from 'react';
import {
  Star, ChevronDown, ChevronUp, CheckCircle, FileText,
  MapPin, Phone, Search, Building, Activity, Users, Zap, Calendar
} from 'lucide-react';
import { mockSchemes } from '../lib/mockData';

const facilities = [
  { name: 'Safdarjung Hospital', type: 'District Hospital', dist: '2.1 km', phone: '011-26707444', services: ['Delivery', 'Neonatal ICU', 'ANC Clinic'] },
  { name: 'PHC Mehrauli', type: 'Primary Health Centre', dist: '0.8 km', phone: '011-26641234', services: ['ANC', 'Immunization', 'IFA Tablets'] },
  { name: 'CHC Dwarka', type: 'Community Health Centre', dist: '4.2 km', phone: '011-25082345', services: ['C-Section', 'Blood Bank', 'USG'] },
  { name: 'Anganwadi Lajpat Nagar', type: 'Anganwadi Centre', dist: '1.4 km', phone: '011-29812222', services: ['Nutrition Supplements', 'Child Development', 'Counseling'] },
];

export default function SchemesPage() {
  const [expanded, setExpanded] = useState<string | null>('s1');
  const [activeTab, setActiveTab] = useState<'schemes' | 'facilities'>('schemes');
  const [pincode, setPincode] = useState('');

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 pb-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="text-xs text-neon-amber tracking-widest uppercase font-semibold mb-1">Public Health Bridge</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Benefit Navigator</h1>
          <p className="text-white/50 text-sm">Complete guide to government schemes, benefits, and healthcare facilities near you.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 glass rounded-xl p-1 w-fit">
          {(['schemes', 'facilities'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                activeTab === tab ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              {tab === 'schemes' ? 'Government Schemes' : 'Find Facilities'}
            </button>
          ))}
        </div>

        {activeTab === 'schemes' && (
          <div className="space-y-4">
            {/* Eligibility header */}
            <div className="glass rounded-2xl p-4 mb-6 flex items-center gap-3"
              style={{ border: '1px solid rgba(0,229,255,0.2)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(0,229,255,0.15)', border: '1px solid rgba(0,229,255,0.3)' }}>
                <Zap size={18} className="text-neon-cyan" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Your Eligible Schemes</div>
                <div className="text-xs text-white/50">Based on your profile: 28-week pregnancy, first child, registered in Delhi</div>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <div className="text-2xl font-bold text-neon-cyan">4</div>
                <div className="text-xs text-white/40 leading-tight">schemes<br />applicable</div>
              </div>
            </div>

            {mockSchemes.map(scheme => (
              <div
                key={scheme.id}
                className="glass rounded-2xl overflow-hidden card-hover"
                style={{ border: `1px solid ${scheme.color}20` }}
              >
                <button
                  onClick={() => setExpanded(expanded === scheme.id ? null : scheme.id)}
                  className="w-full p-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                      style={{ background: `${scheme.color}12`, border: `1px solid ${scheme.color}25` }}>
                      {scheme.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-base font-bold text-white">{scheme.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ background: `${scheme.color}15`, color: scheme.color, border: `1px solid ${scheme.color}30` }}>
                          {scheme.benefit}
                        </span>
                      </div>
                      <div className="text-xs text-white/50 font-medium">{scheme.full_name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <CheckCircle size={14} className="text-neon-green" />
                    {expanded === scheme.id
                      ? <ChevronUp size={16} className="text-white/30" />
                      : <ChevronDown size={16} className="text-white/30" />}
                  </div>
                </button>

                {expanded === scheme.id && (
                  <div className="px-5 pb-5 pt-0 border-t border-white/6 animate-fade-in">
                    <p className="text-sm text-white/60 mb-5 leading-relaxed pt-4">{scheme.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <div className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-2">
                          Eligibility Criteria
                        </div>
                        <div className="space-y-2">
                          {scheme.eligibility.map(e => (
                            <div key={e} className="flex items-center gap-2 text-xs text-white/70">
                              <CheckCircle size={11} style={{ color: scheme.color }} className="flex-shrink-0" />
                              {e}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-2">
                          Required Documents
                        </div>
                        <div className="space-y-2">
                          {scheme.documents.map(d => (
                            <div key={d} className="flex items-center gap-2 text-xs text-white/70">
                              <FileText size={11} className="text-white/30 flex-shrink-0" />
                              {d}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-3">
                      <button
                        className="flex-1 text-white text-sm font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                        style={{ background: `${scheme.color}20`, border: `1px solid ${scheme.color}40` }}
                      >
                        Apply Now
                      </button>
                      <button className="glass text-white/60 text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 hover:text-white hover:bg-white/8 transition-all">
                        <Phone size={13} /> Helpline
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'facilities' && (
          <div>
            {/* Pincode search */}
            <div className="glass rounded-2xl p-4 mb-6 flex gap-3" style={{ border: '1px solid rgba(0,229,255,0.2)' }}>
              <div className="flex-1 glass rounded-xl flex items-center gap-2 px-3 py-2">
                <Search size={14} className="text-white/30" />
                <input
                  value={pincode}
                  onChange={e => setPincode(e.target.value)}
                  placeholder="Enter pincode or district..."
                  className="bg-transparent text-white text-sm placeholder-white/30 outline-none flex-1"
                />
              </div>
              <button className="btn-neon-cyan text-white text-sm font-bold px-5 py-2 rounded-xl flex items-center gap-1.5">
                <MapPin size={14} /> Locate
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-2 mb-5">
              {['All', 'PHC', 'CHC', 'District Hospital', 'Anganwadi', 'Vaccination'].map(t => (
                <button key={t} className="glass text-xs text-white/60 hover:text-white px-3 py-1.5 rounded-full transition-all hover:bg-white/8">
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {facilities.map((fac, i) => (
                <div key={i} className="glass rounded-2xl p-5 card-hover">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.25)' }}>
                        <Building size={18} className="text-neon-cyan" />
                      </div>
                      <div>
                        <div className="text-base font-bold text-white mb-0.5">{fac.name}</div>
                        <div className="text-xs text-white/50">{fac.type}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-1 text-neon-green text-xs font-bold">
                        <MapPin size={10} /> {fac.dist}
                      </div>
                      <div className="text-[10px] text-white/30">GPS · Verified</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {fac.services.map(s => (
                      <span key={s} className="text-[10px] px-2.5 py-1 rounded-full glass text-white/60">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={`tel:${fac.phone}`}
                      className="flex-1 glass text-neon-cyan text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 hover:bg-white/8 transition-all"
                      style={{ border: '1px solid rgba(0,229,255,0.3)' }}
                    >
                      <Phone size={11} /> {fac.phone}
                    </a>
                    <button className="glass text-white/50 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 hover:text-white hover:bg-white/8 transition-all">
                      <MapPin size={11} /> Directions
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency numbers */}
            <div className="mt-8 glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,0,122,0.2)' }}>
              <div className="text-xs text-neon-pink tracking-widest uppercase font-semibold mb-4">Emergency Contacts</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: '102 Ambulance', num: '102', desc: '24/7 obstetric ambulance' },
                  { label: '108 Emergency', num: '108', desc: 'General emergency services' },
                  { label: '104 Health Helpline', num: '104', desc: 'Free medical advice' },
                  { label: '1800-180-1104', num: '18001801104', desc: 'Women helpline' },
                  { label: '14566 NHM Helpline', num: '14566', desc: 'Government health schemes' },
                  { label: '181 Mahila Helpline', num: '181', desc: 'Women in distress' },
                ].map(e => (
                  <a
                    key={e.num}
                    href={`tel:${e.num}`}
                    className="glass rounded-xl p-3 card-hover"
                    style={{ border: '1px solid rgba(255,0,122,0.15)' }}
                  >
                    <div className="text-sm font-bold text-neon-pink mb-0.5">{e.label}</div>
                    <div className="text-[10px] text-white/40">{e.desc}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

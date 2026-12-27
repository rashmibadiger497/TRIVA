import { useState, useEffect } from 'react';
import { Activity, Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'sakhi', label: 'Sakhi AI' },
  { id: 'schemes', label: 'Schemes' },
  { id: 'emergency', label: 'Emergency' },
  { id: 'asha', label: 'ASHA Portal' },
  { id: 'admin', label: 'Analytics' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNav = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-dark py-3' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center relative"
              style={{ background: 'linear-gradient(135deg, #FF007A, #00E5FF)' }}>
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-wider text-white">TRIVA</span>
              <div className="text-[9px] text-neon-cyan font-medium tracking-[0.2em] uppercase leading-none">
                Survival Network
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === link.id
                    ? 'text-neon-cyan bg-white/8'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNav('dashboard')}
              className="btn-neon-pink text-white text-sm font-semibold px-5 py-2 rounded-xl flex items-center gap-1.5"
            >
              Get Started <ChevronRight size={14} />
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-lg glass text-white/80 hover:text-white transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-space-900/95 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-0 right-0 w-72 h-full glass-dark flex flex-col pt-24 pb-8 px-6 transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col gap-1">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  currentPage === link.id
                    ? 'text-neon-cyan glass-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                <ChevronRight size={14} className="opacity-40" />
              </button>
            ))}
          </div>
          <div className="mt-auto">
            <button
              onClick={() => handleNav('dashboard')}
              className="btn-neon-pink w-full text-white font-semibold py-3 rounded-xl"
            >
              Open Dashboard
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

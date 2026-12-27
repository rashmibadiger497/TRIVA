import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import MotherDashboard from './pages/MotherDashboard';
import SakhiChat from './pages/SakhiChat';
import ASHAPortal from './pages/ASHAPortal';
import AdminDashboard from './pages/AdminDashboard';
import SchemesPage from './pages/SchemesPage';
import EmergencyCards from './pages/EmergencyCards';

type Page = 'home' | 'dashboard' | 'sakhi' | 'asha' | 'admin' | 'schemes' | 'emergency';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [transitioning, setTransitioning] = useState(false);

  const navigate = (page: string) => {
    if (page === currentPage) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page as Page);
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 220);
  };

  useEffect(() => {
    const titles: Record<Page, string> = {
      home: 'TRIVA — Maternal & Child Survival Network',
      dashboard: 'Life-Sync Dashboard — TRIVA',
      sakhi: 'TRIVA Sakhi AI — Health Companion',
      asha: 'ASHA Command Center — TRIVA',
      admin: 'Admin Analytics — TRIVA',
      schemes: 'Benefit Navigator — TRIVA',
      emergency: 'Emergency Cards — TRIVA',
    };
    document.title = titles[currentPage] || titles.home;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={navigate} />;
      case 'dashboard':
        return <MotherDashboard onNavigate={navigate} />;
      case 'sakhi':
        return <SakhiChat />;
      case 'asha':
        return <ASHAPortal onNavigate={navigate} />;
      case 'admin':
        return <AdminDashboard />;
      case 'schemes':
        return <SchemesPage />;
      case 'emergency':
        return <EmergencyCards />;
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen grid-bg" style={{ backgroundColor: '#0B0E14' }}>
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main
        style={{
          opacity: transitioning ? 0 : 1,
          transform: transitioning ? 'translateY(12px)' : 'translateY(0)',
          transition: 'opacity 0.22s ease, transform 0.22s ease',
        }}
      >
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

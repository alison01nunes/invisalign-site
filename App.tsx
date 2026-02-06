
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Benefits from './components/Benefits.tsx';
import Footer from './components/Footer.tsx';
import ChatBot from './components/ChatBot.tsx';
import AdminPanel from './components/AdminPanel.tsx';
import { AdminStats } from './types.ts';

const App: React.FC = () => {
  const [stats, setStats] = useState<AdminStats>({ totalClicks: 0 });
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('invisalign_clicks');
    if (saved) {
      setStats({ totalClicks: parseInt(saved, 10) });
    }
  }, []);

  const handleCtaClick = () => {
    const nextTotal = stats.totalClicks + 1;
    setStats({ totalClicks: nextTotal });
    localStorage.setItem('invisalign_clicks', nextTotal.toString());
    
    // In a real production app, track analytics events here
    console.log('Conversion recorded');
  };

  return (
    <div className="min-h-screen bg-white selection:bg-zinc-900 selection:text-white">
      <Navbar />
      
      <Hero onCtaClick={handleCtaClick} />
      
      <Benefits />

      <Footer onCtaClick={handleCtaClick} onAdminTrigger={() => setIsAdminOpen(true)} />

      <ChatBot />

      {isAdminOpen && (
        <AdminPanel stats={stats} onClose={() => setIsAdminOpen(false)} />
      )}
    </div>
  );
};

export default App;
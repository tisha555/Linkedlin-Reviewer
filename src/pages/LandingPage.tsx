import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Pricing } from '../components/Pricing';
import { Works } from '../components/Works';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';
import { Package } from '../lib/supabase';

type LandingPageProps = {
  onPackageSelect: (pkg: Package) => void;
};

export function LandingPage({ onPackageSelect }: LandingPageProps) {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  const handleGetStarted = () => {
    setAuthMode('signup');
    setShowAuth(true);
  };

  const handleLogin = () => {
    setAuthMode('login');
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onGetStarted={handleGetStarted} onLogin={handleLogin} />
      <Hero onGetStarted={handleGetStarted} />
      <Features />
      <HowItWorks />
      <Pricing onSelectPackage={onPackageSelect} />
      <Footer />
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} mode={authMode} />
    </div>
  );
}

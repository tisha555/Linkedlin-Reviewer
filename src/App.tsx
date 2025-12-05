import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LandingPage } from './pages/LandingPage';
import { UserDashboard } from './pages/UserDashboard';
import { ExpertDashboard } from './pages/ExpertDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Package } from './lib/supabase';

function AppContent() {
  const { user, profile, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'expert' | 'admin'>('landing');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash === 'dashboard' || hash === 'expert' || hash === 'admin') {
      setCurrentView(hash as any);
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.slice(1);
      if (newHash === 'dashboard' || newHash === 'expert' || newHash === 'admin') {
        setCurrentView(newHash as any);
      } else {
        setCurrentView('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (user && profile) {
      if (profile.user_type === 'admin') {
        setCurrentView('admin');
      } else if (profile.user_type === 'expert') {
        setCurrentView('expert');
      } else if (currentView === 'landing') {
        setCurrentView('dashboard');
      }
    }
  }, [user, profile]);

  const handlePackageSelect = (pkg: Package) => {
    if (!user) {
      setSelectedPackage(pkg);
      return;
    }
    setSelectedPackage(pkg);
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    window.location.hash = '';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || currentView === 'landing') {
    return <LandingPage onPackageSelect={handlePackageSelect} />;
  }

  if (profile?.user_type === 'admin' && currentView === 'admin') {
    return <AdminDashboard onBack={handleBackToLanding} />;
  }

  if (profile?.user_type === 'expert' && currentView === 'expert') {
    return <ExpertDashboard onBack={handleBackToLanding} />;
  }

  return (
    <UserDashboard
      selectedPackage={selectedPackage}
      onBack={handleBackToLanding}
    />
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

import { FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type NavbarProps = {
  onGetStarted: () => void;
  onLogin: () => void;
};

export function Navbar({ onGetStarted, onLogin }: NavbarProps) {
  const { user, profile, signOut } = useAuth();

  const handleDashboard = () => {
    if (profile?.user_type === 'admin') {
      window.location.hash = 'admin';
    } else if (profile?.user_type === 'expert') {
      window.location.hash = 'expert';
    } else {
      window.location.hash = 'dashboard';
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <FileText className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">ResumeReview</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-blue-600 transition">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition">Pricing</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition">How It Works</a>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <button
                  onClick={handleDashboard}
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Dashboard
                </button>
                <button
                  onClick={signOut}
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLogin}
                  className="text-gray-700 hover:text-blue-600 transition font-medium"
                >
                  Log In
                </button>
                <button
                  onClick={onGetStarted}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

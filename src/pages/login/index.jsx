import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import TrustSignals from './components/TrustSignals';
import LoginBackground from './components/LoginBackground';

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/dashboard');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <LoginBackground />
      <div className="w-full max-w-md relative z-10">
        {/* Main Login Card */}
        <div className="bg-card border border-border rounded-2xl shadow-elevation-3 p-8">
          <LoginHeader />
          <LoginForm />
        </div>

        {/* Trust Signals Section */}
        <div className="mt-8">
          <TrustSignals />
        </div>

        {/* Demo Credentials Notice */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="text-center">
            <p className="text-sm font-medium text-blue-900 mb-2">
              Demo Credentials
            </p>
            <div className="space-y-1 text-xs text-blue-700">
              <p><strong>Email:</strong> admin@securescanpro.com</p>
              <p><strong>Password:</strong> SecurePass123!</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} SecureScan Pro. All rights reserved.
          </p>
          <div className="flex justify-center items-center space-x-4 mt-2">
            <button className="text-xs text-muted-foreground hover:text-foreground transition-smooth">
              Help Center
            </button>
            <span className="text-xs text-border">•</span>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-smooth">
              Contact Support
            </button>
            <span className="text-xs text-border">•</span>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-smooth">
              Status Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
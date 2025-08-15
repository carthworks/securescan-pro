import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-4 mb-8">
      {/* Logo */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-elevation-2">
            <Icon name="Shield" size={24} color="white" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-bold text-foreground">
              SecureScan Pro
            </h1>
            <p className="text-sm text-muted-foreground">
              Vulnerability Scanner
            </p>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-foreground">
          Welcome Back
        </h2>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Sign in to your account to access comprehensive website vulnerability scanning and security assessment tools.
        </p>
      </div>

      {/* Security Indicator */}
      <div className="inline-flex items-center space-x-2 px-3 py-1 bg-success/10 border border-success/20 rounded-full">
        <Icon name="Lock" size={12} className="text-success" />
        <span className="text-xs font-medium text-success">
          Secure Login
        </span>
      </div>
    </div>
  );
};

export default LoginHeader;
import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustBadges = [
    {
      id: 1,
      icon: 'Shield',
      label: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      id: 2,
      icon: 'CheckCircle',
      label: 'OWASP Compliant',
      description: 'Security standards'
    },
    {
      id: 3,
      icon: 'Lock',
      label: 'SOC 2 Certified',
      description: 'Data protection'
    }
  ];

  const securityFeatures = [
    'End-to-end encryption',
    'Multi-factor authentication',
    'Regular security audits',
    'GDPR compliant'
  ];

  return (
    <div className="space-y-6">
      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-4">
        {trustBadges?.map((badge) => (
          <div
            key={badge?.id}
            className="text-center p-3 bg-muted/50 rounded-lg border border-border"
          >
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name={badge?.icon} size={16} className="text-success" />
              </div>
            </div>
            <div className="text-xs font-medium text-foreground mb-1">
              {badge?.label}
            </div>
            <div className="text-xs text-muted-foreground">
              {badge?.description}
            </div>
          </div>
        ))}
      </div>
      {/* Security Features */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="ShieldCheck" size={16} className="text-primary" />
          <h3 className="text-sm font-medium text-foreground">
            Your Security is Our Priority
          </h3>
        </div>
        <ul className="space-y-2">
          {securityFeatures?.map((feature, index) => (
            <li key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Check" size={12} className="text-success" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Compliance Notice */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground">
          By signing in, you agree to our{' '}
          <button className="text-primary hover:text-primary/80 transition-smooth">
            Terms of Service
          </button>{' '}
          and{' '}
          <button className="text-primary hover:text-primary/80 transition-smooth">
            Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
};

export default TrustSignals;
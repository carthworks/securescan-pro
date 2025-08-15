import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ProgressIndicator from './components/ProgressIndicator';
import TargetSetupStep from './components/TargetSetupStep';
import ScanConfigurationStep from './components/ScanConfigurationStep';
import ReviewLaunchStep from './components/ReviewLaunchStep';

const NewScanSetup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [scanData, setScanData] = useState({
    targetUrl: '',
    crawlDepth: '2',
    maxPages: '100',
    requestDelay: '1',
    authType: 'none',
    authUsername: '',
    authPassword: '',
    loginUrl: '',
    usernameField: '',
    passwordField: '',
    sessionCookie: '',
    includeSubdomains: false,
    followRedirects: true,
    scanExternalLinks: false,
    scanIntensity: 'normal',
    selectedCategories: ['injection', 'broken_auth', 'sensitive_data', 'broken_access', 'security_misconfig', 'xss', 'vulnerable_components'],
    selectedVulnerabilities: []
  });

  // Mock user role - in real app this would come from auth context
  const [userRole] = useState('business'); // 'business' or 'security'

  const steps = [
    {
      id: 'target',
      title: 'Target Setup',
      description: 'Configure website and crawl settings'
    },
    {
      id: 'configuration',
      title: 'Scan Configuration',
      description: 'Select vulnerability checks and intensity'
    },
    {
      id: 'review',
      title: 'Review & Launch',
      description: 'Review settings and start the scan'
    }
  ];

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'New Scan Setup', path: '/new-scan-setup', isActive: true }
  ];

  useEffect(() => {
    // Auto-save scan configuration to localStorage
    localStorage.setItem('scanSetupData', JSON.stringify(scanData));
  }, [scanData]);

  useEffect(() => {
    // Load saved configuration on mount
    const savedData = localStorage.getItem('scanSetupData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setScanData(parsedData);
      } catch (error) {
        console.error('Error loading saved scan data:', error);
      }
    }
  }, []);

  const handleDataUpdate = (updates) => {
    setScanData(prev => ({ ...prev, ...updates }));
  };

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  const handleNext = () => {
    if (currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleLaunch = () => {
    // Clear saved data after successful launch
    localStorage.removeItem('scanSetupData');
    
    // Navigate to scan results with scan data
    navigate('/scan-results-reports', { 
      state: { 
        scanData,
        isNewScan: true,
        scanId: `scan_${Date.now()}`
      }
    });
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <TargetSetupStep
            data={scanData}
            onUpdate={handleDataUpdate}
            onNext={handleNext}
          />
        );
      case 1:
        return (
          <ScanConfigurationStep
            data={scanData}
            onUpdate={handleDataUpdate}
            onNext={handleNext}
            onBack={handleBack}
            userRole={userRole}
          />
        );
      case 2:
        return (
          <ReviewLaunchStep
            data={scanData}
            onUpdate={handleDataUpdate}
            onBack={handleBack}
            onLaunch={handleLaunch}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb customItems={breadcrumbItems} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Progress Indicator - Desktop */}
            <div className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24">
                <ProgressIndicator
                  currentStep={currentStep}
                  steps={steps}
                  onStepClick={handleStepClick}
                />
              </div>
            </div>
            
            {/* Progress Indicator - Mobile/Tablet */}
            <div className="lg:hidden col-span-full">
              <div className="bg-card rounded-lg border border-border p-4 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">
                    Step {currentStep + 1} of {steps?.length}
                  </h3>
                  <span className="text-sm text-muted-foreground">
                    {Math.round(((currentStep + 1) / steps?.length) * 100)}%
                  </span>
                </div>
                
                <div className="w-full bg-muted rounded-full h-2 mb-3">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / steps?.length) * 100}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-sm">
                  {steps?.map((step, index) => (
                    <button
                      key={step?.id}
                      onClick={() => handleStepClick(index)}
                      className={`px-2 py-1 rounded transition-smooth ${
                        index === currentStep 
                          ? 'text-primary font-medium' 
                          : index < currentStep 
                            ? 'text-success hover:text-success/80' :'text-muted-foreground'
                      } ${index <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                      disabled={index > currentStep}
                    >
                      {step?.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="bg-card rounded-lg border border-border p-6 lg:p-8">
                {renderCurrentStep()}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NewScanSetup;
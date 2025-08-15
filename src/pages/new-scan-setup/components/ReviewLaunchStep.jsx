import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const ReviewLaunchStep = ({ data, onUpdate, onBack, onLaunch }) => {
  const [templateName, setTemplateName] = useState('');
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  const owaspCategories = [
    { id: 'injection', name: 'Injection Attacks', severity: 'Critical' },
    { id: 'broken_auth', name: 'Broken Authentication', severity: 'High' },
    { id: 'sensitive_data', name: 'Sensitive Data Exposure', severity: 'High' },
    { id: 'xxe', name: 'XML External Entities (XXE)', severity: 'Medium' },
    { id: 'broken_access', name: 'Broken Access Control', severity: 'High' },
    { id: 'security_misconfig', name: 'Security Misconfiguration', severity: 'Medium' },
    { id: 'xss', name: 'Cross-Site Scripting (XSS)', severity: 'High' },
    { id: 'insecure_deserialization', name: 'Insecure Deserialization', severity: 'Medium' },
    { id: 'vulnerable_components', name: 'Vulnerable Components', severity: 'Medium' },
    { id: 'logging_monitoring', name: 'Insufficient Logging & Monitoring', severity: 'Low' }
  ];

  const getSelectedCategories = () => {
    const selectedIds = data?.selectedCategories || [];
    return owaspCategories?.filter(cat => selectedIds?.includes(cat?.id));
  };

  const calculateCost = () => {
    const intensity = data?.scanIntensity || 'normal';
    const categoriesCount = (data?.selectedCategories || [])?.length;
    
    let baseCost = 0; // Free tier
    if (intensity === 'intensive') baseCost += 1; // Counts as 2 scans
    
    return baseCost;
  };

  const calculateDuration = () => {
    const intensity = data?.scanIntensity || 'normal';
    const categoriesCount = (data?.selectedCategories || [])?.length;
    
    let baseDuration = 5;
    if (intensity === 'light') baseDuration = 3;
    if (intensity === 'intensive') baseDuration = 15;
    
    const adjustedDuration = baseDuration + (categoriesCount * 0.5);
    return `${Math.round(adjustedDuration)}-${Math.round(adjustedDuration * 1.5)} minutes`;
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'High': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const handleLaunch = async () => {
    setIsLaunching(true);
    
    // Simulate scan launch
    setTimeout(() => {
      if (saveAsTemplate && templateName) {
        // Save template logic here
        console.log('Saving template:', templateName);
      }
      
      onLaunch();
      setIsLaunching(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Review & Launch</h2>
        <p className="text-muted-foreground">
          Review your scan configuration and launch the security assessment.
        </p>
      </div>
      {/* Scan Summary */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="FileText" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Scan Summary</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Target URL</label>
              <p className="text-foreground font-medium break-all">{data?.targetUrl}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Crawl Depth</label>
              <p className="text-foreground">
                {data?.crawlDepth === '1' && 'Shallow (1 level)'}
                {data?.crawlDepth === '2' && 'Medium (2 levels)'}
                {data?.crawlDepth === '3' && 'Deep (3 levels)'}
                {data?.crawlDepth === 'unlimited' && 'Unlimited'}
              </p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Authentication</label>
              <p className="text-foreground">
                {data?.authType === 'none' && 'No Authentication'}
                {data?.authType === 'basic' && 'Basic Auth'}
                {data?.authType === 'form' && 'Form-based Login'}
                {data?.authType === 'cookie' && 'Session Cookie'}
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Scan Intensity</label>
              <p className="text-foreground capitalize">{data?.scanIntensity || 'normal'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Max Pages</label>
              <p className="text-foreground">{data?.maxPages || '100'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-muted-foreground">Request Delay</label>
              <p className="text-foreground">{data?.requestDelay || '1'} seconds</p>
            </div>
          </div>
        </div>
      </div>
      {/* Selected Categories */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Selected Security Checks</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {getSelectedCategories()?.map((category) => (
            <div key={category?.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium text-foreground">{category?.name}</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getSeverityColor(category?.severity)}`}>
                {category?.severity}
              </span>
            </div>
          ))}
        </div>
        
        {getSelectedCategories()?.length === 0 && (
          <p className="text-muted-foreground text-sm">No categories selected</p>
        )}
      </div>
      {/* Cost & Time Estimate */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Calculator" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Estimate</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4 text-center">
            <Icon name="Clock" size={24} className="text-primary mx-auto mb-2" />
            <div className="text-sm font-medium text-muted-foreground">Duration</div>
            <div className="text-lg font-semibold text-foreground">{calculateDuration()}</div>
          </div>
          
          <div className="bg-muted rounded-lg p-4 text-center">
            <Icon name="CreditCard" size={24} className="text-primary mx-auto mb-2" />
            <div className="text-sm font-medium text-muted-foreground">Cost</div>
            <div className="text-lg font-semibold text-foreground">
              {calculateCost() === 0 ? 'Free' : `${calculateCost()} scan${calculateCost() > 1 ? 's' : ''}`}
            </div>
          </div>
          
          <div className="bg-muted rounded-lg p-4 text-center">
            <Icon name="Activity" size={24} className="text-primary mx-auto mb-2" />
            <div className="text-sm font-medium text-muted-foreground">Server Load</div>
            <div className="text-lg font-semibold text-foreground">
              {data?.scanIntensity === 'light' ? 'Very Low' : 
               data?.scanIntensity === 'intensive' ? 'High' : 'Low'}
            </div>
          </div>
        </div>
      </div>
      {/* Save as Template */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Save" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Save Configuration</h3>
        </div>
        
        <Checkbox
          label="Save as template for future scans"
          description="Reuse this configuration to quickly set up similar scans"
          checked={saveAsTemplate}
          onChange={(e) => setSaveAsTemplate(e?.target?.checked)}
          className="mb-4"
        />
        
        {saveAsTemplate && (
          <Input
            label="Template Name"
            type="text"
            placeholder="e.g., Standard OWASP Scan"
            value={templateName}
            onChange={(e) => setTemplateName(e?.target?.value)}
            description="Give your template a descriptive name"
            required
          />
        )}
      </div>
      {/* Important Notes */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900 mb-2">Important Notes</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• The scan will be non-destructive and read-only</li>
              <li>• You'll receive an email notification when the scan completes</li>
              <li>• Results will be available in the Scan Results section</li>
              <li>• Scan data is retained for 90 days</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <div className="flex justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
          disabled={isLaunching}
        >
          Back to Configuration
        </Button>
        
        <Button
          variant="default"
          onClick={handleLaunch}
          loading={isLaunching}
          iconName="Play"
          iconPosition="right"
          disabled={!data?.targetUrl || getSelectedCategories()?.length === 0}
        >
          {isLaunching ? 'Launching Scan...' : 'Launch Security Scan'}
        </Button>
      </div>
    </div>
  );
};

export default ReviewLaunchStep;
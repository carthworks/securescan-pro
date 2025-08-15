import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const ScanConfigurationStep = ({ data, onUpdate, onNext, onBack, userRole = 'business' }) => {
  const [estimatedDuration, setEstimatedDuration] = useState('5-10 minutes');
  const [resourceUsage, setResourceUsage] = useState('Low');

  const scanIntensityOptions = [
    { value: 'light', label: 'Light Scan', description: 'Quick scan with minimal server load' },
    { value: 'normal', label: 'Normal Scan', description: 'Balanced approach (recommended)' },
    { value: 'intensive', label: 'Intensive Scan', description: 'Thorough scan, may impact server performance' }
  ];

  const owaspCategories = [
    {
      id: 'injection',
      name: 'Injection Attacks',
      description: 'SQL injection, NoSQL injection, and command injection vulnerabilities',
      businessDescription: 'Protects against hackers inserting malicious code into your database',
      enabled: true,
      severity: 'Critical'
    },
    {
      id: 'broken_auth',
      name: 'Broken Authentication',
      description: 'Authentication and session management vulnerabilities',
      businessDescription: 'Ensures your login system is secure and user accounts are protected',
      enabled: true,
      severity: 'High'
    },
    {
      id: 'sensitive_data',
      name: 'Sensitive Data Exposure',
      description: 'Inadequate protection of sensitive information',
      businessDescription: 'Checks if customer data and sensitive information is properly protected',
      enabled: true,
      severity: 'High'
    },
    {
      id: 'xxe',
      name: 'XML External Entities (XXE)',
      description: 'XML processors with vulnerable external entity references',
      businessDescription: 'Prevents attackers from accessing internal files through XML processing',
      enabled: false,
      severity: 'Medium'
    },
    {
      id: 'broken_access',
      name: 'Broken Access Control',
      description: 'Improper enforcement of user permissions',
      businessDescription: 'Ensures users can only access what they are supposed to see',
      enabled: true,
      severity: 'High'
    },
    {
      id: 'security_misconfig',
      name: 'Security Misconfiguration',
      description: 'Insecure default configurations and missing security headers',
      businessDescription: 'Checks if your website is configured securely',
      enabled: true,
      severity: 'Medium'
    },
    {
      id: 'xss',
      name: 'Cross-Site Scripting (XSS)',
      description: 'Client-side script injection vulnerabilities',
      businessDescription: 'Prevents malicious scripts from running on your website',
      enabled: true,
      severity: 'High'
    },
    {
      id: 'insecure_deserialization',
      name: 'Insecure Deserialization',
      description: 'Unsafe deserialization leading to remote code execution',
      businessDescription: 'Protects against advanced attacks through data processing',
      enabled: false,
      severity: 'Medium'
    },
    {
      id: 'vulnerable_components',
      name: 'Vulnerable Components',
      description: 'Components with known security vulnerabilities',
      businessDescription: 'Identifies outdated software that needs updating',
      enabled: true,
      severity: 'Medium'
    },
    {
      id: 'logging_monitoring',
      name: 'Insufficient Logging & Monitoring',
      description: 'Inadequate logging and monitoring capabilities',
      businessDescription: 'Ensures you can detect and respond to security incidents',
      enabled: false,
      severity: 'Low'
    }
  ];

  const advancedVulnerabilityTypes = [
    { id: 'csrf', name: 'Cross-Site Request Forgery (CSRF)', category: 'Web Application' },
    { id: 'clickjacking', name: 'Clickjacking', category: 'Web Application' },
    { id: 'cors', name: 'CORS Misconfiguration', category: 'Web Application' },
    { id: 'ssl_tls', name: 'SSL/TLS Configuration', category: 'Transport Security' },
    { id: 'http_headers', name: 'Security Headers', category: 'Transport Security' },
    { id: 'directory_traversal', name: 'Directory Traversal', category: 'File System' },
    { id: 'file_upload', name: 'File Upload Vulnerabilities', category: 'File System' },
    { id: 'business_logic', name: 'Business Logic Flaws', category: 'Application Logic' }
  ];

  useEffect(() => {
    calculateEstimates();
  }, [data?.scanIntensity, data?.selectedCategories, data?.selectedVulnerabilities]);

  const calculateEstimates = () => {
    const intensity = data?.scanIntensity || 'normal';
    const categoriesCount = (data?.selectedCategories || [])?.length;
    const vulnerabilitiesCount = (data?.selectedVulnerabilities || [])?.length;
    
    let baseDuration = 5;
    let baseUsage = 'Low';
    
    if (intensity === 'light') {
      baseDuration = 3;
      baseUsage = 'Very Low';
    } else if (intensity === 'intensive') {
      baseDuration = 15;
      baseUsage = 'High';
    }
    
    const totalChecks = categoriesCount + vulnerabilitiesCount;
    const adjustedDuration = baseDuration + (totalChecks * 0.5);
    
    setEstimatedDuration(`${Math.round(adjustedDuration)}-${Math.round(adjustedDuration * 1.5)} minutes`);
    setResourceUsage(baseUsage);
  };

  const handleCategoryToggle = (categoryId, checked) => {
    const currentCategories = data?.selectedCategories || owaspCategories?.filter(c => c?.enabled)?.map(c => c?.id);
    const updatedCategories = checked 
      ? [...currentCategories, categoryId]
      : currentCategories?.filter(id => id !== categoryId);
    
    onUpdate({ selectedCategories: updatedCategories });
  };

  const handleVulnerabilityToggle = (vulnId, checked) => {
    const currentVulns = data?.selectedVulnerabilities || [];
    const updatedVulns = checked 
      ? [...currentVulns, vulnId]
      : currentVulns?.filter(id => id !== vulnId);
    
    onUpdate({ selectedVulnerabilities: updatedVulns });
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

  const handleNext = () => {
    const selectedCategories = data?.selectedCategories || owaspCategories?.filter(c => c?.enabled)?.map(c => c?.id);
    if (selectedCategories?.length === 0 && (!data?.selectedVulnerabilities || data?.selectedVulnerabilities?.length === 0)) {
      alert('Please select at least one scan category or vulnerability type.');
      return;
    }
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Scan Configuration</h2>
        <p className="text-muted-foreground">
          {userRole === 'business' ?'Choose which security checks to run on your website.' :'Configure detailed vulnerability scanning parameters and detection methods.'
          }
        </p>
      </div>
      {/* Scan Intensity */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Zap" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Scan Intensity</h3>
        </div>
        
        <Select
          label="Intensity Level"
          description="Choose how thorough the scan should be"
          options={scanIntensityOptions}
          value={data?.scanIntensity || 'normal'}
          onChange={(value) => onUpdate({ scanIntensity: value })}
          className="mb-4"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Estimated Duration</span>
            </div>
            <span className="text-lg font-semibold text-primary">{estimatedDuration}</span>
          </div>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Activity" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Resource Usage</span>
            </div>
            <span className="text-lg font-semibold text-primary">{resourceUsage}</span>
          </div>
        </div>
      </div>
      {/* OWASP Categories */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            {userRole === 'business' ? 'Security Checks' : 'OWASP Top 10 Categories'}
          </h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {owaspCategories?.map((category) => {
            const isSelected = (data?.selectedCategories || owaspCategories?.filter(c => c?.enabled)?.map(c => c?.id))?.includes(category?.id);
            
            return (
              <div key={category?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-smooth">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    checked={isSelected}
                    onChange={(e) => handleCategoryToggle(category?.id, e?.target?.checked)}
                    className="mt-1"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-foreground">{category?.name}</h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getSeverityColor(category?.severity)}`}>
                        {category?.severity}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      {userRole === 'business' ? category?.businessDescription : category?.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Advanced Vulnerability Types (Security Professionals Only) */}
      {userRole === 'security' && (
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Bug" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Additional Vulnerability Types</h3>
          </div>
          
          <div className="space-y-4">
            {['Web Application', 'Transport Security', 'File System', 'Application Logic']?.map((category) => (
              <div key={category}>
                <h4 className="font-medium text-foreground mb-3">{category}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-4">
                  {advancedVulnerabilityTypes?.filter(vuln => vuln?.category === category)?.map((vuln) => (
                      <Checkbox
                        key={vuln?.id}
                        label={vuln?.name}
                        checked={(data?.selectedVulnerabilities || [])?.includes(vuln?.id)}
                        onChange={(e) => handleVulnerabilityToggle(vuln?.id, e?.target?.checked)}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Rate Limiting Warning */}
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Rate Limiting Notice</h4>
            <p className="text-sm text-muted-foreground">
              You have 8 scans remaining this month. Intensive scans count as 2 scans. 
              <a href="/user-profile-settings" className="text-primary hover:underline ml-1">
                Upgrade your plan
              </a> for unlimited scans.
            </p>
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
        >
          Back to Target Setup
        </Button>
        
        <Button
          variant="default"
          onClick={handleNext}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Review & Launch
        </Button>
      </div>
    </div>
  );
};

export default ScanConfigurationStep;
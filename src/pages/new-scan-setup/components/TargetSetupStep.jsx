import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const TargetSetupStep = ({ data, onUpdate, onNext }) => {
  const [urlError, setUrlError] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  const crawlDepthOptions = [
    { value: '1', label: 'Shallow (1 level)', description: 'Scan only the main page and direct links' },
    { value: '2', label: 'Medium (2 levels)', description: 'Recommended for most websites' },
    { value: '3', label: 'Deep (3 levels)', description: 'Comprehensive scan, takes longer' },
    { value: 'unlimited', label: 'Unlimited', description: 'Full site crawl (may take hours)' }
  ];

  const authTypeOptions = [
    { value: 'none', label: 'No Authentication' },
    { value: 'basic', label: 'Basic Auth (Username/Password)' },
    { value: 'form', label: 'Form-based Login' },
    { value: 'cookie', label: 'Session Cookie' }
  ];

  const validateUrl = async (url) => {
    setIsValidating(true);
    setUrlError('');
    
    // Simulate URL validation
    setTimeout(() => {
      if (!url) {
        setUrlError('URL is required');
      } else if (!/^https?:\/\/.+\..+/?.test(url)) {
        setUrlError('Please enter a valid URL (e.g., https://example.com)');
      } else if (url?.includes('localhost') || url?.includes('127.0.0.1')) {
        setUrlError('Local URLs are not supported for security scanning');
      } else {
        setUrlError('');
      }
      setIsValidating(false);
    }, 1000);
  };

  const handleUrlChange = (e) => {
    const url = e?.target?.value;
    onUpdate({ targetUrl: url });
    if (url) {
      validateUrl(url);
    } else {
      setUrlError('');
    }
  };

  const handleNext = () => {
    if (!data?.targetUrl) {
      setUrlError('URL is required');
      return;
    }
    if (urlError) return;
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Target Setup</h2>
        <p className="text-muted-foreground">
          Configure the website you want to scan for security vulnerabilities.
        </p>
      </div>
      {/* URL Input */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Globe" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Target Website</h3>
        </div>
        
        <Input
          label="Website URL"
          type="url"
          placeholder="https://example.com"
          value={data?.targetUrl || ''}
          onChange={handleUrlChange}
          error={urlError}
          description="Enter the full URL of the website you want to scan"
          required
          className="mb-4"
        />
        
        {isValidating && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Loader2" size={16} className="animate-spin" />
            <span>Validating URL...</span>
          </div>
        )}
      </div>
      {/* Crawl Configuration */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Search" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Crawl Configuration</h3>
        </div>
        
        <Select
          label="Crawl Depth"
          description="How deep should the scanner explore your website?"
          options={crawlDepthOptions}
          value={data?.crawlDepth || '2'}
          onChange={(value) => onUpdate({ crawlDepth: value })}
          className="mb-4"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Max Pages to Scan"
            type="number"
            placeholder="100"
            value={data?.maxPages || ''}
            onChange={(e) => onUpdate({ maxPages: e?.target?.value })}
            description="Limit the number of pages to scan"
            min="1"
            max="1000"
          />
          
          <Input
            label="Request Delay (seconds)"
            type="number"
            placeholder="1"
            value={data?.requestDelay || '1'}
            onChange={(e) => onUpdate({ requestDelay: e?.target?.value })}
            description="Delay between requests to avoid overloading"
            min="0.5"
            max="10"
            step="0.5"
          />
        </div>
      </div>
      {/* Authentication */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Authentication</h3>
        </div>
        
        <Select
          label="Authentication Type"
          description="Select if your website requires authentication"
          options={authTypeOptions}
          value={data?.authType || 'none'}
          onChange={(value) => onUpdate({ authType: value })}
          className="mb-4"
        />
        
        {data?.authType === 'basic' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Input
              label="Username"
              type="text"
              placeholder="Enter username"
              value={data?.authUsername || ''}
              onChange={(e) => onUpdate({ authUsername: e?.target?.value })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
              value={data?.authPassword || ''}
              onChange={(e) => onUpdate({ authPassword: e?.target?.value })}
            />
          </div>
        )}
        
        {data?.authType === 'form' && (
          <div className="space-y-4 mt-4">
            <Input
              label="Login URL"
              type="url"
              placeholder="https://example.com/login"
              value={data?.loginUrl || ''}
              onChange={(e) => onUpdate({ loginUrl: e?.target?.value })}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Username Field Name"
                type="text"
                placeholder="username or email"
                value={data?.usernameField || ''}
                onChange={(e) => onUpdate({ usernameField: e?.target?.value })}
              />
              <Input
                label="Password Field Name"
                type="text"
                placeholder="password"
                value={data?.passwordField || ''}
                onChange={(e) => onUpdate({ passwordField: e?.target?.value })}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Username"
                type="text"
                placeholder="Enter username"
                value={data?.authUsername || ''}
                onChange={(e) => onUpdate({ authUsername: e?.target?.value })}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={data?.authPassword || ''}
                onChange={(e) => onUpdate({ authPassword: e?.target?.value })}
              />
            </div>
          </div>
        )}
        
        {data?.authType === 'cookie' && (
          <div className="mt-4">
            <Input
              label="Session Cookie"
              type="text"
              placeholder="sessionid=abc123; csrftoken=xyz789"
              value={data?.sessionCookie || ''}
              onChange={(e) => onUpdate({ sessionCookie: e?.target?.value })}
              description="Paste your session cookie string here"
            />
          </div>
        )}
      </div>
      {/* Advanced Options */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Settings" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Advanced Options</h3>
        </div>
        
        <div className="space-y-4">
          <Checkbox
            label="Include subdomains"
            description="Scan subdomains of the target website"
            checked={data?.includeSubdomains || false}
            onChange={(e) => onUpdate({ includeSubdomains: e?.target?.checked })}
          />
          
          <Checkbox
            label="Follow redirects"
            description="Follow HTTP redirects during scanning"
            checked={data?.followRedirects !== false}
            onChange={(e) => onUpdate({ followRedirects: e?.target?.checked })}
          />
          
          <Checkbox
            label="Scan external links"
            description="Include external links in the scan scope"
            checked={data?.scanExternalLinks || false}
            onChange={(e) => onUpdate({ scanExternalLinks: e?.target?.checked })}
          />
        </div>
      </div>
      {/* Navigation */}
      <div className="flex justify-between pt-6 border-t border-border">
        <div></div>
        <Button
          variant="default"
          onClick={handleNext}
          disabled={!data?.targetUrl || !!urlError || isValidating}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Continue to Scan Configuration
        </Button>
      </div>
    </div>
  );
};

export default TargetSetupStep;
import React, { useState } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PreferencesTab = () => {
  const [userType, setUserType] = useState('security_professional');
  const [preferences, setPreferences] = useState({
    dashboardView: 'detailed',
    reportFormat: 'technical',
    autoRefresh: true,
    showTechnicalDetails: true,
    compactMode: false,
    darkMode: false,
    language: 'en',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    numberFormat: 'US'
  });

  const [apiKeys, setApiKeys] = useState([
    {
      id: 1,
      name: 'Production API Key',
      key: 'sk_prod_1234567890abcdef',
      created: '2024-01-15',
      lastUsed: '2024-08-14',
      permissions: ['read', 'write']
    },
    {
      id: 2,
      name: 'Development API Key',
      key: 'sk_dev_abcdef1234567890',
      created: '2024-02-20',
      lastUsed: '2024-08-10',
      permissions: ['read']
    }
  ]);

  const [integrations, setIntegrations] = useState({
    slack: { enabled: false, webhook: '' },
    teams: { enabled: false, webhook: '' },
    jira: { enabled: true, url: 'https://company.atlassian.net' },
    webhook: { enabled: true, url: 'https://api.company.com/webhooks/security' }
  });

  const dashboardViewOptions = [
    { value: 'simplified', label: 'Simplified View', description: 'Clean, easy-to-understand overview' },
    { value: 'detailed', label: 'Detailed View', description: 'Comprehensive technical information' },
    { value: 'executive', label: 'Executive Summary', description: 'High-level business metrics' }
  ];

  const reportFormatOptions = [
    { value: 'business', label: 'Business Format', description: 'Non-technical, business-focused reports' },
    { value: 'technical', label: 'Technical Format', description: 'Detailed technical analysis and recommendations' },
    { value: 'compliance', label: 'Compliance Format', description: 'Regulatory compliance focused reports' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' }
  ];

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const handleIntegrationChange = (service, field, value) => {
    setIntegrations(prev => ({
      ...prev,
      [service]: { ...prev?.[service], [field]: value }
    }));
  };

  const handleGenerateApiKey = () => {
    const newKey = {
      id: Date.now(),
      name: 'New API Key',
      key: `sk_${Math.random()?.toString(36)?.substring(2, 15)}`,
      created: new Date()?.toISOString()?.split('T')?.[0],
      lastUsed: 'Never',
      permissions: ['read']
    };
    setApiKeys(prev => [...prev, newKey]);
  };

  const handleDeleteApiKey = (id) => {
    setApiKeys(prev => prev?.filter(key => key?.id !== id));
  };

  const handleSavePreferences = () => {
    console.log('Saving preferences:', preferences);
  };

  const handleTestIntegration = (service) => {
    console.log(`Testing ${service} integration`);
  };

  return (
    <div className="space-y-8">
      {/* Display Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Monitor" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Display Preferences</h3>
            <p className="text-sm text-muted-foreground">Customize how information is displayed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Dashboard View"
            description="Choose your preferred dashboard layout"
            options={dashboardViewOptions}
            value={preferences?.dashboardView}
            onChange={(value) => handlePreferenceChange('dashboardView', value)}
          />

          <Select
            label="Report Format"
            description="Select the default report format"
            options={reportFormatOptions}
            value={preferences?.reportFormat}
            onChange={(value) => handlePreferenceChange('reportFormat', value)}
          />

          <Select
            label="Language"
            options={languageOptions}
            value={preferences?.language}
            onChange={(value) => handlePreferenceChange('language', value)}
          />

          <Select
            label="Timezone"
            options={timezoneOptions}
            value={preferences?.timezone}
            onChange={(value) => handlePreferenceChange('timezone', value)}
          />
        </div>

        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Checkbox
              label="Auto Refresh"
              description="Automatically refresh dashboard data"
              checked={preferences?.autoRefresh}
              onChange={(e) => handlePreferenceChange('autoRefresh', e?.target?.checked)}
            />
            <Checkbox
              label="Show Technical Details"
              description="Display technical vulnerability information"
              checked={preferences?.showTechnicalDetails}
              onChange={(e) => handlePreferenceChange('showTechnicalDetails', e?.target?.checked)}
            />
            <Checkbox
              label="Compact Mode"
              description="Use compact layout to show more information"
              checked={preferences?.compactMode}
              onChange={(e) => handlePreferenceChange('compactMode', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* API Key Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <Icon name="Key" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">API Key Management</h3>
              <p className="text-sm text-muted-foreground">Manage your API keys for integrations</p>
            </div>
          </div>
          <Button variant="success" onClick={handleGenerateApiKey} iconName="Plus" iconPosition="left">
            Generate New Key
          </Button>
        </div>

        <div className="space-y-4">
          {apiKeys?.map((apiKey) => (
            <div key={apiKey?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">{apiKey?.name}</h4>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" iconName="Copy">
                    Copy
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={() => handleDeleteApiKey(apiKey?.id)}
                    iconName="Trash2"
                  >
                    Delete
                  </Button>
                </div>
              </div>
              
              <div className="bg-muted rounded p-3 mb-3">
                <code className="text-sm font-mono text-foreground">{apiKey?.key}</code>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Created:</span>
                  <div className="font-medium text-foreground">{apiKey?.created}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Last Used:</span>
                  <div className="font-medium text-foreground">{apiKey?.lastUsed}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Permissions:</span>
                  <div className="font-medium text-foreground">{apiKey?.permissions?.join(', ')}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <div className="font-medium text-success">Active</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning mb-1">Security Warning</p>
              <p className="text-muted-foreground">
                Keep your API keys secure and never share them publicly. Rotate keys regularly and revoke unused keys.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Integration Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Integration Settings</h3>
            <p className="text-sm text-muted-foreground">Configure third-party integrations</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Slack Integration */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
                  <Icon name="MessageSquare" size={16} color="white" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Slack</h4>
                  <p className="text-sm text-muted-foreground">Send notifications to Slack channels</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={integrations?.slack?.enabled}
                  onChange={(e) => handleIntegrationChange('slack', 'enabled', e?.target?.checked)}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleTestIntegration('slack')}
                  disabled={!integrations?.slack?.enabled}
                  iconName="Send"
                >
                  Test
                </Button>
              </div>
            </div>
            {integrations?.slack?.enabled && (
              <input
                type="url"
                placeholder="Slack webhook URL"
                value={integrations?.slack?.webhook}
                onChange={(e) => handleIntegrationChange('slack', 'webhook', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            )}
          </div>

          {/* Microsoft Teams Integration */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <Icon name="Users" size={16} color="white" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Microsoft Teams</h4>
                  <p className="text-sm text-muted-foreground">Send notifications to Teams channels</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={integrations?.teams?.enabled}
                  onChange={(e) => handleIntegrationChange('teams', 'enabled', e?.target?.checked)}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleTestIntegration('teams')}
                  disabled={!integrations?.teams?.enabled}
                  iconName="Send"
                >
                  Test
                </Button>
              </div>
            </div>
            {integrations?.teams?.enabled && (
              <input
                type="url"
                placeholder="Teams webhook URL"
                value={integrations?.teams?.webhook}
                onChange={(e) => handleIntegrationChange('teams', 'webhook', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            )}
          </div>

          {/* JIRA Integration */}
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                  <Icon name="Bug" size={16} color="white" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">JIRA</h4>
                  <p className="text-sm text-muted-foreground">Create tickets for vulnerabilities</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={integrations?.jira?.enabled}
                  onChange={(e) => handleIntegrationChange('jira', 'enabled', e?.target?.checked)}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleTestIntegration('jira')}
                  disabled={!integrations?.jira?.enabled}
                  iconName="Send"
                >
                  Test
                </Button>
              </div>
            </div>
            {integrations?.jira?.enabled && (
              <input
                type="url"
                placeholder="JIRA instance URL"
                value={integrations?.jira?.url}
                onChange={(e) => handleIntegrationChange('jira', 'url', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            )}
          </div>
        </div>
      </div>
      {/* Save Button */}
      <div className="flex justify-end">
        <Button variant="default" onClick={handleSavePreferences} iconName="Save" iconPosition="left">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default PreferencesTab;
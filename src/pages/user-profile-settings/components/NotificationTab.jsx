import React, { useState } from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const NotificationTab = () => {
  const [notifications, setNotifications] = useState({
    scanCompletion: {
      email: true,
      sms: false,
      push: true
    },
    vulnerabilityDiscovery: {
      email: true,
      sms: true,
      push: true
    },
    scheduledScans: {
      email: true,
      sms: false,
      push: false
    },
    securityBulletins: {
      email: true,
      sms: false,
      push: true
    },
    systemMaintenance: {
      email: true,
      sms: false,
      push: false
    },
    accountSecurity: {
      email: true,
      sms: true,
      push: true
    }
  });

  const [emailFrequency, setEmailFrequency] = useState('immediate');
  const [quietHours, setQuietHours] = useState({
    enabled: true,
    start: '22:00',
    end: '08:00'
  });

  const notificationTypes = [
    {
      key: 'scanCompletion',
      title: 'Scan Completion',
      description: 'Notifications when vulnerability scans are completed',
      icon: 'CheckCircle',
      color: 'bg-success'
    },
    {
      key: 'vulnerabilityDiscovery',
      title: 'Vulnerability Discovery',
      description: 'Alerts when new vulnerabilities are detected',
      icon: 'AlertTriangle',
      color: 'bg-error'
    },
    {
      key: 'scheduledScans',
      title: 'Scheduled Scan Reminders',
      description: 'Reminders for upcoming scheduled scans',
      icon: 'Calendar',
      color: 'bg-primary'
    },
    {
      key: 'securityBulletins',
      title: 'Security Bulletins',
      description: 'Important security updates and advisories',
      icon: 'Shield',
      color: 'bg-warning'
    },
    {
      key: 'systemMaintenance',
      title: 'System Maintenance',
      description: 'Notifications about system updates and maintenance',
      icon: 'Settings',
      color: 'bg-secondary'
    },
    {
      key: 'accountSecurity',
      title: 'Account Security',
      description: 'Login attempts, password changes, and security events',
      icon: 'Lock',
      color: 'bg-destructive'
    }
  ];

  const handleNotificationChange = (type, method, checked) => {
    setNotifications(prev => ({
      ...prev,
      [type]: {
        ...prev?.[type],
        [method]: checked
      }
    }));
  };

  const handleQuietHoursChange = (field, value) => {
    setQuietHours(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    console.log('Saving notification settings:', { notifications, emailFrequency, quietHours });
  };

  const handleTestNotification = (type) => {
    console.log(`Sending test notification for: ${type}`);
  };

  return (
    <div className="space-y-8">
      {/* Notification Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Bell" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Notification Preferences</h3>
            <p className="text-sm text-muted-foreground">Choose how you want to receive notifications</p>
          </div>
        </div>

        <div className="space-y-6">
          {notificationTypes?.map((type) => (
            <div key={type?.key} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <div className={`w-10 h-10 ${type?.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon name={type?.icon} size={20} color="white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-medium text-foreground">{type?.title}</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleTestNotification(type?.key)}
                      iconName="Send"
                      iconPosition="left"
                    >
                      Test
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{type?.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Checkbox
                      label="Email"
                      checked={notifications?.[type?.key]?.email}
                      onChange={(e) => handleNotificationChange(type?.key, 'email', e?.target?.checked)}
                    />
                    <Checkbox
                      label="SMS"
                      checked={notifications?.[type?.key]?.sms}
                      onChange={(e) => handleNotificationChange(type?.key, 'sms', e?.target?.checked)}
                    />
                    <Checkbox
                      label="Push"
                      checked={notifications?.[type?.key]?.push}
                      onChange={(e) => handleNotificationChange(type?.key, 'push', e?.target?.checked)}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Email Frequency */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon name="Mail" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Email Frequency</h3>
            <p className="text-sm text-muted-foreground">Control how often you receive email notifications</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-3">
            <Checkbox
              label="Immediate"
              description="Receive emails as soon as events occur"
              checked={emailFrequency === 'immediate'}
              onChange={() => setEmailFrequency('immediate')}
            />
            <Checkbox
              label="Hourly Digest"
              description="Receive a summary of events every hour"
              checked={emailFrequency === 'hourly'}
              onChange={() => setEmailFrequency('hourly')}
            />
            <Checkbox
              label="Daily Digest"
              description="Receive a daily summary of all events"
              checked={emailFrequency === 'daily'}
              onChange={() => setEmailFrequency('daily')}
            />
            <Checkbox
              label="Weekly Digest"
              description="Receive a weekly summary of all events"
              checked={emailFrequency === 'weekly'}
              onChange={() => setEmailFrequency('weekly')}
            />
          </div>
        </div>
      </div>
      {/* Quiet Hours */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
            <Icon name="Moon" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Quiet Hours</h3>
            <p className="text-sm text-muted-foreground">Set times when you don't want to receive notifications</p>
          </div>
        </div>

        <div className="space-y-6">
          <Checkbox
            label="Enable Quiet Hours"
            description="Suppress non-critical notifications during specified hours"
            checked={quietHours?.enabled}
            onChange={(e) => handleQuietHoursChange('enabled', e?.target?.checked)}
          />

          {quietHours?.enabled && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Start Time</label>
                <input
                  type="time"
                  value={quietHours?.start}
                  onChange={(e) => handleQuietHoursChange('start', e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">End Time</label>
                <input
                  type="time"
                  value={quietHours?.end}
                  onChange={(e) => handleQuietHoursChange('end', e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2 p-4 bg-muted rounded-lg">
            <Icon name="Info" size={16} className="text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Critical security alerts will always be delivered regardless of quiet hours settings.
            </p>
          </div>
        </div>
      </div>
      {/* Save Button */}
      <div className="flex justify-end">
        <Button variant="default" onClick={handleSaveSettings} iconName="Save" iconPosition="left">
          Save Notification Settings
        </Button>
      </div>
    </div>
  );
};

export default NotificationTab;
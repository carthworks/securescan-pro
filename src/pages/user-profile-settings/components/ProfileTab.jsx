import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ProfileTab = () => {
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@company.com',
    company: 'TechCorp Solutions',
    role: 'Security Analyst',
    phone: '+1 (555) 123-4567'
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [backupCodes, setBackupCodes] = useState([]);

  const passwordRequirements = [
    { text: 'At least 8 characters', met: passwordData?.newPassword?.length >= 8 },
    { text: 'Contains uppercase letter', met: /[A-Z]/?.test(passwordData?.newPassword) },
    { text: 'Contains lowercase letter', met: /[a-z]/?.test(passwordData?.newPassword) },
    { text: 'Contains number', met: /\d/?.test(passwordData?.newPassword) },
    { text: 'Contains special character', met: /[!@#$%^&*(),.?":{}|<>]/?.test(passwordData?.newPassword) }
  ];

  const getPasswordStrength = () => {
    const metRequirements = passwordRequirements?.filter(req => req?.met)?.length;
    if (metRequirements < 2) return { strength: 'Weak', color: 'text-error', bgColor: 'bg-error' };
    if (metRequirements < 4) return { strength: 'Medium', color: 'text-warning', bgColor: 'bg-warning' };
    return { strength: 'Strong', color: 'text-success', bgColor: 'bg-success' };
  };

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({ ...prev, [field]: value }));
  };

  const handleProfileSave = () => {
    console.log('Saving profile:', profileData);
  };

  const handlePasswordSave = () => {
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    console.log('Changing password');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleEnable2FA = () => {
    if (!twoFactorEnabled) {
      setShowQRCode(true);
      const codes = Array.from({ length: 8 }, () => 
        Math.random()?.toString(36)?.substring(2, 8)?.toUpperCase()
      );
      setBackupCodes(codes);
    }
    setTwoFactorEnabled(!twoFactorEnabled);
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="User" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
            <p className="text-sm text-muted-foreground">Update your account details and profile information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="First Name"
            type="text"
            value={profileData?.firstName}
            onChange={(e) => handleProfileChange('firstName', e?.target?.value)}
            required
          />
          <Input
            label="Last Name"
            type="text"
            value={profileData?.lastName}
            onChange={(e) => handleProfileChange('lastName', e?.target?.value)}
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={profileData?.email}
            onChange={(e) => handleProfileChange('email', e?.target?.value)}
            description="This email will be used for notifications and account recovery"
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            value={profileData?.phone}
            onChange={(e) => handleProfileChange('phone', e?.target?.value)}
          />
          <Input
            label="Company"
            type="text"
            value={profileData?.company}
            onChange={(e) => handleProfileChange('company', e?.target?.value)}
          />
          <Input
            label="Role"
            type="text"
            value={profileData?.role}
            onChange={(e) => handleProfileChange('role', e?.target?.value)}
          />
        </div>

        <div className="flex justify-end mt-6">
          <Button variant="default" onClick={handleProfileSave} iconName="Save" iconPosition="left">
            Save Changes
          </Button>
        </div>
      </div>
      {/* Password Change */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
            <Icon name="Lock" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Change Password</h3>
            <p className="text-sm text-muted-foreground">Ensure your account stays secure with a strong password</p>
          </div>
        </div>

        <div className="space-y-6">
          <Input
            label="Current Password"
            type="password"
            value={passwordData?.currentPassword}
            onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
            required
          />
          
          <div className="space-y-4">
            <Input
              label="New Password"
              type="password"
              value={passwordData?.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
              required
            />
            
            {passwordData?.newPassword && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Password strength:</span>
                  <span className={`text-sm font-medium ${passwordStrength?.color}`}>
                    {passwordStrength?.strength}
                  </span>
                </div>
                
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${passwordStrength?.bgColor}`}
                    style={{ width: `${(passwordRequirements?.filter(req => req?.met)?.length / passwordRequirements?.length) * 100}%` }}
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {passwordRequirements?.map((req, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon 
                        name={req?.met ? "CheckCircle" : "Circle"} 
                        size={16} 
                        className={req?.met ? "text-success" : "text-muted-foreground"} 
                      />
                      <span className={`text-sm ${req?.met ? "text-success" : "text-muted-foreground"}`}>
                        {req?.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Input
            label="Confirm New Password"
            type="password"
            value={passwordData?.confirmPassword}
            onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
            error={passwordData?.confirmPassword && passwordData?.newPassword !== passwordData?.confirmPassword ? "Passwords do not match" : ""}
            required
          />
        </div>

        <div className="flex justify-end mt-6">
          <Button 
            variant="warning" 
            onClick={handlePasswordSave}
            disabled={!passwordData?.currentPassword || !passwordData?.newPassword || passwordData?.newPassword !== passwordData?.confirmPassword}
            iconName="Shield" 
            iconPosition="left"
          >
            Update Password
          </Button>
        </div>
      </div>
      {/* Two-Factor Authentication */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <Icon name="Smartphone" size={20} color="white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Two-Factor Authentication</h3>
              <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
            </div>
          </div>
          <Button
            variant={twoFactorEnabled ? "destructive" : "success"}
            onClick={handleEnable2FA}
            iconName={twoFactorEnabled ? "ShieldOff" : "ShieldCheck"}
            iconPosition="left"
          >
            {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
          </Button>
        </div>

        {twoFactorEnabled && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 p-4 bg-success/10 border border-success/20 rounded-lg">
              <Icon name="CheckCircle" size={20} className="text-success" />
              <span className="text-sm text-success font-medium">Two-factor authentication is enabled</span>
            </div>

            {showQRCode && (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-48 h-48 bg-muted border-2 border-dashed border-border rounded-lg mx-auto flex items-center justify-center mb-4">
                    <div className="text-center">
                      <Icon name="QrCode" size={48} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">QR Code for Authenticator App</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-foreground">Backup Codes</h4>
                  <p className="text-sm text-muted-foreground">
                    Save these backup codes in a secure location. You can use them to access your account if you lose your authenticator device.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {backupCodes?.map((code, index) => (
                      <div key={index} className="p-2 bg-muted rounded text-center font-mono text-sm">
                        {code}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" iconName="Download" iconPosition="left" className="w-full sm:w-auto">
                    Download Backup Codes
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {!twoFactorEnabled && (
          <div className="flex items-center space-x-2 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <Icon name="AlertTriangle" size={20} className="text-warning" />
            <span className="text-sm text-warning font-medium">Two-factor authentication is disabled</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileTab;
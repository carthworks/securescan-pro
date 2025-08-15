import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AccountTab = () => {
  const [subscriptionData] = useState({
    plan: 'Professional',
    status: 'Active',
    billingCycle: 'Monthly',
    nextBilling: '2024-09-15',
    amount: '$49.99',
    paymentMethod: '**** **** **** 4242'
  });

  const [usageData] = useState({
    scansUsed: 847,
    scansLimit: 1000,
    apiCallsUsed: 12543,
    apiCallsLimit: 50000,
    storageUsed: 2.3,
    storageLimit: 10
  });

  const [billingHistory] = useState([
    {
      id: 1,
      date: '2024-08-15',
      amount: '$49.99',
      status: 'Paid',
      description: 'Professional Plan - Monthly',
      invoice: 'INV-2024-08-001'
    },
    {
      id: 2,
      date: '2024-07-15',
      amount: '$49.99',
      status: 'Paid',
      description: 'Professional Plan - Monthly',
      invoice: 'INV-2024-07-001'
    },
    {
      id: 3,
      date: '2024-06-15',
      amount: '$49.99',
      status: 'Paid',
      description: 'Professional Plan - Monthly',
      invoice: 'INV-2024-06-001'
    }
  ]);

  const [availablePlans] = useState([
    {
      name: 'Starter',
      price: '$19.99',
      features: ['100 scans/month', '5,000 API calls', '1GB storage', 'Email support'],
      current: false
    },
    {
      name: 'Professional',
      price: '$49.99',
      features: ['1,000 scans/month', '50,000 API calls', '10GB storage', 'Priority support', 'Advanced reporting'],
      current: true
    },
    {
      name: 'Enterprise',
      price: '$199.99',
      features: ['Unlimited scans', 'Unlimited API calls', '100GB storage', '24/7 support', 'Custom integrations', 'SLA guarantee'],
      current: false
    }
  ]);

  const handleUpgradePlan = (planName) => {
    console.log(`Upgrading to ${planName} plan`);
  };

  const handleDownloadInvoice = (invoiceId) => {
    console.log(`Downloading invoice: ${invoiceId}`);
  };

  const handleExportData = () => {
    console.log('Exporting account data');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Deleting account');
    }
  };

  const getUsagePercentage = (used, limit) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className="space-y-8">
      {/* Subscription Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="CreditCard" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Subscription Details</h3>
            <p className="text-sm text-muted-foreground">Manage your subscription and billing information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Current Plan</label>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-foreground">{subscriptionData?.plan}</span>
              <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                {subscriptionData?.status}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Billing Cycle</label>
            <div className="text-lg font-semibold text-foreground">{subscriptionData?.billingCycle}</div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Next Billing</label>
            <div className="text-lg font-semibold text-foreground">{subscriptionData?.nextBilling}</div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Amount</label>
            <div className="text-lg font-semibold text-foreground">{subscriptionData?.amount}</div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Payment Method</label>
            <div className="flex items-center space-x-2">
              <Icon name="CreditCard" size={16} className="text-muted-foreground" />
              <span className="text-lg font-semibold text-foreground">{subscriptionData?.paymentMethod}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <Button variant="outline" iconName="Edit" iconPosition="left">
            Update Payment Method
          </Button>
          <Button variant="outline" iconName="Calendar" iconPosition="left">
            Change Billing Cycle
          </Button>
          <Button variant="destructive" iconName="X" iconPosition="left">
            Cancel Subscription
          </Button>
        </div>
      </div>
      {/* Usage Metrics */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Usage Metrics</h3>
            <p className="text-sm text-muted-foreground">Track your current usage against plan limits</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Scans Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Vulnerability Scans</span>
              <span className="text-sm text-muted-foreground">
                {usageData?.scansUsed?.toLocaleString()} / {usageData?.scansLimit?.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${getUsageColor(getUsagePercentage(usageData?.scansUsed, usageData?.scansLimit))}`}
                style={{ width: `${getUsagePercentage(usageData?.scansUsed, usageData?.scansLimit)}%` }}
              />
            </div>
          </div>

          {/* API Calls Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">API Calls</span>
              <span className="text-sm text-muted-foreground">
                {usageData?.apiCallsUsed?.toLocaleString()} / {usageData?.apiCallsLimit?.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${getUsageColor(getUsagePercentage(usageData?.apiCallsUsed, usageData?.apiCallsLimit))}`}
                style={{ width: `${getUsagePercentage(usageData?.apiCallsUsed, usageData?.apiCallsLimit)}%` }}
              />
            </div>
          </div>

          {/* Storage Usage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Storage</span>
              <span className="text-sm text-muted-foreground">
                {usageData?.storageUsed}GB / {usageData?.storageLimit}GB
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${getUsageColor(getUsagePercentage(usageData?.storageUsed, usageData?.storageLimit))}`}
                style={{ width: `${getUsagePercentage(usageData?.storageUsed, usageData?.storageLimit)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Available Plans */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Available Plans</h3>
            <p className="text-sm text-muted-foreground">Upgrade or downgrade your subscription plan</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availablePlans?.map((plan) => (
            <div 
              key={plan?.name} 
              className={`border rounded-lg p-6 ${plan?.current ? 'border-primary bg-primary/5' : 'border-border'}`}
            >
              <div className="text-center mb-4">
                <h4 className="text-lg font-semibold text-foreground mb-2">{plan?.name}</h4>
                <div className="text-3xl font-bold text-foreground mb-1">{plan?.price}</div>
                <div className="text-sm text-muted-foreground">per month</div>
              </div>

              <ul className="space-y-2 mb-6">
                {plan?.features?.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan?.current ? "outline" : "default"}
                fullWidth
                disabled={plan?.current}
                onClick={() => handleUpgradePlan(plan?.name)}
              >
                {plan?.current ? "Current Plan" : "Upgrade"}
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Billing History */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
            <Icon name="Receipt" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Billing History</h3>
            <p className="text-sm text-muted-foreground">View and download your billing history</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-foreground">Date</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Description</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {billingHistory?.map((bill) => (
                <tr key={bill?.id} className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">{bill?.date}</td>
                  <td className="py-3 px-4 text-foreground">{bill?.description}</td>
                  <td className="py-3 px-4 text-foreground font-medium">{bill?.amount}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                      {bill?.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadInvoice(bill?.invoice)}
                      iconName="Download"
                      iconPosition="left"
                    >
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Account Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-destructive rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} color="white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Account Actions</h3>
            <p className="text-sm text-muted-foreground">Export your data or delete your account</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <h4 className="font-medium text-foreground">Export Account Data</h4>
              <p className="text-sm text-muted-foreground">Download all your account data and scan results</p>
            </div>
            <Button variant="outline" onClick={handleExportData} iconName="Download" iconPosition="left">
              Export Data
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
            <div>
              <h4 className="font-medium text-destructive">Delete Account</h4>
              <p className="text-sm text-muted-foreground">Permanently delete your account and all associated data</p>
            </div>
            <Button variant="destructive" onClick={handleDeleteAccount} iconName="Trash2" iconPosition="left">
              Delete Account
            </Button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning mb-1">Important Notice</p>
              <p className="text-muted-foreground">
                Account deletion is permanent and cannot be undone. All your scan data, reports, and settings will be permanently removed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountTab;
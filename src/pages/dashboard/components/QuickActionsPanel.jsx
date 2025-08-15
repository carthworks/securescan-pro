import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsPanel = () => {
  const scheduledScans = [
    {
      id: 1,
      url: "https://example.com",
      nextRun: "2025-08-16 09:00",
      frequency: "Daily"
    },
    {
      id: 2,
      url: "https://mystore.com",
      nextRun: "2025-08-18 14:00",
      frequency: "Weekly"
    },
    {
      id: 3,
      url: "https://blog.company.com",
      nextRun: "2025-09-01 10:00",
      frequency: "Monthly"
    }
  ];

  const exportOptions = [
    { label: "Export All Reports (PDF)", icon: "FileText", action: "pdf" },
    { label: "Export Summary (CSV)", icon: "Download", action: "csv" },
    { label: "Export Metrics (JSON)", icon: "Code", action: "json" }
  ];

  const handleExport = (action) => {
    console.log(`Exporting ${action} format...`);
    // Export logic would go here
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <Link to="/new-scan-setup" className="block">
            <Button variant="default" fullWidth iconName="Plus" iconPosition="left">
              Start New Scan
            </Button>
          </Link>
          <Link to="/scan-history" className="block">
            <Button variant="outline" fullWidth iconName="History" iconPosition="left">
              View Scan History
            </Button>
          </Link>
          <Link to="/scan-results-reports" className="block">
            <Button variant="outline" fullWidth iconName="FileText" iconPosition="left">
              Latest Reports
            </Button>
          </Link>
        </div>
      </div>
      {/* Scheduled Scans */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Scheduled Scans</h3>
          <Button variant="ghost" size="sm" iconName="Settings" />
        </div>
        <div className="space-y-3">
          {scheduledScans?.map((scan) => (
            <div key={scan?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Globe" size={14} className="text-muted-foreground flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground truncate">
                    {scan?.url}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <Icon name="Clock" size={12} />
                  <span>{scan?.nextRun}</span>
                  <span>•</span>
                  <span>{scan?.frequency}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" iconName="Play" />
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="outline" size="sm" fullWidth iconName="Calendar" iconPosition="left">
            Manage Schedule
          </Button>
        </div>
      </div>
      {/* Export Options */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">Export Options</h3>
        <div className="space-y-2">
          {exportOptions?.map((option, index) => (
            <button
              key={index}
              onClick={() => handleExport(option?.action)}
              className="flex items-center space-x-3 w-full p-3 text-left hover:bg-muted/30 rounded-lg transition-smooth"
            >
              <Icon name={option?.icon} size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* System Status */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-foreground">Scanning Engine</span>
            </div>
            <span className="text-xs text-success font-medium">Online</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-foreground">Database</span>
            </div>
            <span className="text-xs text-success font-medium">Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span className="text-sm text-foreground">API Rate Limit</span>
            </div>
            <span className="text-xs text-warning font-medium">85% Used</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;
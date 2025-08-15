import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentScansTable = () => {
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');

  const recentScans = [
    {
      id: 1,
      url: "https://example.com",
      date: "2025-08-15",
      time: "14:30",
      status: "completed",
      vulnerabilities: {
        critical: 2,
        high: 5,
        medium: 8,
        low: 12
      },
      totalVulns: 27,
      securityScore: 65
    },
    {
      id: 2,
      url: "https://mystore.com",
      date: "2025-08-15",
      time: "13:45",
      status: "running",
      vulnerabilities: {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
      },
      totalVulns: 0,
      securityScore: null,
      progress: 45
    },
    {
      id: 3,
      url: "https://blog.company.com",
      date: "2025-08-15",
      time: "12:15",
      status: "completed",
      vulnerabilities: {
        critical: 0,
        high: 2,
        medium: 4,
        low: 6
      },
      totalVulns: 12,
      securityScore: 82
    },
    {
      id: 4,
      url: "https://api.service.com",
      date: "2025-08-15",
      time: "11:20",
      status: "failed",
      vulnerabilities: {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
      },
      totalVulns: 0,
      securityScore: null,
      error: "Connection timeout"
    },
    {
      id: 5,
      url: "https://portal.enterprise.com",
      date: "2025-08-14",
      time: "16:45",
      status: "completed",
      vulnerabilities: {
        critical: 1,
        high: 3,
        medium: 7,
        low: 15
      },
      totalVulns: 26,
      securityScore: 58
    }
  ];

  const getStatusBadge = (status, progress = null, error = null) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
            <Icon name="CheckCircle" size={12} className="mr-1" />
            Completed
          </span>
        );
      case 'running':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning">
            <Icon name="Clock" size={12} className="mr-1" />
            Running ({progress}%)
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
            <Icon name="XCircle" size={12} className="mr-1" />
            Failed
          </span>
        );
      default:
        return null;
    }
  };

  const getSecurityScoreBadge = (score) => {
    if (score === null) return <span className="text-muted-foreground">-</span>;
    
    let colorClass = '';
    if (score >= 80) colorClass = 'text-success';
    else if (score >= 60) colorClass = 'text-warning';
    else colorClass = 'text-destructive';

    return <span className={`font-medium ${colorClass}`}>{score}/100</span>;
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Scans</h3>
          <Link to="/scan-history">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('url')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Target URL</span>
                  <Icon name={getSortIcon('url')} size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Date & Time</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Vulnerabilities</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Security Score</th>
              <th className="text-right py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recentScans?.map((scan) => (
              <tr key={scan?.id} className="hover:bg-muted/30 transition-smooth">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <Icon name="Globe" size={16} className="text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground truncate max-w-xs">
                      {scan?.url}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="text-sm text-foreground">
                    {scan?.date}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {scan?.time}
                  </div>
                </td>
                <td className="py-4 px-6">
                  {getStatusBadge(scan?.status, scan?.progress, scan?.error)}
                </td>
                <td className="py-4 px-6">
                  {scan?.status === 'completed' ? (
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-destructive rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.critical}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-warning rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.high}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.medium}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.low}</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">-</span>
                  )}
                </td>
                <td className="py-4 px-6">
                  {getSecurityScoreBadge(scan?.securityScore)}
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    {scan?.status === 'completed' && (
                      <Link to="/scan-results-reports">
                        <Button variant="outline" size="sm">
                          <Icon name="Eye" size={14} className="mr-1" />
                          View
                        </Button>
                      </Link>
                    )}
                    <Button variant="outline" size="sm">
                      <Icon name="RotateCcw" size={14} className="mr-1" />
                      Rescan
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-border">
        {recentScans?.map((scan) => (
          <div key={scan?.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Globe" size={16} className="text-muted-foreground flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground truncate">
                    {scan?.url}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {scan?.date} at {scan?.time}
                </div>
              </div>
              {getStatusBadge(scan?.status, scan?.progress, scan?.error)}
            </div>
            
            {scan?.status === 'completed' && (
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.critical}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.high}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.medium}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-xs text-muted-foreground">{scan?.vulnerabilities?.low}</span>
                  </div>
                </div>
                <div className="text-sm">
                  {getSecurityScoreBadge(scan?.securityScore)}
                </div>
              </div>
            )}
            
            <div className="flex items-center space-x-2">
              {scan?.status === 'completed' && (
                <Link to="/scan-results-reports" className="flex-1">
                  <Button variant="outline" size="sm" fullWidth>
                    <Icon name="Eye" size={14} className="mr-1" />
                    View Report
                  </Button>
                </Link>
              )}
              <Button variant="outline" size="sm" className="flex-1">
                <Icon name="RotateCcw" size={14} className="mr-1" />
                Rescan
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentScansTable;
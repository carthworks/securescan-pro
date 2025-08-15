import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScanHistoryTable = ({ scans, onSort, sortConfig, onBulkAction, selectedScans, onSelectScan, onSelectAll }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { color: 'bg-success text-success-foreground', icon: 'CheckCircle' },
      'in-progress': { color: 'bg-warning text-warning-foreground', icon: 'Clock' },
      failed: { color: 'bg-destructive text-destructive-foreground', icon: 'XCircle' },
      scheduled: { color: 'bg-secondary text-secondary-foreground', icon: 'Calendar' }
    };

    const config = statusConfig?.[status] || statusConfig?.completed;

    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status?.replace('-', ' ')}</span>
      </span>
    );
  };

  const getSeverityBadge = (severity, count) => {
    if (count === 0) return null;

    const severityConfig = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    };

    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${severityConfig?.[severity]}`}>
        {count}
      </span>
    );
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const handleSort = (column) => {
    const direction = sortConfig?.key === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ key: column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header */}
      <div className="p-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedScans?.length === scans?.length && scans?.length > 0}
                onChange={onSelectAll}
                className="rounded border-border"
              />
              <span className="text-sm text-muted-foreground">
                {selectedScans?.length > 0 ? `${selectedScans?.length} selected` : 'Select all'}
              </span>
            </label>
          </div>

          {selectedScans?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('compare')}
                iconName="GitCompare"
                iconPosition="left"
              >
                Compare
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('export')}
                iconName="Download"
                iconPosition="left"
              >
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('delete')}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 p-4"></th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Date</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('targetUrl')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Target URL</span>
                  <Icon name={getSortIcon('targetUrl')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('duration')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Duration</span>
                  <Icon name={getSortIcon('duration')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">Vulnerabilities</th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('securityScore')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Score</span>
                  <Icon name={getSortIcon('securityScore')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">Status</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {scans?.map((scan) => (
              <tr
                key={scan?.id}
                className={`border-b border-border hover:bg-muted/50 transition-smooth ${
                  selectedScans?.includes(scan?.id) ? 'bg-primary/5' : ''
                }`}
                onMouseEnter={() => setHoveredRow(scan?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedScans?.includes(scan?.id)}
                    onChange={() => onSelectScan(scan?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="text-sm text-foreground">
                    {formatDate(scan?.date)}
                  </div>
                </td>
                <td className="p-4">
                  <div className="max-w-xs">
                    <div className="text-sm font-medium text-foreground truncate">
                      {scan?.targetUrl}
                    </div>
                    {scan?.isScheduled && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Next: {formatDate(scan?.nextRun)}
                      </div>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">
                    {formatDuration(scan?.duration)}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    {getSeverityBadge('critical', scan?.vulnerabilities?.critical)}
                    {getSeverityBadge('high', scan?.vulnerabilities?.high)}
                    {getSeverityBadge('medium', scan?.vulnerabilities?.medium)}
                    {getSeverityBadge('low', scan?.vulnerabilities?.low)}
                  </div>
                </td>
                <td className="p-4">
                  <div className={`text-lg font-bold ${getScoreColor(scan?.securityScore)}`}>
                    {scan?.securityScore}
                  </div>
                </td>
                <td className="p-4">
                  {getStatusBadge(scan?.status)}
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open(`/scan-results-reports?id=${scan?.id}`, '_blank')}
                      iconName="Eye"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log('Download PDF', scan?.id)}
                      iconName="Download"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log('Re-scan', scan?.id)}
                      iconName="RefreshCw"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => console.log('Compare', scan?.id)}
                      iconName="GitCompare"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {scans?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="History" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No scan history found</h3>
          <p className="text-muted-foreground mb-4">
            Start your first security scan to see results here.
          </p>
          <Button
            variant="default"
            onClick={() => window.location.href = '/new-scan-setup'}
            iconName="Plus"
            iconPosition="left"
          >
            Start New Scan
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScanHistoryTable;
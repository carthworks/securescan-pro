import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MobileHistoryCard = ({ scan, onSelect, isSelected }) => {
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

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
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

  const getTotalVulnerabilities = () => {
    return scan?.vulnerabilities?.critical + scan?.vulnerabilities?.high + 
           scan?.vulnerabilities?.medium + scan?.vulnerabilities?.low;
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-smooth ${
      isSelected ? 'ring-2 ring-primary' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(scan?.id)}
            className="rounded border-border"
          />
          <div className="text-sm text-muted-foreground">
            {formatDate(scan?.date)}
          </div>
        </div>
        {getStatusBadge(scan?.status)}
      </div>
      {/* URL and Score */}
      <div className="mb-3">
        <div className="text-sm font-medium text-foreground mb-1 truncate">
          {scan?.targetUrl}
        </div>
        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            Duration: {formatDuration(scan?.duration)}
          </div>
          <div className={`text-lg font-bold ${getScoreColor(scan?.securityScore)}`}>
            {scan?.securityScore}
          </div>
        </div>
      </div>
      {/* Vulnerabilities */}
      <div className="mb-4">
        <div className="text-xs text-muted-foreground mb-2">
          {getTotalVulnerabilities()} vulnerabilities found
        </div>
        <div className="grid grid-cols-4 gap-2">
          {scan?.vulnerabilities?.critical > 0 && (
            <div className="text-center">
              <div className="text-xs font-medium text-red-600">{scan?.vulnerabilities?.critical}</div>
              <div className="text-xs text-muted-foreground">Critical</div>
            </div>
          )}
          {scan?.vulnerabilities?.high > 0 && (
            <div className="text-center">
              <div className="text-xs font-medium text-orange-600">{scan?.vulnerabilities?.high}</div>
              <div className="text-xs text-muted-foreground">High</div>
            </div>
          )}
          {scan?.vulnerabilities?.medium > 0 && (
            <div className="text-center">
              <div className="text-xs font-medium text-yellow-600">{scan?.vulnerabilities?.medium}</div>
              <div className="text-xs text-muted-foreground">Medium</div>
            </div>
          )}
          {scan?.vulnerabilities?.low > 0 && (
            <div className="text-center">
              <div className="text-xs font-medium text-green-600">{scan?.vulnerabilities?.low}</div>
              <div className="text-xs text-muted-foreground">Low</div>
            </div>
          )}
        </div>
      </div>
      {/* Scheduled Info */}
      {scan?.isScheduled && (
        <div className="mb-3 p-2 bg-muted/30 rounded-lg">
          <div className="text-xs text-muted-foreground">
            Next scan: {formatDate(scan?.nextRun)}
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open(`/scan-results-reports?id=${scan?.id}`, '_blank')}
          iconName="Eye"
          iconPosition="left"
          className="flex-1"
        >
          View
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => console.log('Download PDF', scan?.id)}
          iconName="Download"
        >
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => console.log('Re-scan', scan?.id)}
          iconName="RefreshCw"
        >
        </Button>
      </div>
    </div>
  );
};

export default MobileHistoryCard;
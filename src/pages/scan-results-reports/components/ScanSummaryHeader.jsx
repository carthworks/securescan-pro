import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScanSummaryHeader = ({ scanData, onExport }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Scan Metadata */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Scan Results</h1>
              <p className="text-muted-foreground">{scanData?.targetUrl}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {new Date(scanData.scanDate)?.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Duration: {scanData?.duration}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {scanData?.pagesScanned} pages scanned
              </span>
            </div>
          </div>
        </div>

        {/* Security Score */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className={`${getScoreBgColor(scanData?.securityScore)} rounded-lg p-4 text-center`}>
            <div className={`text-3xl font-bold ${getScoreColor(scanData?.securityScore)}`}>
              {scanData?.securityScore}
            </div>
            <div className="text-sm text-muted-foreground">Security Score</div>
          </div>
          
          {/* Export Actions */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={() => onExport('pdf')}
            >
              Export PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="FileText"
              iconPosition="left"
              onClick={() => onExport('csv')}
            >
              Export CSV
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanSummaryHeader;
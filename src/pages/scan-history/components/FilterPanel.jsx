import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFiltersChange, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const vulnerabilityTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'sql-injection', label: 'SQL Injection' },
    { value: 'xss', label: 'Cross-Site Scripting' },
    { value: 'csrf', label: 'CSRF' },
    { value: 'broken-auth', label: 'Broken Authentication' },
    { value: 'sensitive-data', label: 'Sensitive Data Exposure' },
    { value: 'security-misconfig', label: 'Security Misconfiguration' },
    { value: 'insecure-direct-object', label: 'Insecure Direct Object References' },
    { value: 'insufficient-attack-protection', label: 'Insufficient Attack Protection' },
    { value: 'unvalidated-redirects', label: 'Unvalidated Redirects' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'completed', label: 'Completed' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'failed', label: 'Failed' },
    { value: 'scheduled', label: 'Scheduled' }
  ];

  const scoreRangeOptions = [
    { value: 'all', label: 'All Scores' },
    { value: '90-100', label: '90-100 (Excellent)' },
    { value: '70-89', label: '70-89 (Good)' },
    { value: '50-69', label: '50-69 (Fair)' },
    { value: '0-49', label: '0-49 (Poor)' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Filter" size={20} />
          <span>Filter Scans</span>
        </h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {isExpanded ? 'Less' : 'More'} Filters
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Input
          label="Target URL"
          type="text"
          placeholder="Search by URL..."
          value={filters?.targetUrl}
          onChange={(e) => handleFilterChange('targetUrl', e?.target?.value)}
        />

        <div className="grid grid-cols-2 gap-2">
          <Input
            label="From Date"
            type="date"
            value={filters?.dateFrom}
            onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
          />
          <Input
            label="To Date"
            type="date"
            value={filters?.dateTo}
            onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
          />
        </div>

        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => handleFilterChange('status', value)}
        />

        <Select
          label="Security Score"
          options={scoreRangeOptions}
          value={filters?.scoreRange}
          onChange={(value) => handleFilterChange('scoreRange', value)}
        />
      </div>
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border">
          <Select
            label="Vulnerability Type"
            options={vulnerabilityTypeOptions}
            value={filters?.vulnerabilityType}
            onChange={(value) => handleFilterChange('vulnerabilityType', value)}
          />

          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Min Duration (sec)"
              type="number"
              placeholder="0"
              value={filters?.minDuration}
              onChange={(e) => handleFilterChange('minDuration', e?.target?.value)}
            />
            <Input
              label="Max Duration (sec)"
              type="number"
              placeholder="300"
              value={filters?.maxDuration}
              onChange={(e) => handleFilterChange('maxDuration', e?.target?.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Input
              label="Min Vulnerabilities"
              type="number"
              placeholder="0"
              value={filters?.minVulnerabilities}
              onChange={(e) => handleFilterChange('minVulnerabilities', e?.target?.value)}
            />
            <Input
              label="Max Vulnerabilities"
              type="number"
              placeholder="100"
              value={filters?.maxVulnerabilities}
              onChange={(e) => handleFilterChange('maxVulnerabilities', e?.target?.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
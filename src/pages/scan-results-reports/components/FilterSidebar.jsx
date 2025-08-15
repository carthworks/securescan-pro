import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, vulnerabilityStats }) => {
  const severityOptions = [
    { value: 'critical', label: 'Critical', count: vulnerabilityStats?.critical },
    { value: 'high', label: 'High', count: vulnerabilityStats?.high },
    { value: 'medium', label: 'Medium', count: vulnerabilityStats?.medium },
    { value: 'low', label: 'Low', count: vulnerabilityStats?.low }
  ];

  const categoryOptions = [
    { value: 'injection', label: 'Injection', count: 8 },
    { value: 'broken-auth', label: 'Broken Authentication', count: 3 },
    { value: 'sensitive-data', label: 'Sensitive Data Exposure', count: 5 },
    { value: 'xxe', label: 'XML External Entities', count: 2 },
    { value: 'broken-access', label: 'Broken Access Control', count: 4 },
    { value: 'security-misconfig', label: 'Security Misconfiguration', count: 6 },
    { value: 'xss', label: 'Cross-Site Scripting', count: 7 },
    { value: 'insecure-deserialization', label: 'Insecure Deserialization', count: 1 },
    { value: 'vulnerable-components', label: 'Vulnerable Components', count: 3 },
    { value: 'logging-monitoring', label: 'Insufficient Logging', count: 2 }
  ];

  const statusOptions = [
    { value: 'open', label: 'Open', count: 35 },
    { value: 'fixed', label: 'Fixed', count: 6 },
    { value: 'in-progress', label: 'In Progress', count: 4 }
  ];

  const handleSeverityChange = (severity, checked) => {
    const newSeverities = checked 
      ? [...filters?.severities, severity]
      : filters?.severities?.filter(s => s !== severity);
    onFilterChange({ ...filters, severities: newSeverities });
  };

  const handleCategoryChange = (category, checked) => {
    const newCategories = checked 
      ? [...filters?.categories, category]
      : filters?.categories?.filter(c => c !== category);
    onFilterChange({ ...filters, categories: newCategories });
  };

  const handleStatusChange = (status, checked) => {
    const newStatuses = checked 
      ? [...filters?.statuses, status]
      : filters?.statuses?.filter(s => s !== status);
    onFilterChange({ ...filters, statuses: newStatuses });
  };

  const hasActiveFilters = filters?.severities?.length > 0 || filters?.categories?.length > 0 || filters?.statuses?.length > 0;

  return (
    <div className="bg-card border border-border rounded-lg p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Icon name="Filter" size={18} />
          Filters
        </h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-xs"
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="space-y-6">
        {/* Severity Filter */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Severity</h4>
          <div className="space-y-2">
            {severityOptions?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={filters?.severities?.includes(option?.value)}
                  onChange={(e) => handleSeverityChange(option?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {option?.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">OWASP Category</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {categoryOptions?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={filters?.categories?.includes(option?.value)}
                  onChange={(e) => handleCategoryChange(option?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {option?.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-3">Remediation Status</h4>
          <div className="space-y-2">
            {statusOptions?.map((option) => (
              <div key={option?.value} className="flex items-center justify-between">
                <Checkbox
                  label={option?.label}
                  checked={filters?.statuses?.includes(option?.value)}
                  onChange={(e) => handleStatusChange(option?.value, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                  {option?.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import FilterPanel from './components/FilterPanel';
import ScanHistoryTable from './components/ScanHistoryTable';
import TrendAnalysis from './components/TrendAnalysis';
import Pagination from './components/Pagination';
import MobileHistoryCard from './components/MobileHistoryCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ScanHistory = () => {
  const [filters, setFilters] = useState({
    targetUrl: '',
    dateFrom: '',
    dateTo: '',
    status: 'all',
    scoreRange: 'all',
    vulnerabilityType: 'all',
    minDuration: '',
    maxDuration: '',
    minVulnerabilities: '',
    maxVulnerabilities: ''
  });

  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'desc'
  });

  const [selectedScans, setSelectedScans] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [showTrendAnalysis, setShowTrendAnalysis] = useState(true);

  // Mock scan history data
  const mockScans = [
    {
      id: 'scan-001',
      date: '2025-01-15T10:30:00Z',
      targetUrl: 'https://example-ecommerce.com',
      duration: 245,
      vulnerabilities: { critical: 2, high: 5, medium: 8, low: 12 },
      securityScore: 65,
      status: 'completed',
      isScheduled: true,
      nextRun: '2025-01-22T10:30:00Z'
    },
    {
      id: 'scan-002',
      date: '2025-01-14T14:15:00Z',
      targetUrl: 'https://corporate-website.com',
      duration: 189,
      vulnerabilities: { critical: 0, high: 2, medium: 4, low: 6 },
      securityScore: 85,
      status: 'completed',
      isScheduled: false,
      nextRun: null
    },
    {
      id: 'scan-003',
      date: '2025-01-13T09:45:00Z',
      targetUrl: 'https://blog-platform.net',
      duration: 156,
      vulnerabilities: { critical: 1, high: 3, medium: 7, low: 9 },
      securityScore: 72,
      status: 'completed',
      isScheduled: true,
      nextRun: '2025-01-20T09:45:00Z'
    },
    {
      id: 'scan-004',
      date: '2025-01-12T16:20:00Z',
      targetUrl: 'https://api-service.io',
      duration: 298,
      vulnerabilities: { critical: 3, high: 7, medium: 11, low: 15 },
      securityScore: 45,
      status: 'completed',
      isScheduled: false,
      nextRun: null
    },
    {
      id: 'scan-005',
      date: '2025-01-11T11:10:00Z',
      targetUrl: 'https://mobile-app-backend.com',
      duration: 0,
      vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
      securityScore: 0,
      status: 'failed',
      isScheduled: false,
      nextRun: null
    },
    {
      id: 'scan-006',
      date: '2025-01-10T13:30:00Z',
      targetUrl: 'https://secure-banking.com',
      duration: 167,
      vulnerabilities: { critical: 0, high: 1, medium: 2, low: 3 },
      securityScore: 92,
      status: 'completed',
      isScheduled: true,
      nextRun: '2025-01-17T13:30:00Z'
    }
  ];

  // Mock trend data
  const mockTrendData = [
    { date: 'Jan 1', score: 78, scansCount: 2 },
    { date: 'Jan 2', score: 82, scansCount: 1 },
    { date: 'Jan 3', score: 75, scansCount: 3 },
    { date: 'Jan 4', score: 88, scansCount: 2 },
    { date: 'Jan 5', score: 91, scansCount: 1 },
    { date: 'Jan 6', score: 85, scansCount: 2 },
    { date: 'Jan 7', score: 79, scansCount: 4 }
  ];

  // Mock vulnerability types data
  const mockVulnerabilityTypes = [
    { name: 'XSS', count: 45 },
    { name: 'SQL Injection', count: 32 },
    { name: 'CSRF', count: 28 },
    { name: 'Broken Auth', count: 22 },
    { name: 'Data Exposure', count: 18 },
    { name: 'Misconfiguration', count: 15 }
  ];

  // Mock improvement metrics
  const mockImprovementMetrics = [
    {
      label: 'Average Security Score',
      description: 'Last 30 days vs previous 30 days',
      value: '78.5',
      change: '+5.2%',
      trend: 'up'
    },
    {
      label: 'Critical Vulnerabilities',
      description: 'Average per scan',
      value: '1.2',
      change: '-0.8',
      trend: 'down'
    },
    {
      label: 'Scan Frequency',
      description: 'Scans per week',
      value: '12',
      change: '+3',
      trend: 'up'
    },
    {
      label: 'Resolution Time',
      description: 'Average days to fix',
      value: '4.5',
      change: '-1.2',
      trend: 'down'
    }
  ];

  const filteredScans = mockScans?.filter(scan => {
    if (filters?.targetUrl && !scan?.targetUrl?.toLowerCase()?.includes(filters?.targetUrl?.toLowerCase())) {
      return false;
    }
    if (filters?.status !== 'all' && scan?.status !== filters?.status) {
      return false;
    }
    if (filters?.scoreRange !== 'all') {
      const [min, max] = filters?.scoreRange?.split('-')?.map(Number);
      if (scan?.securityScore < min || scan?.securityScore > max) {
        return false;
      }
    }
    return true;
  });

  const sortedScans = [...filteredScans]?.sort((a, b) => {
    const aValue = a?.[sortConfig?.key];
    const bValue = b?.[sortConfig?.key];
    
    if (sortConfig?.direction === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const totalPages = Math.ceil(sortedScans?.length / itemsPerPage);
  const paginatedScans = sortedScans?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      targetUrl: '',
      dateFrom: '',
      dateTo: '',
      status: 'all',
      scoreRange: 'all',
      vulnerabilityType: 'all',
      minDuration: '',
      maxDuration: '',
      minVulnerabilities: '',
      maxVulnerabilities: ''
    });
    setCurrentPage(1);
  };

  const handleSort = (config) => {
    setSortConfig(config);
  };

  const handleSelectScan = (scanId) => {
    setSelectedScans(prev => 
      prev?.includes(scanId) 
        ? prev?.filter(id => id !== scanId)
        : [...prev, scanId]
    );
  };

  const handleSelectAll = () => {
    if (selectedScans?.length === paginatedScans?.length) {
      setSelectedScans([]);
    } else {
      setSelectedScans(paginatedScans?.map(scan => scan?.id));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk action: ${action}`, selectedScans);
    // Implement bulk actions here
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Scan History</h1>
              <p className="text-muted-foreground">
                Track and analyze your security scan results over time
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowTrendAnalysis(!showTrendAnalysis)}
                iconName={showTrendAnalysis ? "EyeOff" : "Eye"}
                iconPosition="left"
              >
                {showTrendAnalysis ? 'Hide' : 'Show'} Analytics
              </Button>
              <Button
                variant="default"
                onClick={() => window.location.href = '/new-scan-setup'}
                iconName="Plus"
                iconPosition="left"
              >
                New Scan
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
              />

              {/* Desktop Table View */}
              <div className="hidden md:block">
                <ScanHistoryTable
                  scans={paginatedScans}
                  onSort={handleSort}
                  sortConfig={sortConfig}
                  onBulkAction={handleBulkAction}
                  selectedScans={selectedScans}
                  onSelectScan={handleSelectScan}
                  onSelectAll={handleSelectAll}
                />
                
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={sortedScans?.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={handlePageChange}
                  onItemsPerPageChange={handleItemsPerPageChange}
                />
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {paginatedScans?.length > 0 ? (
                  <>
                    {paginatedScans?.map(scan => (
                      <MobileHistoryCard
                        key={scan?.id}
                        scan={scan}
                        onSelect={handleSelectScan}
                        isSelected={selectedScans?.includes(scan?.id)}
                      />
                    ))}
                    
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      totalItems={sortedScans?.length}
                      itemsPerPage={itemsPerPage}
                      onPageChange={handlePageChange}
                      onItemsPerPageChange={handleItemsPerPageChange}
                    />
                  </>
                ) : (
                  <div className="text-center py-12">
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
            </div>

            {/* Sidebar - Trend Analysis */}
            {showTrendAnalysis && (
              <div className="xl:col-span-1">
                <div className="sticky top-24">
                  <TrendAnalysis
                    trendData={mockTrendData}
                    vulnerabilityTypes={mockVulnerabilityTypes}
                    improvementMetrics={mockImprovementMetrics}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ScanHistory;
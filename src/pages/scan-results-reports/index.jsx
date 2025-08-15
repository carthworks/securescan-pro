import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ScanSummaryHeader from './components/ScanSummaryHeader';
import VulnerabilityOverview from './components/VulnerabilityOverview';
import VulnerabilityCard from './components/VulnerabilityCard';
import FilterSidebar from './components/FilterSidebar';
import TechnicalDataTab from './components/TechnicalDataTab';
import RiskScoringMethodology from './components/RiskScoringMethodology';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ScanResultsReports = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({
    severities: [],
    categories: [],
    statuses: []
  });
  const [vulnerabilities, setVulnerabilities] = useState([]);
  const [filteredVulnerabilities, setFilteredVulnerabilities] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Mock scan data
  const scanData = {
    targetUrl: "https://example-ecommerce.com",
    scanDate: "2025-08-15T04:02:28.113884",
    duration: "12m 34s",
    pagesScanned: 47,
    securityScore: 68
  };

  const vulnerabilityStats = {
    critical: 3,
    high: 8,
    medium: 9,
    low: 3
  };

  const executiveSummary = `The security assessment of https://example-ecommerce.com revealed 23 vulnerabilities across 8 OWASP categories. Critical findings include SQL injection vulnerabilities in the login system and reflected XSS in search functionality. The overall security score of 68 indicates moderate risk requiring immediate attention to critical and high-severity issues. Recommended priority: address authentication vulnerabilities first, implement proper input validation, and strengthen security headers configuration.`;

  // Mock vulnerability data
  const mockVulnerabilities = [
    {
      id: 1,
      title: "SQL Injection in Login Form",
      severity: "Critical",
      category: "Injection",
      description: "The login form is vulnerable to SQL injection attacks through the username parameter.",
      affectedEndpoints: ["/login", "/api/auth/login", "/admin/login"],
      technicalDetails: `The application fails to properly sanitize user input in the login form's username field. An attacker can inject malicious SQL code that gets executed by the database server, potentially allowing unauthorized access to sensitive data or complete system compromise.`,
      proofOfConcept: `POST /login HTTP/1.1
Host: example-ecommerce.com
Content-Type: application/x-www-form-urlencoded

username=admin' OR '1'='1' --&password=anything`,
      remediationSteps: [
        "Implement parameterized queries or prepared statements for all database interactions",
        "Add input validation and sanitization for all user inputs",
        "Use stored procedures with proper parameter binding",
        "Implement least privilege database access controls",
        "Add Web Application Firewall (WAF) rules to detect SQL injection attempts"
      ],
      cvssScore: "9.8",
      businessImpact: "Complete system compromise, data breach, unauthorized access to customer data",
      isFixed: false,
      notes: ""
    },
    {
      id: 2,
      title: "Reflected Cross-Site Scripting (XSS)",
      severity: "High",
      category: "Cross-Site Scripting",
      description: "User input in search functionality is reflected without proper encoding.",
      affectedEndpoints: ["/search", "/api/search"],
      technicalDetails: `The search functionality reflects user input directly in the response without proper HTML encoding or validation. This allows attackers to inject malicious JavaScript code that executes in victims' browsers when they click on crafted links.`,
      proofOfConcept: `GET /search?q=<script>alert('XSS')</script> HTTP/1.1
Host: example-ecommerce.com`,
      remediationSteps: [
        "Implement proper output encoding for all user-controlled data",
        "Use Content Security Policy (CSP) headers to prevent script execution",
        "Validate and sanitize all input on both client and server side",
        "Use secure templating engines that auto-escape output",
        "Implement input length restrictions and character whitelisting"
      ],
      cvssScore: "7.4",
      businessImpact: "Session hijacking, credential theft, malware distribution to customers",
      isFixed: false,
      notes: "Development team notified, fix scheduled for next sprint"
    },
    {
      id: 3,
      title: "Missing Security Headers",
      severity: "Medium",
      category: "Security Misconfiguration",
      description: "Critical security headers are missing from HTTP responses.",
      affectedEndpoints: ["/*"],
      technicalDetails: `The application is missing several important security headers including Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, and Strict-Transport-Security. These headers provide important security protections against various attack vectors.`,
      proofOfConcept: `HTTP/1.1 200 OK
Server: nginx/1.18.0
Content-Type: text/html
# Missing security headers:
# Content-Security-Policy
# X-Frame-Options  
# X-Content-Type-Options
# Strict-Transport-Security`,
      remediationSteps: [
        "Add Content-Security-Policy header with restrictive policy",
        "Implement X-Frame-Options: DENY or SAMEORIGIN",
        "Add X-Content-Type-Options: nosniff",
        "Configure Strict-Transport-Security for HTTPS enforcement",
        "Add Referrer-Policy and Permissions-Policy headers"
      ],
      cvssScore: "5.3",
      businessImpact: "Increased vulnerability to clickjacking, MIME-type attacks, and protocol downgrade attacks",
      isFixed: true,
      notes: "Security headers implemented in web server configuration"
    }
  ];

  const rawScanData = {
    scanId: "scan_2025081504023",
    target: scanData?.targetUrl,
    startTime: scanData?.scanDate,
    endTime: "2025-08-15T04:15:02.445123",
    scannerVersion: "SecureScan Pro v2.1.0",
    scanProfile: "OWASP Top 10 Comprehensive",
    totalRequests: 1247,
    totalResponses: 1247,
    averageResponseTime: 245,
    vulnerabilitiesFound: 23,
    pagesAnalyzed: 47,
    formsAnalyzed: 12,
    cookiesAnalyzed: 8,
    headersAnalyzed: 156
  };

  const apiEndpoints = [
    {
      method: "POST",
      path: "/api/auth/login",
      description: "User authentication endpoint",
      status: 200,
      responseTime: 156,
      vulnerabilities: 2,
      parameters: [
        { name: "username", type: "string", required: true },
        { name: "password", type: "string", required: true }
      ]
    },
    {
      method: "GET",
      path: "/api/products/search",
      description: "Product search functionality",
      status: 200,
      responseTime: 89,
      vulnerabilities: 1,
      parameters: [
        { name: "q", type: "string", required: true },
        { name: "category", type: "string", required: false },
        { name: "limit", type: "integer", required: false }
      ]
    },
    {
      method: "POST",
      path: "/api/orders/create",
      description: "Create new order",
      status: 201,
      responseTime: 234,
      vulnerabilities: 0,
      parameters: [
        { name: "items", type: "array", required: true },
        { name: "shipping_address", type: "object", required: true },
        { name: "payment_method", type: "string", required: true }
      ]
    }
  ];

  useEffect(() => {
    setVulnerabilities(mockVulnerabilities);
    setFilteredVulnerabilities(mockVulnerabilities);
  }, []);

  useEffect(() => {
    let filtered = vulnerabilities;

    if (filters?.severities?.length > 0) {
      filtered = filtered?.filter(vuln => 
        filters?.severities?.includes(vuln?.severity?.toLowerCase())
      );
    }

    if (filters?.categories?.length > 0) {
      filtered = filtered?.filter(vuln => 
        filters?.categories?.some(cat => vuln?.category?.toLowerCase()?.includes(cat))
      );
    }

    if (filters?.statuses?.length > 0) {
      filtered = filtered?.filter(vuln => {
        if (filters?.statuses?.includes('open') && !vuln?.isFixed) return true;
        if (filters?.statuses?.includes('fixed') && vuln?.isFixed) return true;
        if (filters?.statuses?.includes('in-progress') && vuln?.notes && !vuln?.isFixed) return true;
        return false;
      });
    }

    setFilteredVulnerabilities(filtered);
  }, [filters, vulnerabilities]);

  const handleExport = (format) => {
    console.log(`Exporting report in ${format} format...`);
    // Export logic would go here
  };

  const handleMarkAsFixed = (vulnerabilityId) => {
    setVulnerabilities(prev => 
      prev?.map(vuln => 
        vuln?.id === vulnerabilityId 
          ? { ...vuln, isFixed: true }
          : vuln
      )
    );
  };

  const handleUpdateNotes = (vulnerabilityId, notes) => {
    setVulnerabilities(prev => 
      prev?.map(vuln => 
        vuln?.id === vulnerabilityId 
          ? { ...vuln, notes }
          : vuln
      )
    );
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      severities: [],
      categories: [],
      statuses: []
    });
  };

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Scan Results', path: '/scan-results-reports', isActive: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb customItems={breadcrumbItems} />
          
          <ScanSummaryHeader 
            scanData={scanData}
            onExport={handleExport}
          />

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 border-b border-border mb-6">
            <Button
              variant={activeTab === 'overview' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('overview')}
              iconName="BarChart3"
              iconPosition="left"
            >
              Overview
            </Button>
            <Button
              variant={activeTab === 'detailed-findings' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('detailed-findings')}
              iconName="AlertTriangle"
              iconPosition="left"
            >
              Detailed Findings
            </Button>
            <Button
              variant={activeTab === 'technical-data' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('technical-data')}
              iconName="Code"
              iconPosition="left"
            >
              Technical Data
            </Button>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <VulnerabilityOverview 
                vulnerabilityData={vulnerabilityStats}
                executiveSummary={executiveSummary}
              />
              <RiskScoringMethodology />
            </div>
          )}

          {activeTab === 'detailed-findings' && (
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden">
                <Button
                  variant="outline"
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  iconName="Filter"
                  iconPosition="left"
                  fullWidth
                >
                  Filters ({filters?.severities?.length + filters?.categories?.length + filters?.statuses?.length})
                </Button>
              </div>

              {/* Filters Sidebar */}
              <div className={`lg:w-80 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
                <FilterSidebar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  vulnerabilityStats={vulnerabilityStats}
                />
              </div>

              {/* Vulnerability List */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">
                    Vulnerability Findings ({filteredVulnerabilities?.length})
                  </h2>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Download"
                      iconPosition="left"
                      onClick={() => handleExport('pdf')}
                    >
                      Export
                    </Button>
                  </div>
                </div>

                {filteredVulnerabilities?.length === 0 ? (
                  <div className="text-center py-12">
                    <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">No vulnerabilities found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your filters to see more results.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredVulnerabilities?.map((vulnerability) => (
                      <VulnerabilityCard
                        key={vulnerability?.id}
                        vulnerability={vulnerability}
                        onMarkAsFixed={handleMarkAsFixed}
                        onUpdateNotes={handleUpdateNotes}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'technical-data' && (
            <TechnicalDataTab 
              rawScanData={rawScanData}
              apiEndpoints={apiEndpoints}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default ScanResultsReports;
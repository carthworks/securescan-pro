import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalDataTab = ({ rawScanData, apiEndpoints }) => {
  const [activeSection, setActiveSection] = useState('raw-data');
  const [copiedItem, setCopiedItem] = useState(null);

  const handleCopyToClipboard = (text, itemId) => {
    navigator.clipboard?.writeText(text)?.then(() => {
      setCopiedItem(itemId);
      setTimeout(() => setCopiedItem(null), 2000);
    });
  };

  const formatJsonData = (data) => {
    return JSON.stringify(data, null, 2);
  };

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        <Button
          variant={activeSection === 'raw-data' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSection('raw-data')}
        >
          Raw Scan Data
        </Button>
        <Button
          variant={activeSection === 'api-endpoints' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSection('api-endpoints')}
        >
          API Endpoints
        </Button>
        <Button
          variant={activeSection === 'scan-logs' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveSection('scan-logs')}
        >
          Scan Logs
        </Button>
      </div>
      {/* Raw Scan Data */}
      {activeSection === 'raw-data' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Icon name="Database" size={20} />
              Raw Scan Data
            </h3>
            <Button
              variant="outline"
              size="sm"
              iconName={copiedItem === 'raw-data' ? 'Check' : 'Copy'}
              iconPosition="left"
              onClick={() => handleCopyToClipboard(formatJsonData(rawScanData), 'raw-data')}
            >
              {copiedItem === 'raw-data' ? 'Copied!' : 'Copy JSON'}
            </Button>
          </div>
          
          <div className="bg-slate-900 text-slate-100 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm font-mono whitespace-pre-wrap">
              {formatJsonData(rawScanData)}
            </pre>
          </div>
        </div>
      )}
      {/* API Endpoints */}
      {activeSection === 'api-endpoints' && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Icon name="Globe" size={20} />
            API Endpoints
          </h3>
          
          <div className="space-y-4">
            {apiEndpoints?.map((endpoint, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      endpoint?.method === 'GET' ? 'bg-blue-100 text-blue-800' :
                      endpoint?.method === 'POST' ? 'bg-green-100 text-green-800' :
                      endpoint?.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                      endpoint?.method === 'DELETE'? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {endpoint?.method}
                    </span>
                    <span className="font-mono text-sm text-foreground">
                      {endpoint?.path}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName={copiedItem === `endpoint-${index}` ? 'Check' : 'Copy'}
                    onClick={() => handleCopyToClipboard(`${endpoint?.method} ${endpoint?.path}`, `endpoint-${index}`)}
                  >
                    {copiedItem === `endpoint-${index}` ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
                
                <div className="space-y-2">
                  <div>
                    <span className="text-xs text-muted-foreground">Description:</span>
                    <p className="text-sm text-foreground">{endpoint?.description}</p>
                  </div>
                  
                  {endpoint?.parameters && endpoint?.parameters?.length > 0 && (
                    <div>
                      <span className="text-xs text-muted-foreground">Parameters:</span>
                      <div className="mt-1 space-y-1">
                        {endpoint?.parameters?.map((param, paramIndex) => (
                          <div key={paramIndex} className="flex items-center gap-2 text-sm">
                            <span className="font-mono bg-muted px-2 py-1 rounded text-xs">
                              {param?.name}
                            </span>
                            <span className="text-muted-foreground">({param?.type})</span>
                            {param?.required && (
                              <span className="text-destructive text-xs">required</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Status: {endpoint?.status}</span>
                    <span>Response Time: {endpoint?.responseTime}ms</span>
                    {endpoint?.vulnerabilities > 0 && (
                      <span className="text-destructive">
                        {endpoint?.vulnerabilities} vulnerabilities found
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Scan Logs */}
      {activeSection === 'scan-logs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Icon name="FileText" size={20} />
              Scan Logs
            </h3>
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
            >
              Download Logs
            </Button>
          </div>
          
          <div className="bg-slate-900 text-slate-100 rounded-lg p-4 max-h-96 overflow-y-auto">
            <div className="space-y-1 font-mono text-sm">
              <div className="text-green-400">[2025-08-15 04:02:28] INFO: Starting vulnerability scan for https://example.com</div>
              <div className="text-blue-400">[2025-08-15 04:02:29] DEBUG: Initializing OWASP Top 10 scan modules</div>
              <div className="text-blue-400">[2025-08-15 04:02:30] DEBUG: Crawling website structure...</div>
              <div className="text-yellow-400">[2025-08-15 04:02:35] WARN: Rate limiting detected, adjusting scan speed</div>
              <div className="text-green-400">[2025-08-15 04:02:40] INFO: Found 47 pages to scan</div>
              <div className="text-blue-400">[2025-08-15 04:02:41] DEBUG: Testing for SQL injection vulnerabilities</div>
              <div className="text-red-400">[2025-08-15 04:02:45] ERROR: SQL injection vulnerability detected at /login</div>
              <div className="text-blue-400">[2025-08-15 04:02:46] DEBUG: Testing for XSS vulnerabilities</div>
              <div className="text-red-400">[2025-08-15 04:02:50] ERROR: Reflected XSS vulnerability found at /search</div>
              <div className="text-blue-400">[2025-08-15 04:02:51] DEBUG: Checking security headers</div>
              <div className="text-yellow-400">[2025-08-15 04:02:52] WARN: Missing Content-Security-Policy header</div>
              <div className="text-yellow-400">[2025-08-15 04:02:53] WARN: Missing X-Frame-Options header</div>
              <div className="text-blue-400">[2025-08-15 04:02:54] DEBUG: Testing authentication mechanisms</div>
              <div className="text-red-400">[2025-08-15 04:02:58] ERROR: Weak password policy detected</div>
              <div className="text-blue-400">[2025-08-15 04:03:00] DEBUG: Scanning for sensitive data exposure</div>
              <div className="text-red-400">[2025-08-15 04:03:05] ERROR: Sensitive information exposed in error messages</div>
              <div className="text-green-400">[2025-08-15 04:03:10] INFO: Scan completed successfully</div>
              <div className="text-green-400">[2025-08-15 04:03:11] INFO: Found 23 vulnerabilities across 8 categories</div>
              <div className="text-green-400">[2025-08-15 04:03:12] INFO: Generating comprehensive report...</div>
              <div className="text-green-400">[2025-08-15 04:03:15] INFO: Report generation completed</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicalDataTab;
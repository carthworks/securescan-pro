import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RiskScoringMethodology = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const scoringFactors = [
    {
      factor: "Vulnerability Severity",
      weight: "40%",
      description: "Based on CVSS v3.1 base score and potential impact on confidentiality, integrity, and availability.",
      levels: [
        { level: "Critical", score: "9.0-10.0", points: "40" },
        { level: "High", score: "7.0-8.9", points: "30" },
        { level: "Medium", score: "4.0-6.9", points: "20" },
        { level: "Low", score: "0.1-3.9", points: "10" }
      ]
    },
    {
      factor: "Exploitability",
      weight: "25%",
      description: "How easily the vulnerability can be exploited by attackers with varying skill levels.",
      levels: [
        { level: "Network", score: "Remote", points: "25" },
        { level: "Adjacent", score: "Local Network", points: "20" },
        { level: "Local", score: "Physical Access", points: "15" },
        { level: "Physical", score: "Direct Access", points: "10" }
      ]
    },
    {
      factor: "Business Impact",
      weight: "20%",
      description: "Potential impact on business operations, data, and reputation if exploited.",
      levels: [
        { level: "Critical", score: "Business Shutdown", points: "20" },
        { level: "High", score: "Major Disruption", points: "15" },
        { level: "Medium", score: "Minor Disruption", points: "10" },
        { level: "Low", score: "Minimal Impact", points: "5" }
      ]
    },
    {
      factor: "Asset Criticality",
      weight: "15%",
      description: "Importance of the affected system or data to business operations.",
      levels: [
        { level: "Mission Critical", score: "Core Systems", points: "15" },
        { level: "Important", score: "Supporting Systems", points: "12" },
        { level: "Standard", score: "General Systems", points: "8" },
        { level: "Low", score: "Development/Test", points: "4" }
      ]
    }
  ];

  const scoreRanges = [
    { range: "90-100", level: "Critical", color: "text-destructive", description: "Immediate action required. High risk of exploitation with severe business impact." },
    { range: "70-89", level: "High", color: "text-warning", description: "Urgent remediation needed. Significant risk with potential business disruption." },
    { range: "40-69", level: "Medium", color: "text-yellow-600", description: "Moderate risk. Should be addressed in next maintenance cycle." },
    { range: "1-39", level: "Low", color: "text-success", description: "Low risk. Can be addressed during regular security updates." }
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between p-0 h-auto"
        >
          <div className="flex items-center gap-2">
            <Icon name="Calculator" size={20} className="text-primary" />
            <span className="text-lg font-semibold text-foreground">Risk Scoring Methodology</span>
          </div>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={20} 
            className="text-muted-foreground"
          />
        </Button>
      </div>
      {isExpanded && (
        <div className="p-6 space-y-6">
          {/* Overview */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-2">Scoring Overview</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our risk scoring system uses a weighted algorithm that combines multiple factors to provide 
              an accurate assessment of vulnerability risk. The final score ranges from 0-100, with higher 
              scores indicating greater risk to your organization.
            </p>
          </div>

          {/* Scoring Factors */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Scoring Factors</h4>
            <div className="space-y-4">
              {scoringFactors?.map((factor, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-foreground">{factor?.factor}</h5>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {factor?.weight}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{factor?.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {factor?.levels?.map((level, levelIndex) => (
                      <div key={levelIndex} className="bg-muted rounded p-2">
                        <div className="text-xs font-medium text-foreground">{level?.level}</div>
                        <div className="text-xs text-muted-foreground">{level?.score}</div>
                        <div className="text-xs text-primary font-medium">{level?.points} pts</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Score Ranges */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Score Interpretation</h4>
            <div className="space-y-3">
              {scoreRanges?.map((range, index) => (
                <div key={index} className="flex items-start gap-4 p-3 bg-muted rounded-lg">
                  <div className="text-center min-w-[60px]">
                    <div className="text-sm font-bold text-foreground">{range?.range}</div>
                    <div className={`text-xs font-medium ${range?.color}`}>{range?.level}</div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{range?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calculation Example */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Calculation Example</h4>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vulnerability Severity (High):</span>
                  <span className="font-medium">30 × 0.40 = 12.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Exploitability (Network):</span>
                  <span className="font-medium">25 × 0.25 = 6.25</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Business Impact (High):</span>
                  <span className="font-medium">15 × 0.20 = 3.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Asset Criticality (Important):</span>
                  <span className="font-medium">12 × 0.15 = 1.8</span>
                </div>
                <div className="border-t border-slate-300 pt-2 flex justify-between font-semibold">
                  <span>Total Risk Score:</span>
                  <span className="text-warning">23.05 (Medium Risk)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex gap-2">
              <Icon name="Info" size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-sm font-medium text-blue-900 mb-1">Important Notes</h5>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Scores are recalculated when vulnerabilities are marked as fixed</li>
                  <li>• Environmental factors may influence actual risk in your specific context</li>
                  <li>• Regular rescanning is recommended as new vulnerabilities may be discovered</li>
                  <li>• This methodology aligns with industry standards including NIST and OWASP guidelines</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskScoringMethodology;
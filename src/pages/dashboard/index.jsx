import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricCard from './components/MetricCard';
import RecentScansTable from './components/RecentScansTable';
import QuickActionsPanel from './components/QuickActionsPanel';
import VulnerabilityChart from './components/VulnerabilityChart';
import SecurityTrendChart from './components/SecurityTrendChart';
import { useAuth } from '../../contexts/AuthContext';
import { VulnerabilityOverviewCard } from './components/VulnerabilityOverviewCard';
import { RecentScansCard } from './components/RecentScansCard';

export default function DashboardPage() {
  const { user, userProfile, loading } = useAuth();

  const [realTimeData, setRealTimeData] = useState({
    activeScans: 2,
    lastUpdate: new Date()?.toLocaleTimeString()
  });

  // Define metricCards data for authenticated users
  const metricCards = [
    {
      title: "Total Scans",
      value: "24",
      change: "+12%",
      changeType: "positive",
      icon: "🔍",
      iconColor: "text-blue-600"
    },
    {
      title: "Vulnerabilities Found", 
      value: "47",
      change: "-8%",
      changeType: "negative",
      icon: "🛡️",
      iconColor: "text-red-600"
    },
    {
      title: "Websites Monitored",
      value: "8", 
      change: "+3",
      changeType: "positive",
      icon: "🌐",
      iconColor: "text-green-600"
    },
    {
      title: "Risk Score",
      value: "42/100",
      change: "Moderate",
      changeType: "neutral", 
      icon: "📊",
      iconColor: "text-yellow-600"
    }
  ];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        lastUpdate: new Date()?.toLocaleTimeString()
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Show preview mode for unauthenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Preview Mode Banner */}
        <div className="bg-blue-600 text-white px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="text-sm font-medium">
              🔍 Preview Mode - Sign in to access your personalized dashboard
            </p>
            <div className="flex space-x-4">
              <a href="/login" className="text-blue-100 hover:text-white text-sm font-medium">
                Sign In
              </a>
              <a href="/signup" className="bg-blue-700 hover:bg-blue-800 px-3 py-1 rounded text-sm font-medium">
                Start Free Trial
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your website security scans and vulnerability assessments
            </p>
            <div className="text-xs text-muted-foreground mt-2">
              Last updated: {realTimeData?.lastUpdate}
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricCard
              title="Total Scans"
              value="24"
              change="+12%"
              changeType="positive"
              icon="🔍"
              iconColor="text-blue-600"
            />
            <MetricCard
              title="Vulnerabilities Found"
              value="47"
              change="-8%"
              changeType="negative"
              icon="🛡️"
              iconColor="text-red-600"
            />
            <MetricCard
              title="Websites Monitored"
              value="8"
              change="+3"
              changeType="positive"
              icon="🌐"
              iconColor="text-green-600"
            />
            <MetricCard
              title="Risk Score"
              value="42/100"
              change="Moderate"
              changeType="neutral"
              icon="📊"
              iconColor="text-yellow-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <VulnerabilityOverviewCard />
            <RecentScansCard />
          </div>

          {/* Security Trend Chart */}
          <div className="mb-8">
            <SecurityTrendChart />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Scans Table - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <RecentScansTable />
            </div>

            {/* Right Sidebar - Takes 1 column on large screens */}
            <div className="space-y-6">
              <QuickActionsPanel />
              <VulnerabilityChart />
            </div>
          </div>

          {/* Mobile-specific adjustments */}
          <div className="lg:hidden mt-8">
            <div className="text-center text-sm text-muted-foreground">
              Swipe tables horizontally to view all columns
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated user dashboard
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor your website security scans and vulnerability assessments
            </p>
            <div className="text-xs text-muted-foreground mt-2">
              Last updated: {realTimeData?.lastUpdate}
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricCards?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                iconColor={metric?.iconColor}
              />
            ))}
          </div>

          {/* Security Trend Chart */}
          <div className="mb-8">
            <SecurityTrendChart />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <VulnerabilityOverviewCard />
            <RecentScansCard />
          </div>

          {/* Mobile-specific adjustments */}
          <div className="lg:hidden mt-8">
            <div className="text-center text-sm text-muted-foreground">
              Swipe tables horizontally to view all columns
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
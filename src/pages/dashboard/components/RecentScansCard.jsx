import { useState, useEffect } from 'react';
import { Clock, Play, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { scanService } from '../../../services/scanService';
import Button from '../../../components/ui/Button';

export function RecentScansCard() {
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRecentScans();
  }, []);

  const loadRecentScans = async () => {
    try {
      setLoading(true);
      const scans = await scanService?.getVulnerabilityScans();
      setRecentScans(scans?.slice(0, 5)); // Get latest 5 scans
    } catch (err) {
      setError('Failed to load recent scans');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'running':
        return <Play className="h-5 w-5 text-blue-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'queued':
        return <Clock className="h-5 w-5 text-gray-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusText = (status) => {
    return status?.charAt(0)?.toUpperCase() + status?.slice(1);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'running':
        return 'text-blue-600 bg-blue-100';
      case 'failed':
        return 'text-red-600 bg-red-100';
      case 'queued':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="space-y-4">
          {Array(3)?.fill(0)?.map((_, i) => (
            <div key={i} className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="h-5 w-5 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="h-6 bg-gray-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center text-red-600">
          <AlertCircle className="h-5 w-5 mr-2" />
          <span className="text-sm">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Recent Scans</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.href = '/new-scan-setup'}
            className="text-sm"
          >
            New Scan
          </Button>
        </div>
      </div>
      <div className="p-6">
        {recentScans?.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">No scans available</p>
            <Button
              onClick={() => window.location.href = '/new-scan-setup'}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Start Your First Scan
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {recentScans?.map((scan) => (
              <div key={scan?.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(scan?.status)}
                  <div>
                    <p className="text-sm font-medium text-gray-900">{scan?.scan_name}</p>
                    <p className="text-xs text-gray-500">
                      {scan?.target_websites?.name || 'Unknown Target'} • {' '}
                      {scan?.created_at ? format(new Date(scan.created_at), 'MMM d, yyyy') : 'Unknown Date'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {scan?.vulnerabilities_found > 0 && (
                    <span className="text-xs text-red-600 font-medium">
                      {scan?.vulnerabilities_found} issues
                    </span>
                  )}
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(scan?.status)}`}>
                    {getStatusText(scan?.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {recentScans?.length > 0 && (
          <div className="mt-6 text-center">
            <Button
              variant="outline"
              onClick={() => window.location.href = '/scan-history'}
              className="text-sm"
            >
              View All Scans
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
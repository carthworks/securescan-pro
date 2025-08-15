import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SecurityTrendChart = () => {
  const trendData = [
    { date: '08/01', score: 45, scans: 3 },
    { date: '08/03', score: 52, scans: 5 },
    { date: '08/05', score: 48, scans: 4 },
    { date: '08/07', score: 61, scans: 7 },
    { date: '08/09', score: 58, scans: 6 },
    { date: '08/11', score: 67, scans: 8 },
    { date: '08/13', score: 72, scans: 9 },
    { date: '08/15', score: 75, scans: 12 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="text-sm font-medium text-popover-foreground mb-1">
            Date: {label}
          </p>
          <p className="text-sm text-foreground">
            Security Score: <span className="font-medium">{payload?.[0]?.value}/100</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Scans: {payload?.[0]?.payload?.scans}
          </p>
        </div>
      );
    }
    return null;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#059669'; // success
    if (score >= 60) return '#D97706'; // warning
    return '#DC2626'; // destructive
  };

  const currentScore = trendData?.[trendData?.length - 1]?.score || 0;
  const previousScore = trendData?.[trendData?.length - 2]?.score || 0;
  const scoreChange = currentScore - previousScore;
  const scoreChangePercent = previousScore > 0 ? ((scoreChange / previousScore) * 100)?.toFixed(1) : 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Security Score Trend</h3>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: getScoreColor(currentScore) }}>
            {currentScore}/100
          </div>
          <div className={`text-xs flex items-center justify-end space-x-1 ${
            scoreChange >= 0 ? 'text-success' : 'text-destructive'
          }`}>
            <span>{scoreChange >= 0 ? '+' : ''}{scoreChangePercent}%</span>
            <span className="text-muted-foreground">vs last scan</span>
          </div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              domain={[0, 100]}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {trendData?.reduce((sum, item) => sum + item?.scans, 0)}
            </div>
            <div className="text-xs text-muted-foreground">Total Scans</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-success">
              {Math.round(trendData?.reduce((sum, item) => sum + item?.score, 0) / trendData?.length)}
            </div>
            <div className="text-xs text-muted-foreground">Avg Score</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-primary">
              {Math.max(...trendData?.map(item => item?.score))}
            </div>
            <div className="text-xs text-muted-foreground">Best Score</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityTrendChart;
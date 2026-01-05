import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Scans',
      value: stats?.totalScans,
      icon: 'Scan',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      trend: stats?.scansTrend,
      trendLabel: 'vs last period'
    },
    {
      title: 'Verified Devices',
      value: stats?.verifiedDevices,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      trend: stats?.verifiedTrend,
      trendLabel: 'success rate'
    },
    {
      title: 'Security Alerts',
      value: stats?.securityAlerts,
      icon: 'AlertTriangle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      trend: stats?.alertsTrend,
      trendLabel: 'critical events'
    },
    {
      title: 'Active Scanners',
      value: stats?.activeScanners,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      trend: stats?.scannersTrend,
      trendLabel: 'online now'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {cards?.map((card, index) => (
        <div key={index} className="bg-card rounded-lg shadow-warm p-4 md:p-6 transition-smooth hover:shadow-warm-md">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${card?.bgColor} flex items-center justify-center`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
            {card?.trend && (
              <div className={`flex items-center gap-1 caption font-semibold ${
                card?.trend > 0 ? 'text-success' : card?.trend < 0 ? 'text-error' : 'text-muted-foreground'
              }`}>
                <Icon name={card?.trend > 0 ? 'TrendingUp' : card?.trend < 0 ? 'TrendingDown' : 'Minus'} size={14} />
                <span>{Math.abs(card?.trend)}%</span>
              </div>
            )}
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-1 data-text">{card?.value}</h3>
          <p className="caption text-muted-foreground">{card?.title}</p>
          {card?.trendLabel && (
            <p className="caption text-muted-foreground mt-1">{card?.trendLabel}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
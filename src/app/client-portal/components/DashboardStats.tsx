import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatCard {
  id: number;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
  color: string;
}

interface DashboardStatsProps {
  stats: StatCard[];
}

const DashboardStats = ({ stats }: DashboardStatsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-card rounded-lg p-6 shadow-sm border border-border hover:shadow-md transition-shadow duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <Icon name={stat.icon as any} size={24} className="text-white" />
            </div>
            <div
              className={`flex items-center space-x-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-success' : 'text-error'
              }`}
            >
              <Icon
                name={stat.trend === 'up' ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
                size={16}
              />
              <span>{stat.change}</span>
            </div>
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-primary mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
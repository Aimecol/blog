'use client';

import React from 'react';

// TypeScript interfaces
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: string | number;
    label: string;
    type: 'positive' | 'negative' | 'neutral';
    icon?: React.ComponentType<{ className?: string }>;
  };
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: IconComponent,
  trend,
  color = 'blue'
}) => {
  // Get color classes based on color prop
  const getColorClasses = (colorType: string) => {
    switch (colorType) {
      case 'blue':
        return 'bg-blue-100 text-blue-600';
      case 'green':
        return 'bg-green-100 text-green-600';
      case 'purple':
        return 'bg-purple-100 text-purple-600';
      case 'orange':
        return 'bg-orange-100 text-orange-600';
      case 'red':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-blue-100 text-blue-600';
    }
  };

  // Get trend color classes
  const getTrendColorClasses = (trendType: string) => {
    switch (trendType) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      case 'neutral':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  // Format value if it's a number
  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      return val.toLocaleString();
    }
    return val;
  };

  return (
    <div className="bg-white p-6 rounded-sm border border-gray-200">
      <div className="flex items-center">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getColorClasses(color)}`}>
          <IconComponent className="w-6 h-6" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{formatValue(value)}</p>
        </div>
      </div>
      {trend && (
        <div className={`mt-4 flex items-center text-sm ${getTrendColorClasses(trend.type)}`}>
          {trend.icon && <trend.icon className="w-4 h-4 mr-1" />}
          {trend.type === 'positive' && '+'}
          {formatValue(trend.value)} {trend.label}
        </div>
      )}
    </div>
  );
};

export default StatsCard;

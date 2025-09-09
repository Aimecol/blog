'use client';

import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Users,
  MousePointer,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  MessageSquare
} from 'lucide-react';
import StatsCard from './StatsCard';

// TypeScript interfaces
interface AnalyticsData {
  pageViews: {
    total: number;
    change: number;
    changeType: 'positive' | 'negative';
  };
  uniqueVisitors: {
    total: number;
    change: number;
    changeType: 'positive' | 'negative';
  };
  bounceRate: {
    percentage: number;
    change: number;
    changeType: 'positive' | 'negative';
  };
  avgSessionDuration: {
    minutes: number;
    seconds: number;
    change: number;
    changeType: 'positive' | 'negative';
  };
}

interface PopularPost {
  id: string;
  title: string;
  views: number;
  comments: number;
  publishedAt: string;
}

interface TrafficSource {
  source: string;
  visitors: number;
  percentage: number;
  color: string;
}

interface DeviceStats {
  device: string;
  visitors: number;
  percentage: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface AnalyticsSectionProps {
  data?: AnalyticsData;
  popularPosts?: PopularPost[];
  trafficSources?: TrafficSource[];
  deviceStats?: DeviceStats[];
}

const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({
  data,
  popularPosts,
  trafficSources,
  deviceStats
}) => {
  // Mock data if not provided
  const mockData: AnalyticsData = data || {
    pageViews: {
      total: 124567,
      change: 12.5,
      changeType: 'positive'
    },
    uniqueVisitors: {
      total: 45890,
      change: 8.3,
      changeType: 'positive'
    },
    bounceRate: {
      percentage: 34.2,
      change: 2.1,
      changeType: 'negative'
    },
    avgSessionDuration: {
      minutes: 3,
      seconds: 42,
      change: 15.7,
      changeType: 'positive'
    }
  };

  const mockPopularPosts: PopularPost[] = popularPosts || [
    {
      id: '1',
      title: 'The Future of Web Development',
      views: 8934,
      comments: 156,
      publishedAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'Building Scalable Applications',
      views: 7245,
      comments: 89,
      publishedAt: '2024-01-20'
    },
    {
      id: '3',
      title: 'Design Trends for 2024',
      views: 6789,
      comments: 134,
      publishedAt: '2024-01-25'
    },
    {
      id: '4',
      title: 'JavaScript Best Practices',
      views: 5432,
      comments: 67,
      publishedAt: '2024-01-28'
    },
    {
      id: '5',
      title: 'React Performance Optimization',
      views: 4567,
      comments: 78,
      publishedAt: '2024-01-30'
    }
  ];

  const mockTrafficSources: TrafficSource[] = trafficSources || [
    { source: 'Organic Search', visitors: 18456, percentage: 45.2, color: '#10b981' },
    { source: 'Direct', visitors: 12234, percentage: 30.0, color: '#3b82f6' },
    { source: 'Social Media', visitors: 6789, percentage: 16.6, color: '#8b5cf6' },
    { source: 'Referral', visitors: 2345, percentage: 5.7, color: '#f59e0b' },
    { source: 'Email', visitors: 1012, percentage: 2.5, color: '#ef4444' }
  ];

  const mockDeviceStats: DeviceStats[] = deviceStats || [
    { device: 'Desktop', visitors: 23456, percentage: 57.4, icon: Monitor },
    { device: 'Mobile', visitors: 15234, percentage: 37.3, icon: Smartphone },
    { device: 'Tablet', visitors: 2167, percentage: 5.3, icon: Tablet }
  ];

  // Format numbers
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  // Format duration
  const formatDuration = (minutes: number, seconds: number) => {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Analytics Overview</h3>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Page Views"
          value={formatNumber(mockData.pageViews.total)}
          icon={Eye}
          color="blue"
          trend={{
            value: `${mockData.pageViews.change}%`,
            label: "vs last month",
            type: mockData.pageViews.changeType,
            icon: mockData.pageViews.changeType === 'positive' ? TrendingUp : TrendingDown
          }}
        />

        <StatsCard
          title="Unique Visitors"
          value={formatNumber(mockData.uniqueVisitors.total)}
          icon={Users}
          color="green"
          trend={{
            value: `${mockData.uniqueVisitors.change}%`,
            label: "vs last month",
            type: mockData.uniqueVisitors.changeType,
            icon: mockData.uniqueVisitors.changeType === 'positive' ? TrendingUp : TrendingDown
          }}
        />

        <StatsCard
          title="Bounce Rate"
          value={`${mockData.bounceRate.percentage}%`}
          icon={MousePointer}
          color="orange"
          trend={{
            value: `${mockData.bounceRate.change}%`,
            label: "vs last month",
            type: mockData.bounceRate.changeType === 'positive' ? 'negative' : 'positive',
            icon: mockData.bounceRate.changeType === 'positive' ? TrendingUp : TrendingDown
          }}
        />

        <StatsCard
          title="Avg. Session"
          value={formatDuration(mockData.avgSessionDuration.minutes, mockData.avgSessionDuration.seconds)}
          icon={Clock}
          color="purple"
          trend={{
            value: `${mockData.avgSessionDuration.change}%`,
            label: "vs last month",
            type: mockData.avgSessionDuration.changeType,
            icon: mockData.avgSessionDuration.changeType === 'positive' ? TrendingUp : TrendingDown
          }}
        />
      </div>

      {/* Charts and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Posts */}
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Popular Posts</h4>
          <div className="space-y-4">
            {mockPopularPosts.map((post, index) => (
              <div key={post.id} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-500 mr-3">#{index + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900 truncate">{post.title}</p>
                      <p className="text-xs text-gray-500">Published {post.publishedAt}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {formatNumber(post.views)}
                    </span>
                    <span className="flex items-center">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h4>
          <div className="space-y-4">
            {mockTrafficSources.map((source) => (
              <div key={source.source} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: source.color }}
                  />
                  <span className="text-sm font-medium text-gray-900">{source.source}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{formatNumber(source.visitors)}</div>
                  <div className="text-xs text-gray-500">{source.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Device Statistics */}
      <div className="bg-white rounded-sm border border-gray-200 p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Device Statistics</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockDeviceStats.map((device) => {
            const IconComponent = device.icon;
            return (
              <div key={device.device} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <h5 className="text-sm font-medium text-gray-900 mb-1">{device.device}</h5>
                <p className="text-2xl font-semibold text-gray-900 mb-1">{formatNumber(device.visitors)}</p>
                <p className="text-sm text-gray-500">{device.percentage}% of total</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSection;

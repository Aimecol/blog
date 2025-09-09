'use client';

import React from 'react';
import { 
  Users, 
  FileText, 
  MessageSquare, 
  Eye, 
  TrendingUp, 
  MessageCircle, 
  Activity 
} from 'lucide-react';
import StatsCard from './StatsCard';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface DashboardStats {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
  totalViews: number;
  newUsersToday: number;
  newPostsToday: number;
  pendingComments: number;
  publishedPosts: number;
}

interface Post {
  id: string;
  title: string;
  author: string;
  status: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface DashboardOverviewProps {
  stats: DashboardStats;
  recentPosts: Post[];
  recentUsers: User[];
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  stats,
  recentPosts,
  recentUsers
}) => {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          color="blue"
          trend={{
            value: stats.newUsersToday,
            label: "today",
            type: "positive",
            icon: TrendingUp
          }}
        />

        <StatsCard
          title="Total Posts"
          value={stats.totalPosts}
          icon={FileText}
          color="green"
          trend={{
            value: stats.newPostsToday,
            label: "today",
            type: "positive",
            icon: TrendingUp
          }}
        />

        <StatsCard
          title="Comments"
          value={stats.totalComments}
          icon={MessageSquare}
          color="purple"
          trend={{
            value: stats.pendingComments,
            label: "pending",
            type: "neutral",
            icon: MessageCircle
          }}
        />

        <StatsCard
          title="Total Views"
          value={stats.totalViews}
          icon={Eye}
          color="orange"
          trend={{
            value: stats.publishedPosts,
            label: "published",
            type: "positive",
            icon: Activity
          }}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Posts</h3>
          <div className="space-y-4">
            {recentPosts.slice(0, 5).map((post) => (
              <div key={post.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{post.title}</p>
                  <p className="text-xs text-gray-500">by {post.author}</p>
                </div>
                <StatusBadge status={post.status} type="posts" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Users</h3>
          <div className="space-y-4">
            {recentUsers.slice(0, 5).map((user) => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-xs font-medium">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <StatusBadge status={user.role} type="users" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;

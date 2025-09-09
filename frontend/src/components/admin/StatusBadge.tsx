'use client';

import React from 'react';

// TypeScript interfaces
interface StatusBadgeProps {
  status: string;
  type?: 'default' | 'posts' | 'events' | 'stories' | 'users' | 'comments';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = 'default'
}) => {
  // Get status color based on status and type
  const getStatusColor = (statusValue: string, badgeType: string) => {
    const normalizedStatus = statusValue.toLowerCase();
    
    // Common status colors
    const commonColors = {
      active: 'bg-green-100 text-green-800',
      published: 'bg-green-100 text-green-800',
      approved: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      inactive: 'bg-yellow-100 text-yellow-800',
      draft: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-yellow-100 text-yellow-800',
      scheduled: 'bg-blue-100 text-blue-800',
      banned: 'bg-red-100 text-red-800',
      spam: 'bg-red-100 text-red-800',
      cancelled: 'bg-red-100 text-red-800'
    };

    // Type-specific overrides
    switch (badgeType) {
      case 'events':
        if (normalizedStatus === 'upcoming') return 'bg-green-100 text-green-800';
        if (normalizedStatus === 'live') return 'bg-blue-100 text-blue-800';
        break;
      case 'stories':
        // Stories use green theme
        if (normalizedStatus === 'published') return 'bg-green-100 text-green-800';
        if (normalizedStatus === 'draft') return 'bg-yellow-100 text-yellow-800';
        if (normalizedStatus === 'scheduled') return 'bg-blue-100 text-blue-800';
        break;
      case 'users':
        // User roles
        if (normalizedStatus === 'admin') return 'bg-purple-100 text-purple-800';
        if (normalizedStatus === 'editor') return 'bg-blue-100 text-blue-800';
        if (normalizedStatus === 'author') return 'bg-green-100 text-green-800';
        if (normalizedStatus === 'reader') return 'bg-gray-100 text-gray-800';
        break;
    }

    // Return common color or default
    return commonColors[normalizedStatus as keyof typeof commonColors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-sm ${getStatusColor(status, type)}`}>
      {status}
    </span>
  );
};

export default StatusBadge;

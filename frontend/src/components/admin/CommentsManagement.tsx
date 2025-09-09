'use client';

import React from 'react';
import { Edit, Trash2, Check, X, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface Comment {
  id: string;
  author: string;
  email: string;
  post: string;
  content: string;
  status: 'Approved' | 'Pending' | 'Spam';
  createdAt: string;
  ipAddress?: string;
  userAgent?: string;
}

interface CommentsManagementProps {
  comments?: Comment[];
}

const CommentsManagement: React.FC<CommentsManagementProps> = ({ comments }) => {
  // Mock data if not provided
  const mockComments: Comment[] = comments || [
    {
      id: '1',
      author: 'John Doe',
      email: 'john@example.com',
      post: 'The Future of Web Development',
      content: 'Great article! Very insightful and well-written. I especially liked the section about emerging technologies.',
      status: 'Approved',
      createdAt: '2024-01-30T12:00:00Z',
      ipAddress: '192.168.1.1'
    },
    {
      id: '2',
      author: 'Jane Smith',
      email: 'jane@example.com',
      post: 'Building Scalable Applications',
      content: 'This is spam content that should be moderated. Buy our products now!',
      status: 'Spam',
      createdAt: '2024-01-29T14:30:00Z',
      ipAddress: '10.0.0.1'
    },
    {
      id: '3',
      author: 'Mike Johnson',
      email: 'mike@example.com',
      post: 'Design Trends for 2024',
      content: 'I have a different perspective on this topic. Would love to discuss further.',
      status: 'Pending',
      createdAt: '2024-01-28T16:45:00Z',
      ipAddress: '172.16.0.1'
    },
    {
      id: '4',
      author: 'Sarah Wilson',
      email: 'sarah@example.com',
      post: 'The Future of Web Development',
      content: 'Thanks for sharing this! It helped me understand the concepts better.',
      status: 'Approved',
      createdAt: '2024-01-27T09:15:00Z',
      ipAddress: '192.168.1.100'
    },
    {
      id: '5',
      author: 'Anonymous',
      email: 'spam@fake.com',
      post: 'Building Scalable Applications',
      content: 'Click here for amazing deals! Limited time offer!',
      status: 'Spam',
      createdAt: '2024-01-26T11:30:00Z',
      ipAddress: '203.0.113.1'
    },
    {
      id: '6',
      author: 'David Brown',
      email: 'david@example.com',
      post: 'Design Trends for 2024',
      content: 'Could you elaborate more on the accessibility aspects mentioned in the article?',
      status: 'Pending',
      createdAt: '2024-01-25T13:20:00Z',
      ipAddress: '198.51.100.1'
    }
  ];

  // Format date with time
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Table columns configuration
  const columns = [
    {
      key: 'author',
      label: 'Author',
      render: (value: string, row: Comment) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.email}</div>
        </div>
      )
    },
    {
      key: 'content',
      label: 'Comment',
      render: (value: string) => (
        <div className="text-sm text-gray-900 max-w-xs">
          <p className="truncate">{value}</p>
        </div>
      )
    },
    {
      key: 'post',
      label: 'Post',
      render: (value: string) => (
        <span className="text-sm text-gray-900">{value}</span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <StatusBadge status={value} type="comments" />
      )
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (value: string) => (
        <span className="text-sm text-gray-500">{formatDateTime(value)}</span>
      )
    }
  ];

  // Table actions configuration
  const actions = [
    {
      icon: Check,
      label: 'Approve',
      onClick: (comment: Comment) => console.log('Approve comment:', comment.id),
      color: 'green' as const
    },
    {
      icon: Edit,
      label: 'Edit',
      onClick: (comment: Comment) => console.log('Edit comment:', comment.id),
      color: 'blue' as const
    },
    {
      icon: X,
      label: 'Mark as Spam',
      onClick: (comment: Comment) => console.log('Mark as spam:', comment.id),
      color: 'orange' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (comment: Comment) => console.log('Delete comment:', comment.id),
      color: 'red' as const
    }
  ];

  // Filter options
  const filters = [
    {
      label: 'All Status',
      value: 'status',
      options: [
        { label: 'Approved', value: 'approved' },
        { label: 'Pending', value: 'pending' },
        { label: 'Spam', value: 'spam' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (comment: Comment, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center mb-1">
            <h4 className="text-sm font-medium text-gray-900 mr-2">{comment.author}</h4>
            <StatusBadge status={comment.status} type="comments" />
          </div>
          <p className="text-xs text-gray-500 mb-2">{comment.email}</p>
          <p className="text-sm text-gray-700 mb-2 line-clamp-2">{comment.content}</p>
          <p className="text-xs text-gray-500">on "{comment.post}"</p>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>{formatDateTime(comment.createdAt)}</span>
        {comment.ipAddress && (
          <span className="text-xs font-mono text-gray-400">{comment.ipAddress}</span>
        )}
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(comment)}
              className={`p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                action.color === 'green' ? 'text-green-600 hover:text-green-900' :
                action.color === 'blue' ? 'text-blue-600 hover:text-blue-900' :
                action.color === 'orange' ? 'text-orange-600 hover:text-orange-900' :
                action.color === 'red' ? 'text-red-600 hover:text-red-900' :
                'text-blue-600 hover:text-blue-900'
              }`}
              title={action.label}
            >
              <ActionIcon className="w-4 h-4" />
            </button>
          );
        })}
      </div>
    </div>
  );

  // Handle search
  const handleSearch = (term: string) => {
    console.log('Search comments:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter comments:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Comments Management</h3>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <MessageSquare className="w-4 h-4 mr-2" />
            Bulk Approve
          </Button>
          <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
            <X className="w-4 h-4 mr-2" />
            Bulk Spam
          </Button>
        </div>
      </div>

      <DataTable
        data={mockComments}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search comments..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={true}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: mockComments.length,
          itemsPerPage: mockComments.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default CommentsManagement;

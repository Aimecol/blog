'use client';

import React from 'react';
import { Plus, Edit, Eye, Trash2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface Post {
  id: string;
  title: string;
  author: string;
  category: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  publishedAt: string;
  views: number;
  comments: number;
}

interface PostsManagementProps {
  posts: Post[];
  onAddPost?: () => void;
}

const PostsManagement: React.FC<PostsManagementProps> = ({ posts, onAddPost }) => {
  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Table columns configuration
  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (value: string, row: Post) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.views} views • {row.comments} comments</div>
        </div>
      )
    },
    {
      key: 'author',
      label: 'Author',
      render: (value: string) => (
        <span className="text-sm text-gray-900">{value}</span>
      )
    },
    {
      key: 'category',
      label: 'Category',
      render: (value: string) => (
        <span className="text-sm text-gray-900">{value}</span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <StatusBadge status={value} type="posts" />
      )
    },
    {
      key: 'publishedAt',
      label: 'Date',
      render: (value: string) => (
        <span className="text-sm text-gray-500">{formatDate(value)}</span>
      )
    }
  ];

  // Table actions configuration
  const actions = [
    {
      icon: Edit,
      label: 'Edit',
      onClick: (post: Post) => console.log('Edit post:', post.id),
      color: 'blue' as const
    },
    {
      icon: Eye,
      label: 'View',
      onClick: (post: Post) => console.log('View post:', post.id),
      color: 'green' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (post: Post) => console.log('Delete post:', post.id),
      color: 'red' as const
    }
  ];

  // Filter options
  const filters = [
    {
      label: 'All Status',
      value: 'status',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
        { label: 'Scheduled', value: 'scheduled' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (post: Post, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-900 mb-1">{post.title}</h4>
          <p className="text-xs text-gray-500 mb-2">by {post.author} • {post.category}</p>
        </div>
        <StatusBadge status={post.status} type="posts" />
      </div>
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>{formatDate(post.publishedAt)}</span>
        <div className="flex items-center space-x-3">
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-1 text-gray-400" />
            {post.views}
          </span>
          <span className="flex items-center">
            <MessageCircle className="w-4 h-4 mr-1 text-gray-400" />
            {post.comments}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(post)}
              className={`p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                action.color === 'blue' ? 'text-blue-600 hover:text-blue-900' :
                action.color === 'green' ? 'text-green-600 hover:text-green-900' :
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
    console.log('Search posts:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter posts:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Posts Management</h3>
        <Button
          onClick={onAddPost}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>

      <DataTable
        data={posts}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search posts..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={true}
        showExport={false}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: posts.length,
          itemsPerPage: posts.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default PostsManagement;

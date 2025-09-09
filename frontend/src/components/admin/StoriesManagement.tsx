'use client';

import React from 'react';
import { Plus, Edit, Eye, Trash2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface Story {
  id: string;
  title: string;
  author: string;
  category: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  publishedAt: string;
  views: number;
  likes: number;
  readingTime: number;
}

interface StoriesManagementProps {
  stories: Story[];
}

const StoriesManagement: React.FC<StoriesManagementProps> = ({ stories }) => {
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
      label: 'Story',
      render: (value: string, row: Story) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.readingTime} min read</div>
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
        <span className="px-2 py-1 text-xs font-medium rounded-sm bg-green-100 text-green-800">
          {value}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <StatusBadge status={value} type="stories" />
      )
    },
    {
      key: 'engagement',
      label: 'Engagement',
      render: (value: any, row: Story) => (
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-1 text-gray-400" />
            {row.views}
          </span>
          <span className="flex items-center">
            <Heart className="w-4 h-4 mr-1 text-gray-400" />
            {row.likes}
          </span>
        </div>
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
      onClick: (story: Story) => console.log('Edit story:', story.id),
      color: 'green' as const
    },
    {
      icon: Eye,
      label: 'View',
      onClick: (story: Story) => console.log('View story:', story.id),
      color: 'blue' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (story: Story) => console.log('Delete story:', story.id),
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
    },
    {
      label: 'All Categories',
      value: 'category',
      options: [
        { label: 'Personal Stories', value: 'personal' },
        { label: 'Success Stories', value: 'success' },
        { label: 'Adventures', value: 'adventures' },
        { label: 'Life Lessons', value: 'life' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (story: Story, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-900 mb-1">{story.title}</h4>
          <p className="text-xs text-gray-500 mb-2">by {story.author} • {story.readingTime} min read</p>
        </div>
        <StatusBadge status={story.status} type="stories" />
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="px-2 py-1 text-xs font-medium rounded-sm bg-green-100 text-green-800">
          {story.category}
        </span>
        <div className="flex items-center space-x-3 text-sm text-gray-600">
          <span className="flex items-center">
            <Eye className="w-4 h-4 mr-1 text-gray-400" />
            {story.views}
          </span>
          <span className="flex items-center">
            <Heart className="w-4 h-4 mr-1 text-gray-400" />
            {story.likes}
          </span>
        </div>
      </div>
      <div className="text-xs text-gray-500 mb-3">
        Published: {formatDate(story.publishedAt)}
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(story)}
              className={`p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                action.color === 'green' ? 'text-green-600 hover:text-green-900' :
                action.color === 'blue' ? 'text-blue-600 hover:text-blue-900' :
                action.color === 'red' ? 'text-red-600 hover:text-red-900' :
                'text-green-600 hover:text-green-900'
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
    console.log('Search stories:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter stories:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Stories Management</h3>
        <Button className="bg-green-600 hover:bg-green-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Story
        </Button>
      </div>

      <DataTable
        data={stories}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search stories..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={false}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: stories.length,
          itemsPerPage: stories.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default StoriesManagement;

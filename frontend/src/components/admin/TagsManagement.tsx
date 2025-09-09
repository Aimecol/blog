'use client';

import React from 'react';
import { Plus, Edit, Trash2, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';

// TypeScript interfaces
interface TagItem {
  id: string;
  name: string;
  slug: string;
  postsCount: number;
  createdAt: string;
  color?: string;
}

interface TagsManagementProps {
  tags?: TagItem[];
}

const TagsManagement: React.FC<TagsManagementProps> = ({ tags }) => {
  // Mock data if not provided
  const mockTags: TagItem[] = tags || [
    {
      id: '1',
      name: 'JavaScript',
      slug: 'javascript',
      postsCount: 45,
      createdAt: '2023-01-15T10:00:00Z',
      color: '#f7df1e'
    },
    {
      id: '2',
      name: 'React',
      slug: 'react',
      postsCount: 38,
      createdAt: '2023-02-20T14:30:00Z',
      color: '#61dafb'
    },
    {
      id: '3',
      name: 'TypeScript',
      slug: 'typescript',
      postsCount: 29,
      createdAt: '2023-03-10T09:15:00Z',
      color: '#3178c6'
    },
    {
      id: '4',
      name: 'CSS',
      slug: 'css',
      postsCount: 52,
      createdAt: '2023-04-05T16:45:00Z',
      color: '#1572b6'
    },
    {
      id: '5',
      name: 'Node.js',
      slug: 'nodejs',
      postsCount: 34,
      createdAt: '2023-05-12T11:20:00Z',
      color: '#339933'
    },
    {
      id: '6',
      name: 'Python',
      slug: 'python',
      postsCount: 41,
      createdAt: '2023-06-18T13:45:00Z',
      color: '#3776ab'
    },
    {
      id: '7',
      name: 'Web Development',
      slug: 'web-development',
      postsCount: 67,
      createdAt: '2023-07-22T08:30:00Z',
      color: '#ff6b6b'
    },
    {
      id: '8',
      name: 'UI/UX',
      slug: 'ui-ux',
      postsCount: 23,
      createdAt: '2023-08-14T15:20:00Z',
      color: '#4ecdc4'
    }
  ];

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
      key: 'name',
      label: 'Tag',
      render: (value: string, row: TagItem) => (
        <div className="flex items-center">
          <div 
            className="w-4 h-4 rounded-full mr-3 border border-gray-200"
            style={{ backgroundColor: row.color || '#6b7280' }}
          />
          <div>
            <div className="text-sm font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500 font-mono">#{row.slug}</div>
          </div>
        </div>
      )
    },
    {
      key: 'postsCount',
      label: 'Posts Count',
      render: (value: number) => (
        <span className="text-sm text-gray-900 font-medium">{value}</span>
      )
    },
    {
      key: 'createdAt',
      label: 'Created',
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
      onClick: (tag: TagItem) => console.log('Edit tag:', tag.id),
      color: 'blue' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (tag: TagItem) => console.log('Delete tag:', tag.id),
      color: 'red' as const
    }
  ];

  // Filter options
  const filters = [
    {
      label: 'Sort by Usage',
      value: 'usage',
      options: [
        { label: 'Most Used', value: 'most-used' },
        { label: 'Least Used', value: 'least-used' },
        { label: 'Recently Created', value: 'recent' },
        { label: 'Oldest', value: 'oldest' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (tag: TagItem, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center flex-1">
          <div 
            className="w-6 h-6 rounded-full mr-3 border border-gray-200"
            style={{ backgroundColor: tag.color || '#6b7280' }}
          />
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-1">{tag.name}</h4>
            <p className="text-xs text-gray-500 font-mono">#{tag.slug}</p>
          </div>
        </div>
        <span className="text-sm font-medium text-blue-600">{tag.postsCount} posts</span>
      </div>
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>Created: {formatDate(tag.createdAt)}</span>
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(tag)}
              className={`p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                action.color === 'blue' ? 'text-blue-600 hover:text-blue-900' :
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
    console.log('Search tags:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter tags:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Tags Management</h3>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Tag
        </Button>
      </div>

      <DataTable
        data={mockTags}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search tags..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={true}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: mockTags.length,
          itemsPerPage: mockTags.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default TagsManagement;

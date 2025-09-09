'use client';

import React from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';

// TypeScript interfaces
interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  postsCount: number;
  createdAt: string;
}

interface CategoriesManagementProps {
  categories?: Category[];
}

const CategoriesManagement: React.FC<CategoriesManagementProps> = ({ categories }) => {
  // Mock data if not provided
  const mockCategories: Category[] = categories || [
    {
      id: '1',
      name: 'Technology',
      slug: 'technology',
      description: 'Latest technology trends and innovations',
      postsCount: 156,
      createdAt: '2023-01-15T10:00:00Z'
    },
    {
      id: '2',
      name: 'Development',
      slug: 'development',
      description: 'Software development tutorials and best practices',
      postsCount: 89,
      createdAt: '2023-02-20T14:30:00Z'
    },
    {
      id: '3',
      name: 'Design',
      slug: 'design',
      description: 'UI/UX design principles and creative inspiration',
      postsCount: 67,
      createdAt: '2023-03-10T09:15:00Z'
    },
    {
      id: '4',
      name: 'Business',
      slug: 'business',
      description: 'Business strategies and entrepreneurship insights',
      postsCount: 45,
      createdAt: '2023-04-05T16:45:00Z'
    },
    {
      id: '5',
      name: 'Marketing',
      slug: 'marketing',
      description: 'Digital marketing strategies and growth hacking',
      postsCount: 32,
      createdAt: '2023-05-12T11:20:00Z'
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
      label: 'Name',
      render: (value: string, row: Category) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.description}</div>
        </div>
      )
    },
    {
      key: 'slug',
      label: 'Slug',
      render: (value: string) => (
        <span className="text-sm text-gray-500 font-mono">{value}</span>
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
      onClick: (category: Category) => console.log('Edit category:', category.id),
      color: 'blue' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (category: Category) => console.log('Delete category:', category.id),
      color: 'red' as const
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (category: Category, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-900 mb-1">{category.name}</h4>
          <p className="text-xs text-gray-500 mb-2">{category.description}</p>
          <p className="text-xs text-gray-400 font-mono">/{category.slug}</p>
        </div>
        <span className="text-sm font-medium text-blue-600">{category.postsCount} posts</span>
      </div>
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>Created: {formatDate(category.createdAt)}</span>
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(category)}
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
    console.log('Search categories:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter categories:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Categories Management</h3>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Category
        </Button>
      </div>

      <DataTable
        data={mockCategories}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search categories..."
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={false}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: mockCategories.length,
          itemsPerPage: mockCategories.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default CategoriesManagement;

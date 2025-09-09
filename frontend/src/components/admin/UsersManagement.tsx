'use client';

import React from 'react';
import { Plus, Edit, UserCheck, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Author' | 'Reader';
  status: 'Active' | 'Inactive' | 'Banned';
  avatar?: string;
  joinedAt: string;
  lastLogin: string;
  postsCount: number;
}

interface UsersManagementProps {
  users: User[];
}

const UsersManagement: React.FC<UsersManagementProps> = ({ users }) => {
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
      key: 'name',
      label: 'User',
      render: (value: string, row: User) => (
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
            <span className="text-white text-sm font-medium">
              {value.charAt(0)}
            </span>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{row.email}</div>
          </div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'Role',
      render: (value: string) => (
        <StatusBadge status={value} type="users" />
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <StatusBadge status={value} type="default" />
      )
    },
    {
      key: 'postsCount',
      label: 'Posts',
      render: (value: number) => (
        <span className="text-sm text-gray-900">{value}</span>
      )
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      render: (value: string) => (
        <span className="text-sm text-gray-500">{formatDateTime(value)}</span>
      )
    }
  ];

  // Table actions configuration
  const actions = [
    {
      icon: Edit,
      label: 'Edit',
      onClick: (user: User) => console.log('Edit user:', user.id),
      color: 'blue' as const
    },
    {
      icon: UserCheck,
      label: 'Activate',
      onClick: (user: User) => console.log('Activate user:', user.id),
      color: 'green' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (user: User) => console.log('Delete user:', user.id),
      color: 'red' as const
    }
  ];

  // Filter options
  const filters = [
    {
      label: 'All Roles',
      value: 'role',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Author', value: 'author' },
        { label: 'Reader', value: 'reader' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (user: User, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
            <span className="text-white text-sm font-medium">
              {user.name.charAt(0)}
            </span>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">{user.name}</h4>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-1">
          <StatusBadge status={user.role} type="users" />
          <StatusBadge status={user.status} type="default" />
        </div>
      </div>
      <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
        <span>{user.postsCount} posts</span>
        <span>Last login: {formatDateTime(user.lastLogin)}</span>
      </div>
      <div className="flex items-center justify-end space-x-2">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(user)}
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
    console.log('Search users:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter users:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Users Management</h3>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New User
        </Button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search users..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={false}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: users.length,
          itemsPerPage: users.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default UsersManagement;

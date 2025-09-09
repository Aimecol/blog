'use client';

import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface TableColumn {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
  className?: string;
}

interface TableAction {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: (row: any) => void;
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange';
}

interface FilterOption {
  label: string;
  value: string;
  options: { label: string; value: string }[];
}

interface DataTableProps {
  data: any[];
  columns: TableColumn[];
  actions?: TableAction[];
  searchPlaceholder?: string;
  filters?: FilterOption[];
  onSearch?: (term: string) => void;
  onFilter?: (filterKey: string, value: string) => void;
  showBulkActions?: boolean;
  showExport?: boolean;
  mobileCardRender?: (item: any, actions?: TableAction[]) => React.ReactNode;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
  };
}

const DataTable: React.FC<DataTableProps> = ({
  data,
  columns,
  actions = [],
  searchPlaceholder = "Search...",
  filters = [],
  onSearch,
  onFilter,
  showBulkActions = false,
  showExport = false,
  mobileCardRender,
  pagination
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  // Handle search
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  // Handle filter change
  const handleFilterChange = (filterKey: string, value: string) => {
    if (onFilter) {
      onFilter(filterKey, value);
    }
  };

  // Get action button color classes
  const getActionColor = (color: string = 'blue') => {
    switch (color) {
      case 'blue':
        return 'text-blue-600 hover:text-blue-900';
      case 'green':
        return 'text-green-600 hover:text-green-900';
      case 'red':
        return 'text-red-600 hover:text-red-900';
      case 'purple':
        return 'text-purple-600 hover:text-purple-900';
      case 'orange':
        return 'text-orange-600 hover:text-orange-900';
      default:
        return 'text-blue-600 hover:text-blue-900';
    }
  };

  return (
    <div className="bg-white rounded-sm border border-gray-200 overflow-hidden">
      {/* Search and Filters */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* Filters */}
            {filters.map((filter) => (
              <select
                key={filter.value}
                className="w-full sm:w-auto border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => handleFilterChange(filter.value, e.target.value)}
              >
                <option value="">{filter.label}</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ))}
            
            {/* Filter Button */}
            {filters.length === 0 && (
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            )}
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2">
            {showBulkActions && (
              <Button variant="outline" size="sm">Bulk Actions</Button>
            )}
            {showExport && (
              <Button variant="outline" size="sm">Export</Button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {showBulkActions && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${column.className || ''}`}
                >
                  {column.label}
                </th>
              ))}
              {actions.length > 0 && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={row.id || index} className="hover:bg-gray-50">
                {showBulkActions && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-6 py-4 whitespace-nowrap ${column.className || ''}`}
                  >
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      {actions.map((action, actionIndex) => {
                        const ActionIcon = action.icon;
                        return (
                          <button
                            key={actionIndex}
                            onClick={() => action.onClick(row)}
                            className={`p-1 ${getActionColor(action.color)}`}
                            title={action.label}
                          >
                            <ActionIcon className="w-4 h-4" />
                          </button>
                        );
                      })}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden">
        {data.map((item, index) => (
          <div key={item.id || index}>
            {mobileCardRender ? (
              mobileCardRender(item, actions)
            ) : (
              <div className="border-b border-gray-200 p-4">
                <div className="space-y-2">
                  {columns.slice(0, 3).map((column) => (
                    <div key={column.key} className="flex justify-between">
                      <span className="text-sm font-medium text-gray-600">{column.label}:</span>
                      <span className="text-sm text-gray-900">
                        {column.render ? column.render(item[column.key], item) : item[column.key]}
                      </span>
                    </div>
                  ))}
                </div>
                {actions.length > 0 && (
                  <div className="flex items-center justify-end space-x-2 mt-3">
                    {actions.map((action, actionIndex) => {
                      const ActionIcon = action.icon;
                      return (
                        <button
                          key={actionIndex}
                          onClick={() => action.onClick(row)}
                          className={`p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ${getActionColor(action.color)}`}
                          title={action.label}
                        >
                          <ActionIcon className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((pagination.currentPage - 1) * pagination.itemsPerPage) + 1} to{' '}
              {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} of{' '}
              {pagination.totalItems} results
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                disabled={pagination.currentPage <= 1}
                onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={pagination.currentPage >= pagination.totalPages}
                onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;

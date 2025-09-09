'use client';

import React from 'react';
import { Plus, Edit, Eye, Trash2, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import DataTable from './DataTable';
import StatusBadge from './StatusBadge';

// TypeScript interfaces
interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  status: 'Upcoming' | 'Live' | 'Completed' | 'Cancelled';
  capacity: number;
  registeredCount: number;
  organizer: string;
  category: string;
}

interface EventsManagementProps {
  events: Event[];
}

const EventsManagement: React.FC<EventsManagementProps> = ({ events }) => {
  // Format date with time
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  // Table columns configuration
  const columns = [
    {
      key: 'title',
      label: 'Event',
      render: (value: string, row: Event) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.category}</div>
        </div>
      )
    },
    {
      key: 'startDate',
      label: 'Date & Time',
      render: (value: string, row: Event) => (
        <div>
          <div className="text-sm text-gray-900">{formatDateTime(value)}</div>
          <div className="text-sm text-gray-500">to {formatDateTime(row.endDate)}</div>
        </div>
      )
    },
    {
      key: 'location',
      label: 'Location',
      render: (value: string) => (
        <span className="text-sm text-gray-900">{value}</span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <StatusBadge status={value} type="events" />
      )
    },
    {
      key: 'capacity',
      label: 'Capacity',
      render: (value: number, row: Event) => (
        <span className="text-sm text-gray-900">
          {row.registeredCount}/{value}
        </span>
      )
    }
  ];

  // Table actions configuration
  const actions = [
    {
      icon: Edit,
      label: 'Edit',
      onClick: (event: Event) => console.log('Edit event:', event.id),
      color: 'blue' as const
    },
    {
      icon: Eye,
      label: 'View',
      onClick: (event: Event) => console.log('View event:', event.id),
      color: 'green' as const
    },
    {
      icon: Trash2,
      label: 'Delete',
      onClick: (event: Event) => console.log('Delete event:', event.id),
      color: 'red' as const
    }
  ];

  // Filter options
  const filters = [
    {
      label: 'All Status',
      value: 'status',
      options: [
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Live', value: 'live' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' }
      ]
    }
  ];

  // Custom mobile card render
  const mobileCardRender = (event: Event, tableActions: any[]) => (
    <div className="border-b border-gray-200 p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-900 mb-1">{event.title}</h4>
          <p className="text-xs text-gray-500 mb-2">{event.category}</p>
        </div>
        <StatusBadge status={event.status} type="events" />
      </div>
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          <span>{formatDateTime(event.startDate)}</span>
        </div>
        <div className="flex items-center">
          <span className="w-4 h-4 mr-2"></span>
          <span>to {formatDateTime(event.endDate)}</span>
        </div>
        <div className="flex items-center">
          <span className="w-4 h-4 mr-2 text-gray-400">📍</span>
          <span>{event.location}</span>
        </div>
        <div className="flex items-center">
          <Users className="w-4 h-4 mr-2 text-gray-400" />
          <span>{event.registeredCount}/{event.capacity} registered</span>
        </div>
      </div>
      <div className="flex items-center justify-end space-x-2 mt-3">
        {tableActions?.map((action, actionIndex) => {
          const ActionIcon = action.icon;
          return (
            <button
              key={actionIndex}
              onClick={() => action.onClick(event)}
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
    console.log('Search events:', term);
  };

  // Handle filter
  const handleFilter = (filterKey: string, value: string) => {
    console.log('Filter events:', filterKey, value);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Events Management</h3>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          New Event
        </Button>
      </div>

      <DataTable
        data={events}
        columns={columns}
        actions={actions}
        searchPlaceholder="Search events..."
        filters={filters}
        onSearch={handleSearch}
        onFilter={handleFilter}
        showBulkActions={false}
        showExport={true}
        mobileCardRender={mobileCardRender}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: events.length,
          itemsPerPage: events.length,
          onPageChange: (page) => console.log('Page change:', page)
        }}
      />
    </div>
  );
};

export default EventsManagement;

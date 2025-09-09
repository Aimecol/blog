'use client';

import React, { useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import DashboardOverview from '@/components/admin/DashboardOverview';
import PostsManagement from '@/components/admin/PostsManagement';
import StoriesManagement from '@/components/admin/StoriesManagement';
import EventsManagement from '@/components/admin/EventsManagement';
import UsersManagement from '@/components/admin/UsersManagement';
import CategoriesManagement from '@/components/admin/CategoriesManagement';
import TagsManagement from '@/components/admin/TagsManagement';
import CommentsManagement from '@/components/admin/CommentsManagement';
import AnalyticsSection from '@/components/admin/AnalyticsSection';
import SettingsSection from '@/components/admin/SettingsSection';
import AddPostPage from './AddPostPage';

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

interface AdminDashboardPageProps {
  onLogout?: () => void;
}

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddPost, setShowAddPost] = useState(false);

  // Mock data
  const dashboardStats: DashboardStats = {
    totalUsers: 15247,
    totalPosts: 3456,
    totalComments: 12890,
    totalViews: 456789,
    newUsersToday: 23,
    newPostsToday: 8,
    pendingComments: 45,
    publishedPosts: 2890
  };

  const mockUsers: User[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'Admin',
      status: 'Active',
      joinedAt: '2023-01-15',
      lastLogin: '2024-01-30T10:30:00Z',
      postsCount: 45
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael@example.com',
      role: 'Editor',
      status: 'Active',
      joinedAt: '2023-03-20',
      lastLogin: '2024-01-29T15:45:00Z',
      postsCount: 32
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      email: 'emily@example.com',
      role: 'Author',
      status: 'Active',
      joinedAt: '2023-06-10',
      lastLogin: '2024-01-28T09:15:00Z',
      postsCount: 18
    },
    {
      id: '4',
      name: 'David Kim',
      email: 'david@example.com',
      role: 'Author',
      status: 'Inactive',
      joinedAt: '2023-08-05',
      lastLogin: '2024-01-20T14:20:00Z',
      postsCount: 12
    }
  ];

  const mockPosts: Post[] = [
    {
      id: '1',
      title: 'The Future of Web Development',
      author: 'Sarah Johnson',
      category: 'Technology',
      status: 'Published',
      publishedAt: '2024-01-30',
      views: 2456,
      comments: 23
    },
    {
      id: '2',
      title: 'Building Scalable Applications',
      author: 'Michael Chen',
      category: 'Development',
      status: 'Draft',
      publishedAt: '2024-01-29',
      views: 1890,
      comments: 15
    },
    {
      id: '3',
      title: 'Design Trends for 2024',
      author: 'Emily Rodriguez',
      category: 'Design',
      status: 'Scheduled',
      publishedAt: '2024-02-05',
      views: 3210,
      comments: 34
    }
  ];

  const mockEvents: Event[] = [
    {
      id: '1',
      title: 'Tech Conference 2024: Future of AI',
      description: 'Annual technology conference focusing on artificial intelligence and machine learning',
      startDate: '2024-03-15T09:00:00Z',
      endDate: '2024-03-15T17:00:00Z',
      location: 'San Francisco Convention Center',
      status: 'Upcoming',
      capacity: 500,
      registeredCount: 342,
      organizer: 'TechEvents Inc.',
      category: 'Technology'
    },
    {
      id: '2',
      title: 'Digital Marketing Summit',
      description: 'Learn the latest digital marketing strategies and trends',
      startDate: '2024-02-20T10:00:00Z',
      endDate: '2024-02-20T16:00:00Z',
      location: 'New York Marriott',
      status: 'Live',
      capacity: 300,
      registeredCount: 285,
      organizer: 'Marketing Pro',
      category: 'Marketing'
    },
    {
      id: '3',
      title: 'Startup Pitch Competition',
      description: 'Watch innovative startups pitch their ideas to investors',
      startDate: '2024-01-25T18:00:00Z',
      endDate: '2024-01-25T21:00:00Z',
      location: 'Austin Tech Hub',
      status: 'Completed',
      capacity: 200,
      registeredCount: 180,
      organizer: 'Startup Austin',
      category: 'Business'
    },
    {
      id: '4',
      title: 'Web Development Workshop',
      description: 'Hands-on workshop covering modern web development techniques',
      startDate: '2024-04-10T14:00:00Z',
      endDate: '2024-04-10T18:00:00Z',
      location: 'Seattle Code Academy',
      status: 'Upcoming',
      capacity: 50,
      registeredCount: 23,
      organizer: 'Code Academy',
      category: 'Education'
    },
    {
      id: '5',
      title: 'Design Thinking Workshop',
      description: 'Learn design thinking methodologies for product development',
      startDate: '2024-02-28T09:00:00Z',
      endDate: '2024-02-28T17:00:00Z',
      location: 'Chicago Design Center',
      status: 'Cancelled',
      capacity: 100,
      registeredCount: 45,
      organizer: 'Design Institute',
      category: 'Design'
    },
    {
      id: '6',
      title: 'Blockchain & Cryptocurrency Forum',
      description: 'Explore the future of blockchain technology and digital currencies',
      startDate: '2024-03-30T13:00:00Z',
      endDate: '2024-03-30T19:00:00Z',
      location: 'Miami Beach Convention Center',
      status: 'Upcoming',
      capacity: 800,
      registeredCount: 567,
      organizer: 'Crypto Events',
      category: 'Finance'
    }
  ];

  const mockStories: Story[] = [
    {
      id: '1',
      title: 'My Journey from Burnout to Balance: Finding Peace in Chaos',
      author: 'Emma Thompson',
      category: 'Personal Stories',
      status: 'Published',
      publishedAt: '2024-01-15T10:00:00Z',
      views: 3421,
      likes: 287,
      readingTime: 8
    },
    {
      id: '2',
      title: 'How I Built a Million-Dollar Business from My Garage',
      author: 'Marcus Williams',
      category: 'Success Stories',
      status: 'Published',
      publishedAt: '2024-01-20T14:30:00Z',
      views: 5678,
      likes: 456,
      readingTime: 12
    },
    {
      id: '3',
      title: 'Overcoming Fear: My Solo Adventure Across Europe',
      author: 'Sofia Rodriguez',
      category: 'Adventures',
      status: 'Draft',
      publishedAt: '2024-02-01T09:00:00Z',
      views: 0,
      likes: 0,
      readingTime: 15
    },
    {
      id: '4',
      title: 'The Day That Changed Everything: A Cancer Survivor\'s Story',
      author: 'James Chen',
      category: 'Life Lessons',
      status: 'Scheduled',
      publishedAt: '2024-02-10T12:00:00Z',
      views: 0,
      likes: 0,
      readingTime: 10
    },
    {
      id: '5',
      title: 'From Homeless to Harvard: An Unlikely Success Story',
      author: 'Maria Santos',
      category: 'Success Stories',
      status: 'Published',
      publishedAt: '2024-01-25T16:45:00Z',
      views: 8934,
      likes: 723,
      readingTime: 18
    },
    {
      id: '6',
      title: 'Learning to Love Again After Heartbreak',
      author: 'David Kim',
      category: 'Personal Stories',
      status: 'Published',
      publishedAt: '2024-01-28T11:15:00Z',
      views: 4567,
      likes: 389,
      readingTime: 7
    }
  ];

  // Handle navigation to Add Post page
  const handleAddPost = () => {
    setShowAddPost(true);
  };

  // Handle back from Add Post page
  const handleBackFromAddPost = () => {
    setShowAddPost(false);
  };

  // Handle save post
  const handleSavePost = async (postData: any) => {
    console.log('Saving post:', postData);
    // Here you would typically make an API call to save the post
    // For now, just simulate the save
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  // Handle publish post
  const handlePublishPost = async (postData: any) => {
    console.log('Publishing post:', postData);
    // Here you would typically make an API call to publish the post
    // For now, just simulate the publish and go back to posts management
    await new Promise(resolve => setTimeout(resolve, 1000));
    setShowAddPost(false);
    setActiveSection('posts');
  };

  // If showing Add Post page, render it instead of the main dashboard
  if (showAddPost) {
    return (
      <AddPostPage
        onBack={handleBackFromAddPost}
        onSave={handleSavePost}
        onPublish={handlePublishPost}
      />
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden">
      {/* Sidebar Component */}
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={onLogout}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        {/* Header Component */}
        <AdminHeader
          activeSection={activeSection}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto pt-24 p-6">
          {/* Dashboard Overview */}
          {activeSection === 'dashboard' && (
            <DashboardOverview
              stats={dashboardStats}
              recentPosts={mockPosts}
              recentUsers={mockUsers}
            />
          )}

          {/* Posts Management */}
          {activeSection === 'posts' && (
            <PostsManagement posts={mockPosts} onAddPost={handleAddPost} />
          )}

          {/* Stories Management */}
          {activeSection === 'stories' && (
            <StoriesManagement stories={mockStories} />
          )}

          {/* Events Management */}
          {activeSection === 'events' && (
            <EventsManagement events={mockEvents} />
          )}

          {/* Users Management */}
          {activeSection === 'users' && (
            <UsersManagement users={mockUsers} />
          )}

          {/* Categories Management */}
          {activeSection === 'categories' && (
            <CategoriesManagement />
          )}

          {/* Tags Management */}
          {activeSection === 'tags' && (
            <TagsManagement />
          )}

          {/* Comments Management */}
          {activeSection === 'comments' && (
            <CommentsManagement />
          )}

          {/* Analytics Section */}
          {activeSection === 'analytics' && (
            <AnalyticsSection />
          )}

          {/* Settings Section */}
          {activeSection === 'settings' && (
            <SettingsSection />
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;

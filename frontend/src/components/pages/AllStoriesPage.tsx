'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, 
  ChevronLeft, 
  ChevronDown,
  Calendar,
  Clock,
  User,
  Filter,
  Grid,
  List,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface Author {
  id: string;
  name: string;
  avatar?: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface StoryCard {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage?: string;
  author: Author;
  category: Category;
  publishedAt: string;
  readingTime: number;
  viewCount: number;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalStories: number;
  storiesPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface FilterOptions {
  category: string;
  sortBy: 'newest' | 'oldest' | 'popular' | 'trending';
  viewMode: 'grid' | 'list';
}

interface AllStoriesPageProps {
  stories?: StoryCard[];
  pagination?: PaginationInfo;
  categories?: Category[];
  onPageChange?: (page: number) => Promise<void>;
  onFilterChange?: (filters: FilterOptions) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

const AllStoriesPage: React.FC<AllStoriesPageProps> = ({
  stories = [],
  pagination,
  categories = [],
  onPageChange,
  onFilterChange,
  isLoading = false,
  error
}) => {
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    sortBy: 'newest',
    viewMode: 'grid'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Mock data for demonstration
  const mockStories: StoryCard[] = Array.from({ length: 12 }, (_, index) => ({
    id: `story-${index + 1}`,
    title: [
      'My Journey from Burnout to Balance: Finding Peace in Chaos',
      'How I Built a Million-Dollar Business from My Garage',
      'Overcoming Fear: My Solo Adventure Across Europe',
      'The Day That Changed Everything: A Cancer Survivor\'s Story',
      'From Homeless to Harvard: An Unlikely Success Story',
      'Learning to Love Again After Heartbreak',
      'My 365-Day Challenge: A Year of Daily Meditation',
      'Breaking Barriers: A Woman in Tech\'s Journey',
      'The Art of Letting Go: Lessons from Loss',
      'Finding Purpose After Retirement at 65',
      'My Battle with Anxiety and How I Won',
      'The Power of Community: How Neighbors Saved My Life'
    ][index],
    slug: `story-${index + 1}-slug`,
    excerpt: [
      'A deeply personal account of how I transformed my life from overwhelming stress and burnout to finding true balance and inner peace.',
      'The inspiring story of how a simple idea in my garage grew into a thriving business that changed my family\'s life forever.',
      'Join me on an incredible journey of self-discovery as I traveled solo across 15 European countries, facing my fears head-on.',
      'A raw and honest reflection on receiving a cancer diagnosis and how it became the catalyst for the most meaningful chapter of my life.',
      'From sleeping on park benches to walking across Harvard\'s campus - this is the story of resilience, determination, and never giving up.',
      'After a devastating breakup, I thought I\'d never love again. Here\'s how I learned to open my heart and trust once more.',
      'What started as a simple New Year\'s resolution became a transformative journey that changed how I see the world and myself.',
      'Breaking through glass ceilings in the tech industry wasn\'t easy, but every challenge taught me something valuable about perseverance.',
      'Grief taught me the hardest lesson of all - sometimes the most loving thing you can do is let go. Here\'s what I learned.',
      'Retirement felt like an ending until I discovered it was actually the beginning of my most adventurous and fulfilling years.',
      'Anxiety controlled my life for years until I found the tools and courage to fight back. This is my story of reclaiming my peace.',
      'When I was at my lowest point, my neighbors stepped in and showed me the incredible power of human connection and community support.'
    ][index],
    author: {
      id: `author-${(index % 4) + 1}`,
      name: ['Emma Thompson', 'Marcus Williams', 'Sofia Rodriguez', 'James Chen'][index % 4]
    },
    category: {
      id: `category-${(index % 4) + 1}`,
      name: ['Personal Stories', 'Success Stories', 'Life Lessons', 'Adventures'][index % 4],
      slug: ['personal-stories', 'success-stories', 'life-lessons', 'adventures'][index % 4]
    },
    publishedAt: new Date(Date.now() - (index * 24 * 60 * 60 * 1000)).toISOString(),
    readingTime: [7, 5, 9, 6, 11, 4, 8, 7, 6, 10, 5, 9][index],
    viewCount: [3421, 2156, 4789, 1876, 5432, 1234, 3987, 2543, 3210, 4567, 1987, 3654][index]
  }));

  const mockPagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 8,
    totalStories: 89,
    storiesPerPage: 12,
    hasNextPage: true,
    hasPreviousPage: false
  };

  const currentStories = stories.length > 0 ? stories : mockStories;
  const currentPagination = pagination || mockPagination;

  // Handle filter changes
  const handleFilterChange = async (newFilters: Partial<FilterOptions>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    
    if (onFilterChange) {
      await onFilterChange(updatedFilters);
    }
  };

  // Handle page changes
  const handlePageChange = async (page: number) => {
    if (onPageChange) {
      await onPageChange(page);
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Generate pagination numbers
  const generatePaginationNumbers = () => {
    const { currentPage, totalPages } = currentPagination;
    const pages: (number | string)[] = [];
    
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Stories</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/">
            <Button variant="primary">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-8">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">All Stories</span>
          </div>
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">All Stories</h1>
          <p className="text-gray-600">
            Discover inspiring personal stories, life lessons, and adventures from our community of storytellers.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white border border-gray-200 rounded-sm p-4 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-sm text-sm transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange({ sortBy: e.target.value as FilterOptions['sortBy'] })}
                  className="px-3 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="popular">Most Popular</option>
                  <option value="trending">Trending</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {((currentPagination.currentPage - 1) * currentPagination.storiesPerPage) + 1}-{Math.min(currentPagination.currentPage * currentPagination.storiesPerPage, currentPagination.totalStories)} of {currentPagination.totalStories} stories
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => handleFilterChange({ viewMode: 'grid' })}
                  className={`p-2 rounded-sm transition-colors ${
                    filters.viewMode === 'grid' 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleFilterChange({ viewMode: 'list' })}
                  className={`p-2 rounded-sm transition-colors ${
                    filters.viewMode === 'list' 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange({ category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Categories</option>
                    <option value="personal-stories">Personal Stories</option>
                    <option value="success-stories">Success Stories</option>
                    <option value="life-lessons">Life Lessons</option>
                    <option value="adventures">Adventures</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Section - Same layout as AllPostsPage */}
        <section className="px-4 md:px-12 py-12 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Stories Content - 3 columns */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading stories...</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {currentStories.map((story) => (
                      <article key={story.id} className="bg-white border border-gray-200 rounded-sm overflow-hidden hover:shadow-md transition-all duration-200 group">
                        <div className="flex">
                          {/* Featured Image - Left side */}
                          <div className="w-32 h-32 flex-shrink-0 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                            <span className="text-white text-xs font-medium">Story</span>
                          </div>

                          {/* Content - Right side */}
                          <div className="flex-1 p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <Link
                                href={`/stories/categories/${story.category.slug}`}
                                className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-sm hover:bg-green-200 transition-colors"
                              >
                                {story.category.name}
                              </Link>
                            </div>

                            <Link href={`/stories/${story.slug}`}>
                              <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 cursor-pointer">
                                {story.title}
                              </h3>
                            </Link>

                            <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                              {story.excerpt}
                            </p>

                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center space-x-2">
                                <User className="w-3 h-3" />
                                <span>{story.author.name}</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{formatDate(story.publishedAt)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{story.readingTime} min</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="mt-12">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPagination.currentPage - 1)}
                          disabled={!currentPagination.hasPreviousPage}
                          className="flex items-center space-x-1"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Previous</span>
                        </Button>

                        <div className="flex items-center space-x-1">
                          {generatePaginationNumbers().map((page, index) => (
                            <React.Fragment key={index}>
                              {page === '...' ? (
                                <span className="px-3 py-2 text-gray-500">...</span>
                              ) : (
                                <button
                                  onClick={() => handlePageChange(page as number)}
                                  className={`px-3 py-2 text-sm rounded-sm transition-colors ${
                                    page === currentPagination.currentPage
                                      ? 'bg-blue-600 text-white'
                                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                                  }`}
                                >
                                  {page}
                                </button>
                              )}
                            </React.Fragment>
                          ))}
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePageChange(currentPagination.currentPage + 1)}
                          disabled={!currentPagination.hasNextPage}
                          className="flex items-center space-x-1"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>

                      <p className="text-sm text-gray-600">
                        Page {currentPagination.currentPage} of {currentPagination.totalPages}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Advertisement Column - 1 column (Same as AllPostsPage) */}
            <div className="lg:col-span-1">
              <div className="sticky top-16 space-y-6">
                {/* Latest Deals Ad */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-sm p-6 text-center">
                  <div className="text-xs text-orange-600 mb-2">Sponsored</div>
                  <div className="bg-gradient-to-br from-orange-500 to-red-600 h-32 rounded-sm flex items-center justify-center mb-4">
                    <span className="text-white text-lg font-medium">Latest Deals</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Special Offers</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    Discover amazing deals on the latest tech products and services.
                  </p>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white text-xs">
                    Shop Now
                  </Button>
                </div>

                {/* Pro Tools Ad */}
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-sm p-6 text-center">
                  <div className="text-xs text-purple-600 mb-2">Featured</div>
                  <div className="bg-gradient-to-br from-purple-500 to-indigo-600 h-32 rounded-sm flex items-center justify-center mb-4">
                    <span className="text-white text-lg font-medium">Pro Tools</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Professional Suite</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    Advanced tools for professionals and content creators.
                  </p>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white text-xs">
                    Learn More
                  </Button>
                </div>

                {/* Sponsored Content Ad */}
                <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 rounded-sm p-6 text-center">
                  <div className="text-xs text-red-600 mb-2">Sponsored</div>
                  <div className="bg-gradient-to-br from-red-500 to-pink-600 h-32 rounded-sm flex items-center justify-center mb-4">
                    <span className="text-white text-lg font-medium">Sponsored Content</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Premium Features</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    Unlock premium features and exclusive content access.
                  </p>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white text-xs">
                    Upgrade Now
                  </Button>
                </div>

                {/* Premium Service Ad */}
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-sm p-6 text-center">
                  <div className="text-xs text-indigo-600 mb-2">Premium</div>
                  <div className="bg-gradient-to-br from-indigo-500 to-blue-600 h-32 rounded-sm flex items-center justify-center mb-4">
                    <span className="text-white text-lg font-medium">Premium Service</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Enterprise Solutions</h3>
                  <p className="text-xs text-gray-600 mb-4">
                    Comprehensive solutions for enterprise-level requirements.
                  </p>
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs">
                    Contact Sales
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AllStoriesPage;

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

interface PostCard {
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
  totalPosts: number;
  postsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface FilterOptions {
  category: string;
  sortBy: 'newest' | 'oldest' | 'popular' | 'trending';
  viewMode: 'grid' | 'list';
}

interface AllPostsPageProps {
  posts?: PostCard[];
  pagination?: PaginationInfo;
  categories?: Category[];
  onPageChange?: (page: number) => Promise<void>;
  onFilterChange?: (filters: FilterOptions) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

const AllPostsPage: React.FC<AllPostsPageProps> = ({
  posts = [],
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
  const mockPosts: PostCard[] = Array.from({ length: 12 }, (_, index) => ({
    id: `post-${index + 1}`,
    title: [
      'The Future of Remote Work: Technology Reshaping Workplaces',
      'AI and Machine Learning: Transforming Business Operations',
      'Sustainable Technology: Green Solutions for Modern Problems',
      'Digital Privacy in 2024: What You Need to Know',
      'The Rise of Blockchain Technology in Finance',
      'Cloud Computing: Scaling Your Business Infrastructure',
      'Cybersecurity Best Practices for Small Businesses',
      'The Evolution of Mobile App Development',
      'Data Analytics: Making Informed Business Decisions',
      'Internet of Things: Connecting Our Digital World',
      'Virtual Reality: Beyond Gaming Applications',
      'Artificial Intelligence Ethics: Navigating the Future'
    ][index],
    slug: `post-${index + 1}-slug`,
    excerpt: [
      'Exploring how technology is transforming the modern workplace and the rise of remote work as a permanent fixture in business.',
      'Discover how AI and machine learning are revolutionizing business operations across industries and driving innovation.',
      'Learn about sustainable technology solutions that are helping businesses reduce their environmental impact.',
      'Understanding the latest developments in digital privacy and what they mean for consumers and businesses.',
      'An in-depth look at how blockchain technology is disrupting traditional financial systems and creating new opportunities.',
      'Comprehensive guide to cloud computing solutions and how they can help scale your business infrastructure.',
      'Essential cybersecurity practices every small business should implement to protect against modern threats.',
      'Exploring the latest trends and technologies shaping the future of mobile application development.',
      'How data analytics can help businesses make better decisions and drive growth in competitive markets.',
      'Understanding the Internet of Things ecosystem and its impact on our increasingly connected world.',
      'Virtual reality applications beyond gaming: education, healthcare, training, and business solutions.',
      'Examining the ethical implications of artificial intelligence and how to navigate future challenges.'
    ][index],
    author: {
      id: `author-${(index % 4) + 1}`,
      name: ['Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim'][index % 4]
    },
    category: {
      id: `category-${(index % 3) + 1}`,
      name: ['Technology', 'Business', 'Innovation'][index % 3],
      slug: ['technology', 'business', 'innovation'][index % 3]
    },
    publishedAt: new Date(Date.now() - (index * 24 * 60 * 60 * 1000)).toISOString(),
    readingTime: [8, 6, 10, 7, 9, 5, 12, 8, 6, 11, 7, 9][index],
    viewCount: [2847, 1923, 3456, 1234, 4567, 987, 5432, 2109, 3876, 1654, 2987, 4321][index]
  }));

  const mockPagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 13,
    totalPosts: 156,
    postsPerPage: 12,
    hasNextPage: true,
    hasPreviousPage: false
  };

  const currentPosts = posts.length > 0 ? posts : mockPosts;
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Posts</h1>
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
            <span className="text-gray-900 font-medium">All Posts</span>
          </div>
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">All Posts</h1>
          <p className="text-gray-600">
            Discover our latest articles, insights, and stories from our community of writers.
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
                Showing {((currentPagination.currentPage - 1) * currentPagination.postsPerPage) + 1}-{Math.min(currentPagination.currentPage * currentPagination.postsPerPage, currentPagination.totalPosts)} of {currentPagination.totalPosts} posts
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
                    <option value="technology">Technology</option>
                    <option value="business">Business</option>
                    <option value="innovation">Innovation</option>
                    <option value="lifestyle">Lifestyle</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Section - Same layout as HomePage Recent Posts */}
        <section className="px-4 md:px-12 py-12 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Posts Content - 3 columns */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading posts...</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {currentPosts.map((post) => (
                      <article key={post.id} className="bg-white border border-gray-200 rounded-sm overflow-hidden hover:shadow-md transition-all duration-200 group">
                        <div className="flex">
                          {/* Featured Image - Left side */}
                          <div className="w-32 h-32 flex-shrink-0 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                            <span className="text-white text-xs font-medium">Image</span>
                          </div>

                          {/* Content - Right side */}
                          <div className="flex-1 p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <Link
                                href={`/categories/${post.category.slug}`}
                                className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-sm hover:bg-blue-200 transition-colors"
                              >
                                {post.category.name}
                              </Link>
                            </div>

                            <Link href={`/posts/${post.slug}`}>
                              <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2 cursor-pointer">
                                {post.title}
                              </h3>
                            </Link>

                            <p className="text-xs text-gray-600 line-clamp-2 mb-3">
                              {post.excerpt}
                            </p>

                            <div className="flex items-center justify-between text-xs text-gray-500">
                              <div className="flex items-center space-x-2">
                                <User className="w-3 h-3" />
                                <span>{post.author.name}</span>
                              </div>
                              <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{formatDate(post.publishedAt)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{post.readingTime} min</span>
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

            {/* Advertisement Column - 1 column (Same as HomePage) */}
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

export default AllPostsPage;

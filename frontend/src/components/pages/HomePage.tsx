import React from 'react';
import Link from 'next/link';
import PostCard from '@/components/blog/PostCard';
import NewsletterForm from '@/components/newsletter/NewsletterForm';
import { Button } from '@/components/ui/Button';
import { MessageSquare, Save, Share } from 'lucide-react';

// Mock data - In a real app, this would come from your API/database
const mockPosts = [
  {
    id: '1',
    title: 'Getting Started with React.js',
    excerpt: 'Learn the basics of React.js and build your first component with this comprehensive beginner guide.',
    slug: 'getting-started-with-react-js',
    featuredImage: '/logo.png',
    author: {
      name: 'Admin',
      avatar: '/logo.png'
    },
    publishedAt: '2025-01-29T10:00:00Z',
    readingTime: 5
  },
  {
    id: '2',
    title: 'Welcome to Our Blog',
    excerpt: 'Welcome to our new blog! This is the first post to get you started with our platform.',
    slug: 'welcome-to-our-blog',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-28T15:30:00Z',
    readingTime: 2
  },
  {
    id: '3',
    title: '10 Productivity Tips for Developers',
    excerpt: 'Boost your productivity with these essential tips for developers and improve your workflow.',
    slug: '10-productivity-tips-for-developers',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-22T09:15:00Z',
    readingTime: 7
  },
  {
    id: '4',
    title: 'Understanding Modern CSS Grid',
    excerpt: 'Master CSS Grid layout with practical examples and real-world use cases.',
    slug: 'understanding-modern-css-grid',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-20T14:20:00Z',
    readingTime: 6
  },
  {
    id: '5',
    title: 'JavaScript ES2024 Features',
    excerpt: 'Explore the latest JavaScript features and how they can improve your development experience.',
    slug: 'javascript-es2024-features',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-18T11:45:00Z',
    readingTime: 8
  },
  {
    id: '6',
    title: 'Building Responsive Layouts',
    excerpt: 'Learn how to create beautiful, responsive layouts that work on all devices.',
    slug: 'building-responsive-layouts',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-15T16:10:00Z',
    readingTime: 4
  },
  {
    id: '7',
    title: 'Building Responsive Layouts',
    excerpt: 'Learn how to create beautiful, responsive layouts that work on all devices.',
    slug: 'building-responsive-layouts',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-15T16:10:00Z',
    readingTime: 4
  },
  {
    id: '8',
    title: 'Building Responsive Layouts',
    excerpt: 'Learn how to create beautiful, responsive layouts that work on all devices.',
    slug: 'building-responsive-layouts',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-15T16:10:00Z',
    readingTime: 4
  },
  {
    id: '9',
    title: 'Building Responsive Layouts',
    excerpt: 'Learn how to create beautiful, responsive layouts that work on all devices.',
    slug: 'building-responsive-layouts',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-15T16:10:00Z',
    readingTime: 4
  },
  {
    id: '10',
    title: 'Building Responsive Layouts',
    excerpt: 'Learn how to create beautiful, responsive layouts that work on all devices.',
    slug: 'building-responsive-layouts',
    featuredImage: '/api/placeholder/800/400',
    author: {
      name: 'Admin',
      avatar: '/api/placeholder/40/40'
    },
    publishedAt: '2025-01-15T16:10:00Z',
    readingTime: 4
  }
];

const HomePage = () => {
  const featuredPost = mockPosts[0];
  const trendingPosts = mockPosts.slice(1, 4);
  const recentPosts = mockPosts.slice(0, 10);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Featured Post - 2/3 width on desktop */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                Featured
              </span>
            </div>
            <PostCard
              {...featuredPost}
              variant="featured"
            />
          </div>

          {/* Trending Posts - 1/3 width on desktop */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Trends</h2>
            </div>
            <div className="space-y-4 overflow-x-hidden max-h-96 overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              {trendingPosts.map((post) => (
                <PostCard
                  key={post.id}
                  {...post}
                  variant="trending"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts with Advertisement Section */}
      <section className="px-4 md:px-12 py-6 bg-white">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-gray-900">Latest News</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Posts Column */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {recentPosts.map((post, index) => (
                <Link key={post.id} href={`/posts/${post.slug}`}>
                  <div className={`flex gap-4 pb-6 ${index !== recentPosts.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    {/* Featured Image */}
                    <div className="w-32 h-24 md:w-40 md:h-28 flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-sm flex items-center justify-center">
                        <span className="text-gray-600 text-xs">No Image</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base md:text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>{post.author.name}</span>
                        <span>•</span>
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        {post.readingTime && (
                          <>
                            <span>•</span>
                            <span>{post.readingTime} min</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Advertisement Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-16 space-y-6">
              {/* Ad Block 1 */}
              <div className="bg-gray-100 border border-gray-200 rounded-sm p-4 text-center">
                <div className="text-xs text-gray-500 mb-2">Advertisement</div>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-80 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Your Ad Here</span>
                </div>
                <p className="text-xs text-gray-600">
                  Promote your business with our targeted advertising solutions.
                </p>
              </div>

              {/* Ad Block 2 */}
              <div className="bg-gray-100 border border-gray-200 rounded-sm p-4 text-center">
                <div className="text-xs text-gray-500 mb-2">Sponsored</div>
                <div className="bg-gradient-to-br from-green-500 to-teal-600 h-40 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Featured Product</span>
                </div>
                <p className="text-xs text-gray-600">
                  Discover amazing products and services from our partners.
                </p>
              </div>

              {/* Newsletter Signup in Sidebar */}
              <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Stay Updated</h3>
                <p className="text-xs text-gray-600 mb-4">
                  Get the latest posts delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-0"
                  />
                  <button className="w-full bg-blue-600 text-white text-xs py-2 rounded-sm hover:bg-blue-700 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="px-4 md:px-12 py-12 bg-blue-50">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-sm border cursor-pointer border-gray-300 hover:bg-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 cursor-pointer rounded-sm border border-gray-300 hover:bg-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 1,
              title: 'Tech Conference 2025',
              slug: 'tech-conference-2025',
              date: 'March 15, 2025',
              time: '9:00 AM - 5:00 PM',
              location: 'San Francisco, CA',
              description: 'Join industry leaders for the biggest tech conference of the year.',
              icon: '💻',
              image: 'tech-conference'
            },
            {
              id: 2,
              title: 'Digital Marketing Summit',
              slug: 'digital-marketing-summit',
              date: 'March 22, 2025',
              time: '10:00 AM - 4:00 PM',
              location: 'New York, NY',
              description: 'Learn the latest digital marketing strategies and trends.',
              icon: '📈',
              image: 'marketing-summit'
            },
            {
              id: 3,
              title: 'Startup Pitch Night',
              slug: 'startup-pitch-night',
              date: 'March 28, 2025',
              time: '6:00 PM - 9:00 PM',
              location: 'Austin, TX',
              description: 'Watch innovative startups pitch their ideas to investors.',
              icon: '🚀',
              image: 'startup-pitch'
            },
            {
              id: 4,
              title: 'Web Development Workshop',
              slug: 'web-development-workshop',
              date: 'April 5, 2025',
              time: '2:00 PM - 6:00 PM',
              location: 'Seattle, WA',
              description: 'Hands-on workshop covering modern web development techniques.',
              icon: '🌐',
              image: 'web-workshop'
            }
          ].map((event) => (
            <div key={event.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm bg-white shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
                {/* Event Image */}
                <div className="relative h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <img src="/INV1.png" alt="" />

                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-medium text-sm mb-1 line-clamp-1">
                      {event.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="text-white/90 text-xs">
                        <div>{event.date}</div>
                        <div>{event.location}</div>
                      </div>
                      <Link href={`/events/${event.slug}`}>
                        <Button size="sm" className="bg-blue-400 text-white border-blue/30 hover:bg-blue/30 text-xs">
                          More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-4">
                  <p className="text-xs text-gray-600 mb-2">{event.time}</p>
                  <p className="text-xs text-gray-700 line-clamp-2">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Events Button */}
        <div className="text-center mt-8">
          <Link href="/events">
            <Button variant="outline" className="px-6 py-2">
              More Events
            </Button>
          </Link>
        </div>
      </section>

      {/* Newsletter Subscription Section */}
      <NewsletterForm />

      {/* Breaking News Section */}
      <section className="px-4 md:px-12 py-12 bg-white">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-gray-900">Breaking News</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Posts Column */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {[
                {
                  id: 'news-1',
                  title: 'Major Tech Company Announces Revolutionary AI Breakthrough',
                  excerpt: 'Industry leaders reveal groundbreaking artificial intelligence technology that could transform how we interact with digital systems.',
                  author: { name: 'Tech Reporter', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T08:00:00Z',
                  readingTime: 4
                },
                {
                  id: 'news-2',
                  title: 'Global Climate Summit Reaches Historic Agreement',
                  excerpt: 'World leaders unite on ambitious climate action plan with unprecedented commitments to renewable energy and carbon reduction.',
                  author: { name: 'Environmental Correspondent', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T06:30:00Z',
                  readingTime: 6
                },
                {
                  id: 'news-3',
                  title: 'Stock Markets Hit Record Highs Amid Economic Recovery',
                  excerpt: 'Financial markets surge as economic indicators show strong recovery momentum and investor confidence reaches new peaks.',
                  author: { name: 'Financial Analyst', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T05:15:00Z',
                  readingTime: 3
                },
                {
                  id: 'news-4',
                  title: 'Breakthrough Medical Treatment Shows Promising Results',
                  excerpt: 'Clinical trials reveal significant success rates for innovative treatment approach, offering new hope for patients worldwide.',
                  author: { name: 'Medical Correspondent', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-29T22:45:00Z',
                  readingTime: 5
                },
                {
                  id: 'news-5',
                  title: 'Space Mission Discovers Potential Signs of Life',
                  excerpt: 'Latest space exploration mission uncovers intriguing evidence that could reshape our understanding of life beyond Earth.',
                  author: { name: 'Science Reporter', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-29T20:30:00Z',
                  readingTime: 7
                },
                {
                  id: 'news-6',
                  title: 'Renewable Energy Adoption Reaches Milestone',
                  excerpt: 'Global renewable energy capacity surpasses fossil fuels for the first time, marking a historic shift in power generation.',
                  author: { name: 'Energy Specialist', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-29T18:00:00Z',
                  readingTime: 4
                },
                {
                  id: 'news-7',
                  title: 'Major Tech Company Announces Revolutionary AI Breakthrough',
                  excerpt: 'Industry leaders reveal groundbreaking artificial intelligence technology that could transform how we interact with digital systems.',
                  author: { name: 'Tech Reporter', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T08:00:00Z',
                  readingTime: 4
                },
                {
                  id: 'news-8',
                  title: 'Global Climate Summit Reaches Historic Agreement',
                  excerpt: 'World leaders unite on ambitious climate action plan with unprecedented commitments to renewable energy and carbon reduction.',
                  author: { name: 'Environmental Correspondent', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T06:30:00Z',
                  readingTime: 6
                },
                {
                  id: 'news-9',
                  title: 'Stock Markets Hit Record Highs Amid Economic Recovery',
                  excerpt: 'Financial markets surge as economic indicators show strong recovery momentum and investor confidence reaches new peaks.',
                  author: { name: 'Financial Analyst', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-30T05:15:00Z',
                  readingTime: 3
                },
                {
                  id: 'news-10',
                  title: 'Breakthrough Medical Treatment Shows Promising Results',
                  excerpt: 'Clinical trials reveal significant success rates for innovative treatment approach, offering new hope for patients worldwide.',
                  author: { name: 'Medical Correspondent', avatar: '/api/placeholder/40/40' },
                  publishedAt: '2025-01-29T22:45:00Z',
                  readingTime: 5
                }
              ].map((post, index) => (
                <div key={post.id} className={`flex gap-4 pb-6 ${index !== 5 ? 'border-b border-gray-200' : ''}`}>
                  {/* Featured Image */}
                  <div className="w-32 h-24 md:w-40 md:h-28 flex-shrink-0">
                    <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-sm flex items-center justify-center">
                      <span className="text-white text-xs font-medium">Breaking</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>{post.author.name}</span>
                      <span>•</span>
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{post.readingTime} min</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Next Button */}
            <div className="mt-8 text-center">
              <Link href="/posts">
                <Button variant="outline" className="px-6 py-2">
                  Load More
                </Button>
              </Link>
            </div>
          </div>

          {/* Advertisement Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-16 space-y-6">
              {/* Ad Block 1 */}
              <div className="bg-gray-100 border border-gray-200 rounded-sm p-4 text-center">
                <div className="text-xs text-gray-600 mb-2">Sponsored Content</div>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-80 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Latest Deals</span>
                </div>
                <p className="text-xs text-gray-600">
                  Discover exclusive offers and limited-time promotions.
                </p>
              </div>

              {/* Ad Block 2 */}
              <div className="bg-gray-100 border border-gray-200 rounded-sm p-4 text-center">
                <div className="text-xs text-gray-600 mb-2">Premium Service</div>
                <div className="bg-gradient-to-br from-green-500 to-teal-600 h-40 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Pro Tools</span>
                </div>
                <p className="text-xs text-gray-600">
                  Upgrade to premium for advanced features and insights.
                </p>
              </div>

              {/* Newsletter Signup in Sidebar */}
              <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Breaking News Alerts</h3>
                <p className="text-xs text-gray-600 mb-4">
                  Get instant notifications for breaking news.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-100"
                  />
                  <button className="w-full bg-blue-600 text-white text-xs py-2 rounded-sm hover:bg-red-700 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Storyline Section */}
      <section className="px-4 md:px-12 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Featured Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dive deep into compelling narratives and in-depth coverage of the stories that matter most.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Story Content - 3 columns */}
            <div className="lg:col-span-3 space-y-12">
            {[
              {
                id: 'story-1',
                title: 'The Future of Remote Work: How Companies Are Adapting to a New Reality',
                slug: 'future-remote-work-companies-adapting-new-reality',
                author: {
                  name: 'Sarah Johnson',
                  avatar: '/api/placeholder/50/50',
                  title: 'Senior Business Correspondent'
                },
                publishedAt: '2025-01-29T14:30:00Z',
                readingTime: 12,
                excerpt: `The pandemic fundamentally changed how we think about work, but what comes next? As companies navigate the post-pandemic landscape, they're discovering that remote work isn't just a temporary solution—it's a permanent shift that's reshaping entire industries.

                From Silicon Valley startups to Fortune 500 corporations, organizations are reimagining their workplace strategies. Some are embracing fully distributed teams, while others are experimenting with hybrid models that blend in-person collaboration with remote flexibility. The results are fascinating and varied.

                Our investigation reveals how this transformation is affecting everything from real estate markets to employee satisfaction, and why the companies that adapt successfully will have a significant competitive advantage in the years to come.`,
                image: 'remote-work-story',
                category: 'Business & Future of Work'
              },
              {
                id: 'story-2',
                title: 'Climate Change and Innovation: The Race to Save Our Planet Through Technology',
                slug: 'climate-change-innovation-race-save-planet-technology',
                author: {
                  name: 'Dr. Michael Chen',
                  avatar: '/api/placeholder/50/50',
                  title: 'Environmental Science Editor'
                },
                publishedAt: '2025-01-28T16:45:00Z',
                readingTime: 15,
                excerpt: `As climate change accelerates, scientists and entrepreneurs are racing against time to develop breakthrough technologies that could help reverse decades of environmental damage. From carbon capture innovations to revolutionary renewable energy solutions, the next decade will be crucial.

                We've spent months investigating the most promising climate technologies emerging from labs and startups around the world. Some solutions are surprisingly simple, while others push the boundaries of what we thought was possible. The common thread? Urgency and unprecedented collaboration across industries.

                This comprehensive report examines which technologies show the most promise, the challenges they face in scaling up, and the potential impact they could have on our planet's future. The stakes couldn't be higher, but the innovation happening right now gives us reason for hope.`,
                image: 'climate-innovation-story',
                category: 'Environment & Technology'
              },
              {
                id: 'story-3',
                title: 'The Mental Health Revolution: How Digital Therapy is Changing Lives',
                author: {
                  name: 'Dr. Emily Rodriguez',
                  avatar: '/api/placeholder/50/50',
                  title: 'Health & Wellness Reporter'
                },
                publishedAt: '2025-01-27T11:20:00Z',
                readingTime: 10,
                excerpt: `Mental health care is experiencing a digital revolution that's making therapy more accessible than ever before. Through apps, virtual reality, and AI-powered tools, millions of people are finding new ways to address anxiety, depression, and other mental health challenges.

                But does digital therapy really work? We've analyzed the latest research, interviewed leading experts, and spoken with patients who've experienced these new approaches firsthand. The results are both encouraging and complex, revealing both the tremendous potential and important limitations of digital mental health solutions.

                This in-depth exploration examines how technology is democratizing mental health care, the ethical considerations involved, and what the future holds for this rapidly evolving field.`,
                image: 'mental-health-story',
                category: 'Health & Technology'
              }
            ].map((story, index) => (
              <article key={story.id} className="bg-white rounded-sm shadow-sm border border-gray-200 overflow-hidden">
                {/* Hero Image */}
                <div className="relative h-64 md:h-80 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">Featured Story {index + 1}</span>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Category */}
                  <div className="inline-block bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full mb-4">
                    {story.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                    {story.title}
                  </h3>

                  {/* Author Info */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {story.author.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{story.author.name}</div>
                      <div className="text-xs text-gray-500">{story.author.title}</div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-xs text-gray-500">{new Date(story.publishedAt).toLocaleDateString()}</div>
                      <div className="text-xs text-gray-500">{story.readingTime} min</div>
                    </div>
                  </div>

                  {/* Quote Mark */}
                  <div className="text-4xl text-gray-300">"</div>

                  {/* Excerpt */}
                  <div className="prose prose-gray max-w-none mb-6">
                    {story.excerpt.split('\n\n').map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>

                  {/* Continue Reading Button */}
                  <div className="flex items-center justify-between">
                    <Link href={`/stories/${story.slug}`}>
                      <Button variant="primary" className="bg-blue-600 hover:bg-blue-700">
                        More
                      </Button>
                    </Link>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <button className="hover:text-blue-700 transition-colors cursor-pointer"><Share size={16} /></button>
                      <button className="hover:text-blue-700 transition-colors cursor-pointer"><Save size={16} /></button>
                      <button className="hover:text-blue-700 transition-colors cursor-pointer"><MessageSquare size={16} /></button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* View More Stories */}
            <div className="text-center mt-12">
              <Link href="/stories">
                <Button variant="outline" size="md" className="px-8 py-3">
                  Load More
                </Button>
              </Link>
            </div>
          </div>

          {/* Sidebar - 1 column */}
          <div className="lg:col-span-1">
            <div className="sticky top-16 space-y-6">
              {/* Related Stories Widget */}
              <div className="bg-white border border-gray-200 rounded-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Related Stories</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: 'The Rise of Sustainable Technology',
                      excerpt: 'How green tech is reshaping industries worldwide.',
                      readTime: 8,
                      image: 'sustainable-tech'
                    },
                    {
                      title: 'Digital Privacy in 2025',
                      excerpt: 'New regulations and what they mean for users.',
                      readTime: 6,
                      image: 'digital-privacy'
                    },
                    {
                      title: 'The Future of Education',
                      excerpt: 'Online learning platforms transform traditional education.',
                      readTime: 10,
                      image: 'future-education'
                    },
                    {
                      title: 'Workplace Evolution',
                      excerpt: 'How hybrid work models are becoming permanent.',
                      readTime: 7,
                      image: 'workplace-evolution'
                    }
                  ].map((story, index) => (
                    <div key={index} className="flex gap-3 group cursor-pointer">
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-500 rounded-sm flex-shrink-0 flex items-center justify-center">
                        <span className="text-white text-xs font-medium">Story</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                          {story.title}
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-2 mb-1">
                          {story.excerpt}
                        </p>
                        <span className="text-xs text-gray-400">{story.readTime} min read</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Author Spotlight */}
              <div className="bg-white border border-gray-200 rounded-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Author Spotlight</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Sarah Johnson',
                      title: 'Senior Business Correspondent',
                      bio: 'Award-winning journalist with 15+ years covering business and technology trends.',
                      followers: '12.5K',
                      avatar: 'sarah-johnson'
                    },
                    {
                      name: 'Dr. Michael Chen',
                      title: 'Environmental Science Editor',
                      bio: 'Leading expert in climate science and sustainable technology research.',
                      followers: '8.2K',
                      avatar: 'michael-chen'
                    }
                  ].map((author, index) => (
                    <div key={index} className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-medium">
                            {author.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900">{author.name}</h4>
                          <p className="text-xs text-gray-600">{author.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{author.followers} followers</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-700 mb-3 line-clamp-2">
                        {author.bio}
                      </p>
                      <Button size="sm" variant="outline" className="w-full text-xs py-1">
                        Follow
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Story Categories */}
              <div className="bg-white border border-gray-200 rounded-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Story Categories</h3>
                <div className="space-y-2">
                  {[
                    { name: 'Business & Finance', count: 24 },
                    { name: 'Technology & Innovation', count: 18 },
                    { name: 'Environment & Climate', count: 15 },
                    { name: 'Health & Wellness', count: 12 },
                    { name: 'Society & Culture', count: 9 },
                    { name: 'Science & Research', count: 7 }
                  ].map((category, index) => (
                    <div key={index} className="flex items-center justify-between py-1 hover:bg-gray-50 transition-colors rounded-sm px-2 -mx-2">
                      <span className="text-sm text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                        {category.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="ghost" size="sm" className="w-full text-xs text-blue-600 hover:text-blue-700">
                    View All Categories
                  </Button>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-blue-50 border border-blue-200 rounded-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Story Updates</h3>
                <p className="text-xs text-gray-600 mb-4">
                  Get notified when we publish new in-depth stories and featured content.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button size="sm" className="w-full bg-blue-600 text-white text-xs py-2 rounded-sm hover:bg-blue-700 transition-colors">
                    Subscribe to Stories
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Weekly digest of our best stories. Unsubscribe anytime.
                </p>
              </div>

              {/* Social Sharing */}
              <div className="bg-white border border-gray-200 rounded-sm p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Share Stories</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Twitter', color: 'bg-blue-500 hover:bg-blue-600' },
                    { name: 'Facebook', color: 'bg-blue-700 hover:bg-blue-800' },
                    { name: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700' },
                    { name: 'Email', color: 'bg-gray-600 hover:bg-gray-700' }
                  ].map((platform, index) => (
                    <button
                      key={index}
                      className={`${platform.color} text-white text-xs py-2 px-3 rounded-sm transition-colors flex items-center justify-center gap-1`}
                    >
                      {platform.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Advertisement Blocks */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-sm p-6 text-center">
                <div className="text-xs text-green-600 mb-2">Sponsored</div>
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 h-24 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Premium Content</span>
                </div>
                <p className="text-xs text-gray-600">
                  Unlock exclusive stories and in-depth analysis with our premium subscription.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-sm p-6 text-center">
                <div className="text-xs text-purple-600 mb-2">Featured</div>
                <div className="bg-gradient-to-br from-purple-500 to-indigo-600 h-24 rounded-sm flex items-center justify-center mb-3">
                  <span className="text-white text-sm font-medium">Story Tools</span>
                </div>
                <p className="text-xs text-gray-600">
                  Professional writing and research tools for content creators.
                </p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-4 md:px-12 py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Share Your Story?
          </h2>
          <p className="text-lg mb-8 text-blue-100">
            Join our community of writers and share your insights with the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              size="md"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;

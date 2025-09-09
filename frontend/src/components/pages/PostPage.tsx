'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Bookmark, 
  Share2, 
  MessageCircle, 
  Eye, 
  Clock, 
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  User,
  Calendar,
  Tag,
  ArrowUp,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Copy,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio: string;
  title: string;
  followers: number;
  postsCount: number;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface Tag {
  id: string;
  name: string;
  slug: string;
}

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  createdAt: string;
  likes: number;
  replies?: Comment[];
}

interface Post {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage?: string;
  author: Author;
  category: Category;
  tags: Tag[];
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

interface RelatedPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featuredImage?: string;
  author: Author;
  publishedAt: string;
  readingTime: number;
}

interface PostPageProps {
  post?: Post;
  relatedPosts?: RelatedPost[];
  comments?: Comment[];
  onLike?: (postId: string) => Promise<void>;
  onBookmark?: (postId: string) => Promise<void>;
  onComment?: (postId: string, content: string) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

const PostPage: React.FC<PostPageProps> = ({
  post,
  relatedPosts = [],
  comments = [],
  onLike,
  onBookmark,
  onComment,
  isLoading = false,
  error
}) => {
  const [isLiked, setIsLiked] = useState(post?.isLiked || false);
  const [isBookmarked, setIsBookmarked] = useState(post?.isBookmarked || false);
  const [likeCount, setLikeCount] = useState(post?.likeCount || 0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState('');
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);

  // Mock data for demonstration
  const mockPost: Post = {
    id: '1',
    title: 'The Future of Remote Work: How Technology is Reshaping the Modern Workplace',
    slug: 'future-of-remote-work-technology-reshaping-workplace',
    content: `
      <p>The landscape of work has undergone a dramatic transformation in recent years, with remote work evolving from a niche arrangement to a mainstream employment model. This shift has been accelerated by technological advances and global events that have fundamentally changed how we think about productivity, collaboration, and work-life balance.</p>

      <h2>The Technology Revolution</h2>
      <p>Modern remote work is powered by an ecosystem of sophisticated tools and platforms that enable seamless collaboration across time zones and geographical boundaries. From video conferencing solutions to project management platforms, technology has made it possible for teams to work together as effectively as if they were in the same physical space.</p>

      <blockquote>
        "The future of work is not about where you work, but how you work. Technology has given us the freedom to be productive from anywhere, and companies that embrace this flexibility will have a significant competitive advantage."
      </blockquote>

      <h2>Benefits and Challenges</h2>
      <p>Remote work offers numerous advantages for both employees and employers:</p>
      <ul>
        <li>Increased flexibility and work-life balance</li>
        <li>Access to global talent pools</li>
        <li>Reduced overhead costs for businesses</li>
        <li>Environmental benefits from reduced commuting</li>
        <li>Higher employee satisfaction and retention rates</li>
      </ul>

      <p>However, it also presents unique challenges that organizations must address:</p>
      <ul>
        <li>Maintaining team cohesion and company culture</li>
        <li>Ensuring effective communication and collaboration</li>
        <li>Managing productivity and accountability</li>
        <li>Addressing isolation and mental health concerns</li>
        <li>Cybersecurity and data protection issues</li>
      </ul>

      <h2>The Hybrid Model</h2>
      <p>Many organizations are adopting hybrid work models that combine the benefits of remote work with the advantages of in-person collaboration. This approach allows employees to work from home several days a week while maintaining regular office presence for team meetings, brainstorming sessions, and social interactions.</p>

      <h2>Looking Ahead</h2>
      <p>As we look to the future, several trends are likely to shape the evolution of remote work:</p>
      <ol>
        <li>Advanced virtual and augmented reality technologies will create more immersive remote collaboration experiences</li>
        <li>AI-powered tools will automate routine tasks and enhance productivity</li>
        <li>Flexible workspace solutions will become more sophisticated and widespread</li>
        <li>Companies will invest more heavily in employee well-being and mental health support</li>
        <li>New management practices and performance metrics will emerge to better suit remote work environments</li>
      </ol>

      <p>The future of work is being written today, and organizations that adapt quickly to these changes will be best positioned for success in the evolving business landscape.</p>
    `,
    excerpt: 'Exploring how technology is transforming the modern workplace and the rise of remote work as a permanent fixture in the business world.',
    featuredImage: 'remote-work-future',
    author: {
      id: '1',
      name: 'Sarah Johnson',
      bio: 'Sarah is a workplace innovation expert and technology journalist with over 10 years of experience covering the intersection of technology and business. She has written for major publications and speaks regularly at industry conferences.',
      title: 'Senior Technology Correspondent',
      followers: 15200,
      postsCount: 127,
      socialLinks: {
        twitter: '@sarahjtech',
        linkedin: 'sarah-johnson-tech',
        website: 'sarahjohnson.tech'
      }
    },
    category: {
      id: 'business',
      name: 'Business & Finance',
      slug: 'business'
    },
    tags: [
      { id: '1', name: 'Remote Work', slug: 'remote-work' },
      { id: '2', name: 'Technology', slug: 'technology' },
      { id: '3', name: 'Future of Work', slug: 'future-of-work' },
      { id: '4', name: 'Productivity', slug: 'productivity' }
    ],
    publishedAt: '2024-01-15T10:00:00Z',
    readingTime: 8,
    viewCount: 2847,
    likeCount: 156,
    commentCount: 23,
    isLiked: false,
    isBookmarked: false
  };

  const currentPost = post || mockPost;

  // Generate table of contents from content
  useEffect(() => {
    if (contentRef.current) {
      const headings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
      const toc: TableOfContentsItem[] = [];
      
      headings.forEach((heading, index) => {
        const id = `heading-${index}`;
        heading.id = id;
        toc.push({
          id,
          title: heading.textContent || '',
          level: parseInt(heading.tagName.charAt(1))
        });
      });
      
      setTableOfContents(toc);
    }
  }, [currentPost.content]);

  // Handle scroll events for reading progress and back to top button
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      setReadingProgress(Math.min(progress, 100));
      setShowBackToTop(scrollTop > 500);

      // Update active heading
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      let activeId = '';
      
      headings.forEach((heading) => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 100) {
          activeId = heading.id;
        }
      });
      
      setActiveHeading(activeId);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle like action
  const handleLike = async () => {
    try {
      if (onLike) {
        await onLike(currentPost.id);
      }
      setIsLiked(!isLiked);
      setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  // Handle bookmark action
  const handleBookmark = async () => {
    try {
      if (onBookmark) {
        await onBookmark(currentPost.id);
      }
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error('Failed to bookmark post:', error);
    }
  };

  // Handle comment submission
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      if (onComment) {
        await onComment(currentPost.id, commentText);
      }
      setCommentText('');
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setIsSubmittingComment(false);
    }
  };

  // Handle share actions
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = currentPost.title;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
        break;
    }
    setShowShareMenu(false);
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Post Not Found</h1>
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
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-blue-600 transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              href={`/categories/${currentPost.category.slug}`}
              className="hover:text-blue-600 transition-colors"
            >
              {currentPost.category.name}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate">
              {currentPost.title}
            </span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="bg-white rounded-sm border border-gray-200 shadow-sm overflow-hidden">
              {/* Featured Image */}
              {currentPost.featuredImage && (
                <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">Featured Image</span>
                </div>
              )}

              <div className="p-6 md:p-8">
                {/* Post Header */}
                <header className="mb-8">
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
                    {currentPost.title}
                  </h1>

                  {/* Author and Meta Information */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-medium">
                          {currentPost.author.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <Link
                          href={`/authors/${currentPost.author.id}`}
                          className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors"
                        >
                          {currentPost.author.name}
                        </Link>
                        <p className="text-xs text-gray-600">{currentPost.author.title}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(currentPost.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{currentPost.readingTime} min read</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{currentPost.viewCount.toLocaleString()} views</span>
                      </div>
                    </div>
                  </div>

                  {/* Category and Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <Link
                      href={`/categories/${currentPost.category.slug}`}
                      className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-sm hover:bg-blue-200 transition-colors"
                    >
                      {currentPost.category.name}
                    </Link>
                    {currentPost.tags.map((tag) => (
                      <Link
                        key={tag.id}
                        href={`/tags/${tag.slug}`}
                        className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-sm hover:bg-gray-200 transition-colors"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag.name}
                      </Link>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between border-t border-b border-gray-200 py-4">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={handleLike}
                        className={`flex items-center space-x-2 px-3 py-1 rounded-sm text-sm transition-colors ${
                          isLiked
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{likeCount}</span>
                      </button>

                      <button
                        onClick={handleBookmark}
                        className={`flex items-center space-x-2 px-3 py-1 rounded-sm text-sm transition-colors ${
                          isBookmarked
                            ? 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                        <span>Save</span>
                      </button>

                      <Link
                        href="#comments"
                        className="flex items-center space-x-2 px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-sm text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{currentPost.commentCount}</span>
                      </Link>
                    </div>

                    <div className="relative" ref={shareMenuRef}>
                      <button
                        onClick={() => setShowShareMenu(!showShareMenu)}
                        className="flex items-center space-x-2 px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-sm text-sm transition-colors"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>Share</span>
                      </button>

                      {showShareMenu && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-sm shadow-lg z-10">
                          <div className="py-2">
                            <button
                              onClick={() => handleShare('twitter')}
                              className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Twitter className="w-4 h-4 mr-3 text-blue-400" />
                              Share on Twitter
                            </button>
                            <button
                              onClick={() => handleShare('facebook')}
                              className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Facebook className="w-4 h-4 mr-3 text-blue-600" />
                              Share on Facebook
                            </button>
                            <button
                              onClick={() => handleShare('linkedin')}
                              className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Linkedin className="w-4 h-4 mr-3 text-blue-700" />
                              Share on LinkedIn
                            </button>
                            <button
                              onClick={() => handleShare('email')}
                              className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Mail className="w-4 h-4 mr-3 text-gray-600" />
                              Share via Email
                            </button>
                            <button
                              onClick={() => handleShare('copy')}
                              className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                              {copySuccess ? (
                                <Check className="w-4 h-4 mr-3 text-green-600" />
                              ) : (
                                <Copy className="w-4 h-4 mr-3 text-gray-600" />
                              )}
                              {copySuccess ? 'Copied!' : 'Copy Link'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </header>

                {/* Post Content */}
                <div
                  ref={contentRef}
                  className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:italic prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:my-1"
                  dangerouslySetInnerHTML={{ __html: currentPost.content }}
                />
              </div>
            </article>

            {/* Author Bio Section */}
            <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-lg font-medium">
                    {currentPost.author.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{currentPost.author.name}</h3>
                    <Button size="sm" variant="outline" className="text-xs">
                      Follow
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{currentPost.author.title}</p>
                  <p className="text-sm text-gray-700 mb-3">{currentPost.author.bio}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{currentPost.author.followers.toLocaleString()} followers</span>
                    <span>{currentPost.author.postsCount} posts</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div id="comments" className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Comments ({currentPost.commentCount})
              </h3>

              {/* Comment Form */}
              <form onSubmit={handleCommentSubmit} className="mb-8">
                <div className="mb-4">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!commentText.trim() || isSubmittingComment}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                  </Button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {comments.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No comments yet. Be the first to share your thoughts!
                  </p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-medium">
                            {comment.author.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                            <span className="text-xs text-gray-500">
                              {formatDate(comment.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-2">{comment.content}</p>
                          <div className="flex items-center space-x-4">
                            <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600">
                              <Heart className="w-3 h-3" />
                              <span>{comment.likes}</span>
                            </button>
                            <button className="text-xs text-gray-500 hover:text-blue-600">
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Navigation to Previous/Next Posts */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <div className="flex-1 bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <div className="flex items-center space-x-3">
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Previous Post</p>
                    <Link href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
                      How AI is Transforming Content Creation in 2024
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex-1 bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <div className="flex items-center justify-end space-x-3">
                  <div className="text-right">
                    <p className="text-xs text-gray-500 mb-1">Next Post</p>
                    <Link href="#" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
                      The Rise of Sustainable Business Practices
                    </Link>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Table of Contents */}
              {tableOfContents.length > 0 && (
                <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Table of Contents</h4>
                  <nav className="space-y-1">
                    {tableOfContents.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`block text-xs py-1 transition-colors ${
                          activeHeading === item.id
                            ? 'text-blue-600 font-medium'
                            : 'text-gray-600 hover:text-blue-600'
                        }`}
                        style={{ paddingLeft: `${(item.level - 1) * 12}px` }}
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* Related Posts */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Related Posts</h4>
                <div className="space-y-4">
                  {[
                    {
                      title: 'The Evolution of Digital Workspaces',
                      readingTime: 6,
                      publishedAt: '2024-01-10T10:00:00Z'
                    },
                    {
                      title: 'Building Effective Remote Teams',
                      readingTime: 5,
                      publishedAt: '2024-01-08T10:00:00Z'
                    },
                    {
                      title: 'Technology Trends Shaping 2024',
                      readingTime: 7,
                      publishedAt: '2024-01-05T10:00:00Z'
                    }
                  ].map((relatedPost, index) => (
                    <div key={index} className="group">
                      <Link href="#" className="block">
                        <h5 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                          {relatedPost.title}
                        </h5>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{relatedPost.readingTime} min read</span>
                          <span>•</span>
                          <span>{formatDate(relatedPost.publishedAt)}</span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-blue-50 border border-blue-200 rounded-sm p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Stay Updated</h4>
                <p className="text-xs text-gray-600 mb-3">
                  Get the latest posts delivered right to your inbox.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-200 flex items-center justify-center z-40"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default PostPage;

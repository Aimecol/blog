'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronRight,
  ChevronLeft,
  ArrowUp,
  Heart,
  Bookmark,
  Share2,
  MessageCircle,
  Eye,
  Clock,
  Calendar,
  User,
  Twitter,
  Facebook,
  Linkedin,
  Mail,
  Copy,
  Check,
  Quote,
  Lightbulb,
  Star,
  ThumbsUp,
  Smile
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface Author {
  id: string;
  name: string;
  avatar?: string;
  bio: string;
  title: string;
  storiesCount: number;
  followers: number;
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

interface StoryReaction {
  id: string;
  type: 'heart' | 'inspiring' | 'helpful' | 'thoughtful';
  count: number;
  userReacted?: boolean;
}

interface Story {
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
  readingTime: number;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  reactions: StoryReaction[];
  isLiked?: boolean;
  isBookmarked?: boolean;
  keyTakeaways?: string[];
  emotionalQuote?: string;
}

interface RelatedStory {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: Author;
  category: Category;
  publishedAt: string;
  readingTime: number;
}

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
}

interface StoryPageProps {
  story?: Story;
  relatedStories?: RelatedStory[];
  comments?: Comment[];
  onLike?: (storyId: string) => Promise<void>;
  onBookmark?: (storyId: string) => Promise<void>;
  onReact?: (storyId: string, reactionType: string) => Promise<void>;
  onCommentSubmit?: (storyId: string, content: string) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

const StoryPage: React.FC<StoryPageProps> = ({
  story,
  relatedStories = [],
  comments = [],
  onLike,
  onBookmark,
  onReact,
  onCommentSubmit,
  isLoading = false,
  error
}) => {
  const [isLiked, setIsLiked] = useState(story?.isLiked || false);
  const [isBookmarked, setIsBookmarked] = useState(story?.isBookmarked || false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [userReactions, setUserReactions] = useState<Record<string, boolean>>({});

  // Mock data for demonstration
  const mockStory: Story = {
    id: '1',
    title: 'My Journey from Burnout to Balance: Finding Peace in the Chaos of Modern Life',
    slug: 'journey-burnout-to-balance-finding-peace-chaos',
    content: `
      <p>Three years ago, I was living what many would consider a successful life. I had a corner office in a prestigious consulting firm, a six-figure salary, and the respect of my colleagues. But behind the polished exterior, I was drowning.</p>
      
      <p>The alarm would go off at 5:30 AM, and I'd immediately reach for my phone, scrolling through emails before my feet even hit the floor. By 6 AM, I was already mentally at work, planning my day, worrying about deadlines, and feeling the familiar knot of anxiety forming in my stomach.</p>
      
      <h2>The Breaking Point</h2>
      
      <p>It was a Tuesday in March when everything came crashing down. I was in the middle of presenting to a client when suddenly, I couldn't breathe. My heart was racing, my palms were sweating, and the room started spinning. I excused myself and rushed to the bathroom, where I had my first panic attack.</p>
      
      <blockquote>
        <p>"Sometimes you need to break down completely to build yourself back up stronger than before."</p>
      </blockquote>
      
      <p>That moment in the bathroom was my wake-up call. I realized that I had been so focused on climbing the corporate ladder that I had forgotten to live. I was successful on paper, but I was failing at life.</p>
      
      <h2>The Decision to Change</h2>
      
      <p>The next few weeks were a blur of doctor visits, therapy sessions, and difficult conversations with my family. My therapist, Dr. Sarah, helped me understand that burnout wasn't just about being tired – it was about losing touch with who I really was.</p>
      
      <p>She asked me a question that changed everything: "When was the last time you did something just because it brought you joy?"</p>
      
      <p>I sat there in silence for what felt like an eternity. I couldn't remember. Every activity in my life was either work-related or something I felt I "should" do. I had forgotten what it felt like to simply enjoy being alive.</p>
      
      <h2>Small Steps, Big Changes</h2>
      
      <p>Recovery wasn't instant. It started with small, almost insignificant changes:</p>
      
      <ul>
        <li>I started leaving my phone in another room when I slept</li>
        <li>I took a 10-minute walk every morning before checking emails</li>
        <li>I said no to one unnecessary meeting each week</li>
        <li>I rediscovered my love for cooking, something I hadn't done in years</li>
      </ul>
      
      <p>These tiny shifts created ripples. The morning walks became 20 minutes, then 30. The cooking evolved into hosting dinner parties for friends I had neglected. Saying no to one meeting gave me the confidence to say no to more.</p>
      
      <h2>Finding My True North</h2>
      
      <p>Six months into my recovery journey, I made a decision that shocked everyone, including myself. I quit my job.</p>
      
      <p>Not because I was running away, but because I was running toward something better. I had saved enough money to take a year off and figure out what I really wanted to do with my life.</p>
      
      <p>That year became the most transformative period of my life. I traveled, I volunteered, I read books that had nothing to do with business strategy. I learned to meditate, took up photography, and even tried my hand at pottery.</p>
      
      <blockquote>
        <p>"The cave you fear to enter holds the treasure you seek." - Joseph Campbell</p>
      </blockquote>
      
      <h2>The New Chapter</h2>
      
      <p>Today, I work as a freelance consultant, but on my own terms. I choose my clients, set my own hours, and most importantly, I've learned to set boundaries. I work four days a week, spend Fridays in nature, and have rediscovered the joy of being present.</p>
      
      <p>My income is lower than it was in my corporate days, but my life is infinitely richer. I sleep better, laugh more, and have deeper relationships with the people I love.</p>
      
      <p>The panic attacks are gone, replaced by a sense of calm I never thought possible. I've learned that success isn't about how much you achieve, but about how aligned your life is with your values.</p>
      
      <h2>What I've Learned</h2>
      
      <p>If you're reading this and feeling overwhelmed by your own life, know that change is possible. It doesn't have to be dramatic – sometimes the smallest shifts create the biggest transformations.</p>
      
      <p>Burnout taught me that we're not machines designed to optimize productivity. We're human beings who need rest, connection, and purpose. We need time to breathe, to think, to simply be.</p>
      
      <p>The journey from burnout to balance isn't a destination – it's an ongoing practice of choosing yourself, setting boundaries, and remembering that your worth isn't determined by your output.</p>
      
      <p>Three years later, I can honestly say that having that panic attack was one of the best things that ever happened to me. It forced me to stop, reassess, and rebuild my life from the ground up.</p>
      
      <p>And for the first time in years, I'm truly, deeply happy.</p>
    `,
    excerpt: 'A deeply personal account of how I transformed my life from overwhelming stress and burnout to finding true balance and inner peace through small, intentional changes.',
    featuredImage: 'burnout-to-balance',
    author: {
      id: '1',
      name: 'Emma Thompson',
      bio: 'Emma is a former corporate consultant turned wellness advocate and freelance writer. She shares her journey of finding balance and helps others navigate their own paths to well-being. When she\'s not writing, you can find her hiking, cooking, or practicing meditation.',
      title: 'Wellness Advocate & Writer',
      storiesCount: 12,
      followers: 2847,
      socialLinks: {
        twitter: '@emmathompson_writes',
        linkedin: 'emma-thompson-writer',
        website: 'https://emmathompson.com'
      }
    },
    category: {
      id: 'personal-stories',
      name: 'Personal Stories',
      slug: 'personal-stories'
    },
    tags: [
      { id: '1', name: 'Burnout', slug: 'burnout' },
      { id: '2', name: 'Mental Health', slug: 'mental-health' },
      { id: '3', name: 'Work-Life Balance', slug: 'work-life-balance' },
      { id: '4', name: 'Self-Care', slug: 'self-care' },
      { id: '5', name: 'Career Change', slug: 'career-change' }
    ],
    publishedAt: '2024-01-15T10:00:00Z',
    readingTime: 8,
    viewCount: 3421,
    likeCount: 287,
    commentCount: 42,
    reactions: [
      { id: '1', type: 'heart', count: 156, userReacted: false },
      { id: '2', type: 'inspiring', count: 89, userReacted: false },
      { id: '3', type: 'helpful', count: 67, userReacted: false },
      { id: '4', type: 'thoughtful', count: 34, userReacted: false }
    ],
    isLiked: false,
    isBookmarked: false,
    keyTakeaways: [
      'Burnout is about losing touch with who you really are, not just being tired',
      'Small, consistent changes can create significant life transformations',
      'Success should be measured by alignment with your values, not just achievements',
      'Setting boundaries is essential for mental health and well-being',
      'Sometimes breaking down completely is necessary to build yourself back up stronger'
    ],
    emotionalQuote: 'Sometimes you need to break down completely to build yourself back up stronger than before.'
  };

  const mockComments: Comment[] = [
    {
      id: '1',
      author: 'Sarah M.',
      content: 'Thank you for sharing this. I\'m going through something similar right now and your story gives me hope that things can get better.',
      createdAt: '2024-01-16T14:30:00Z',
      likes: 23
    },
    {
      id: '2',
      author: 'Michael R.',
      content: 'This resonates so deeply with me. I had my own wake-up call last year and made similar changes. It\'s amazing how much better life can be when you prioritize your well-being.',
      createdAt: '2024-01-16T16:45:00Z',
      likes: 18
    },
    {
      id: '3',
      author: 'Lisa K.',
      content: 'Your courage to quit your job and rebuild your life is inspiring. I\'m still working up the courage to make my own changes, but stories like yours help me believe it\'s possible.',
      createdAt: '2024-01-17T09:15:00Z',
      likes: 31
    }
  ];

  const currentStory = story || mockStory;
  const currentComments = comments.length > 0 ? comments : mockComments;

  // Handle scroll for reading progress and back to top
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      setReadingProgress(Math.min(scrollPercent, 100));
      setShowBackToTop(scrollTop > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle like
  const handleLike = async () => {
    try {
      if (onLike) {
        await onLike(currentStory.id);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Failed to like story:', error);
    }
  };

  // Handle bookmark
  const handleBookmark = async () => {
    try {
      if (onBookmark) {
        await onBookmark(currentStory.id);
      }
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error('Failed to bookmark story:', error);
    }
  };

  // Handle reactions
  const handleReaction = async (reactionType: string) => {
    try {
      if (onReact) {
        await onReact(currentStory.id, reactionType);
      }
      setUserReactions(prev => ({
        ...prev,
        [reactionType]: !prev[reactionType]
      }));
    } catch (error) {
      console.error('Failed to react to story:', error);
    }
  };

  // Handle share actions
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = currentStory.title;
    const text = `I just read this inspiring story: "${title}"`;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
        break;
    }
    setShowShareMenu(false);
  };

  // Handle comment submission
  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmittingComment(true);
    try {
      if (onCommentSubmit) {
        await onCommentSubmit(currentStory.id, commentText);
      }
      setCommentText('');
    } catch (error) {
      console.error('Failed to submit comment:', error);
    } finally {
      setIsSubmittingComment(false);
    }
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

  // Get reaction icon
  const getReactionIcon = (type: string) => {
    switch (type) {
      case 'heart': return Heart;
      case 'inspiring': return Star;
      case 'helpful': return ThumbsUp;
      case 'thoughtful': return Lightbulb;
      default: return Heart;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading story...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Story Not Found</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/stories">
            <Button variant="primary">Back to Stories</Button>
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
          className="h-full bg-green-600 transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            <Link href="/" className="hover:text-green-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/stories" className="hover:text-green-600 transition-colors">
              Stories
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate">
              {currentStory.title}
            </span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="bg-white rounded-sm border border-gray-200 shadow-sm overflow-hidden">
              {/* Featured Image */}
              {currentStory.featuredImage && (
                <div className="aspect-video bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">Story Image</span>
                </div>
              )}

              <div className="p-6 md:p-8">
                {/* Story Header */}
                <header className="mb-8">
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <Link
                      href={`/stories/categories/${currentStory.category.slug}`}
                      className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-sm hover:bg-green-200 transition-colors"
                    >
                      {currentStory.category.name}
                    </Link>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={handleLike}
                        className={`flex items-center space-x-1 px-3 py-2 rounded-sm text-sm transition-colors ${
                          isLiked
                            ? 'bg-red-100 text-red-600 hover:bg-red-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                        <span>{currentStory.likeCount}</span>
                      </button>

                      <button
                        onClick={handleBookmark}
                        className={`p-2 rounded-sm transition-colors ${
                          isBookmarked
                            ? 'bg-green-100 text-green-600 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>

                      <div className="relative">
                        <button
                          onClick={() => setShowShareMenu(!showShareMenu)}
                          className="p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-sm transition-colors"
                        >
                          <Share2 className="w-4 h-4" />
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
                  </div>

                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
                    {currentStory.title}
                  </h1>

                  {/* Author and Meta Information */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-medium">
                          {currentStory.author.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-900">{currentStory.author.name}</span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-600">{currentStory.author.title}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(currentStory.publishedAt)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{currentStory.readingTime} min read</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-3 h-3" />
                            <span>{currentStory.viewCount.toLocaleString()} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Story Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    {currentStory.tags.map((tag) => (
                      <Link
                        key={tag.id}
                        href={`/stories/tags/${tag.slug}`}
                        className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-sm hover:bg-gray-200 transition-colors"
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>

                  {/* Emotional Quote */}
                  {currentStory.emotionalQuote && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                      <div className="flex items-start space-x-3">
                        <Quote className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                        <p className="text-green-800 font-medium italic">
                          {currentStory.emotionalQuote}
                        </p>
                      </div>
                    </div>
                  )}
                </header>

                {/* Story Content */}
                <div className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-green-600 prose-a:no-underline hover:prose-a:underline prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:my-1 prose-blockquote:border-green-500 prose-blockquote:bg-green-50 prose-blockquote:text-green-800 mb-8">
                  <div dangerouslySetInnerHTML={{ __html: currentStory.content }} />
                </div>

                {/* Key Takeaways */}
                {currentStory.keyTakeaways && currentStory.keyTakeaways.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-sm p-6 mb-8">
                    <div className="flex items-center mb-4">
                      <Lightbulb className="w-5 h-5 text-blue-600 mr-2" />
                      <h3 className="text-lg font-semibold text-blue-900">Key Takeaways</h3>
                    </div>
                    <ul className="space-y-2">
                      {currentStory.keyTakeaways.map((takeaway, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-blue-800">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Story Reactions */}
                <div className="border-t border-gray-200 pt-6 mb-8">
                  <h4 className="text-sm font-medium text-gray-900 mb-4">How did this story make you feel?</h4>
                  <div className="flex items-center space-x-4">
                    {currentStory.reactions.map((reaction) => {
                      const IconComponent = getReactionIcon(reaction.type);
                      const isUserReacted = userReactions[reaction.type];

                      return (
                        <button
                          key={reaction.id}
                          onClick={() => handleReaction(reaction.type)}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-sm text-sm transition-colors ${
                            isUserReacted
                              ? 'bg-green-100 text-green-700 border border-green-300'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <IconComponent className={`w-4 h-4 ${isUserReacted ? 'fill-current' : ''}`} />
                          <span className="capitalize">{reaction.type}</span>
                          <span className="text-xs">({reaction.count})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>

            {/* Author Bio Section */}
            <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-lg font-medium">
                    {currentStory.author.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{currentStory.author.name}</h3>
                    <Button size="sm" variant="outline" className="text-xs">
                      Follow
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{currentStory.author.title}</p>
                  <p className="text-sm text-gray-700 mb-3">{currentStory.author.bio}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{currentStory.author.followers.toLocaleString()} followers</span>
                    <span>{currentStory.author.storiesCount} stories</span>
                  </div>

                  {/* Author Social Links */}
                  {currentStory.author.socialLinks && (
                    <div className="flex items-center space-x-3 mt-3">
                      {currentStory.author.socialLinks.twitter && (
                        <a
                          href={`https://twitter.com/${currentStory.author.socialLinks.twitter.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-blue-500 transition-colors"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                      )}
                      {currentStory.author.socialLinks.linkedin && (
                        <a
                          href={`https://linkedin.com/in/${currentStory.author.socialLinks.linkedin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-blue-700 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {currentStory.author.socialLinks.website && (
                        <a
                          href={currentStory.author.socialLinks.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-green-600 transition-colors"
                        >
                          <span className="text-xs">Website</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Comments Section */}
            <div id="comments" className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Comments ({currentStory.commentCount})
              </h3>

              {/* Comment Form */}
              <form onSubmit={handleCommentSubmit} className="mb-8">
                <div className="mb-4">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts about this story..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!commentText.trim() || isSubmittingComment}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    {isSubmittingComment ? 'Posting...' : 'Post Comment'}
                  </Button>
                </div>
              </form>

              {/* Comments List */}
              <div className="space-y-6">
                {currentComments.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No comments yet. Be the first to share your thoughts!
                  </p>
                ) : (
                  currentComments.map((comment) => (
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
                            <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-green-600">
                              <Heart className="w-3 h-3" />
                              <span>{comment.likes}</span>
                            </button>
                            <button className="text-xs text-gray-500 hover:text-green-600">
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

            {/* Navigation to Previous/Next Stories */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <div className="flex-1 bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <div className="flex items-center space-x-3">
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Previous Story</p>
                    <Link href="#" className="text-sm font-medium text-gray-900 hover:text-green-600 transition-colors line-clamp-2">
                      Learning to Love Again After Heartbreak
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex-1 bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <div className="flex items-center justify-end space-x-3">
                  <div className="text-right">
                    <p className="text-xs text-gray-500 mb-1">Next Story</p>
                    <Link href="#" className="text-sm font-medium text-gray-900 hover:text-green-600 transition-colors line-clamp-2">
                      My 365-Day Challenge: A Year of Daily Meditation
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
              {/* Story Summary Card */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Story Summary</h4>
                <p className="text-sm text-gray-600 mb-4">{currentStory.excerpt}</p>
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center justify-between">
                    <span>Reading time:</span>
                    <span>{currentStory.readingTime} minutes</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Views:</span>
                    <span>{currentStory.viewCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Likes:</span>
                    <span>{currentStory.likeCount}</span>
                  </div>
                </div>
              </div>

              {/* Related Stories */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Related Stories</h4>
                <div className="space-y-4">
                  {[
                    {
                      title: 'How I Built a Million-Dollar Business from My Garage',
                      author: 'Marcus Williams',
                      readingTime: 5,
                      category: 'Success Stories'
                    },
                    {
                      title: 'Overcoming Fear: My Solo Adventure Across Europe',
                      author: 'Sofia Rodriguez',
                      readingTime: 9,
                      category: 'Adventures'
                    },
                    {
                      title: 'The Art of Letting Go: Lessons from Loss',
                      author: 'James Chen',
                      readingTime: 6,
                      category: 'Life Lessons'
                    }
                  ].map((relatedStory, index) => (
                    <div key={index} className="group">
                      <Link href="#" className="block">
                        <h5 className="text-sm font-medium text-gray-900 group-hover:text-green-600 transition-colors line-clamp-2 mb-1">
                          {relatedStory.title}
                        </h5>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>by {relatedStory.author}</span>
                          <span>{relatedStory.readingTime} min</span>
                        </div>
                        <div className="text-xs text-green-600 mt-1">{relatedStory.category}</div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-green-50 border border-green-200 rounded-sm p-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-2">Get More Stories</h4>
                <p className="text-xs text-gray-600 mb-3">
                  Subscribe to receive inspiring stories delivered to your inbox.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white text-xs">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Back to Stories */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-4 text-center">
                <Link href="/stories">
                  <Button variant="outline" size="sm" className="w-full text-green-600 border-green-300 hover:bg-green-50">
                    ← Back to All Stories
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg transition-all duration-200 flex items-center justify-center z-40"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default StoryPage;

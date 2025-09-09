'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  DollarSign,
  Share2,
  Bookmark,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  User,
  Mail,
  Phone,
  Globe,
  Twitter,
  Facebook,
  Linkedin,
  Copy,
  Check,
  AlertCircle,
  CheckCircle,
  XCircle,
  Timer,
  Download,
  QrCode
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface Organizer {
  id: string;
  name: string;
  avatar?: string;
  bio: string;
  title: string;
  email: string;
  phone?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
  };
}

interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  accessibility?: string[];
  parking?: string;
  transportation?: string;
}

interface Speaker {
  id: string;
  name: string;
  avatar?: string;
  title: string;
  company: string;
  bio: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
  };
}

interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  description: string;
  speaker?: Speaker;
  duration: number;
}

interface TicketTier {
  id: string;
  name: string;
  price: number;
  description: string;
  available: number;
  total: number;
  features: string[];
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

interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  featuredImage?: string;
  organizer: Organizer;
  venue?: Venue;
  virtualLink?: string;
  category: Category;
  tags: Tag[];
  startDate: string;
  endDate: string;
  duration: number;
  capacity: number;
  registeredCount: number;
  ticketTiers?: TicketTier[];
  schedule?: ScheduleItem[];
  speakers?: Speaker[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  registrationOpen: boolean;
  registrationDeadline?: string;
  isVirtual: boolean;
  isFree: boolean;
  requirements?: string[];
  whatToExpect?: string[];
  isBookmarked?: boolean;
  isRegistered?: boolean;
}

interface RelatedEvent {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  featuredImage?: string;
  startDate: string;
  venue?: Venue;
  isFree: boolean;
  registeredCount: number;
  capacity: number;
}

interface EventPageProps {
  event?: Event;
  relatedEvents?: RelatedEvent[];
  onRegister?: (eventId: string) => Promise<void>;
  onBookmark?: (eventId: string) => Promise<void>;
  onAddToCalendar?: (eventId: string, provider: string) => void;
  isLoading?: boolean;
  error?: string;
}

const EventPage: React.FC<EventPageProps> = ({
  event,
  relatedEvents = [],
  onRegister,
  onBookmark,
  onAddToCalendar,
  isLoading = false,
  error
}) => {
  const [isBookmarked, setIsBookmarked] = useState(event?.isBookmarked || false);
  const [isRegistered, setIsRegistered] = useState(event?.isRegistered || false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  // Mock data for demonstration
  const mockEvent: Event = {
    id: '1',
    title: 'Future of Web Development: AI, Performance, and User Experience',
    slug: 'future-web-development-ai-performance-ux',
    description: `
      <p>Join us for an exciting exploration of the future of web development, where artificial intelligence meets cutting-edge performance optimization and exceptional user experience design.</p>
      
      <h2>What You'll Learn</h2>
      <p>This comprehensive workshop will cover the latest trends and technologies shaping the web development landscape:</p>
      <ul>
        <li>AI-powered development tools and code generation</li>
        <li>Advanced performance optimization techniques</li>
        <li>Modern UX/UI design principles</li>
        <li>Accessibility best practices</li>
        <li>Progressive Web App development</li>
        <li>Server-side rendering and static site generation</li>
      </ul>
      
      <h2>Who Should Attend</h2>
      <p>This event is perfect for:</p>
      <ul>
        <li>Frontend and full-stack developers</li>
        <li>UX/UI designers</li>
        <li>Product managers</li>
        <li>Tech leads and engineering managers</li>
        <li>Anyone interested in modern web technologies</li>
      </ul>
      
      <h2>What's Included</h2>
      <p>Your registration includes:</p>
      <ul>
        <li>Full-day workshop with hands-on exercises</li>
        <li>Lunch and refreshments</li>
        <li>Workshop materials and code samples</li>
        <li>Certificate of completion</li>
        <li>Networking opportunities</li>
        <li>Access to exclusive online resources</li>
      </ul>
    `,
    shortDescription: 'Explore the future of web development with AI-powered tools, performance optimization, and modern UX design in this comprehensive full-day workshop.',
    featuredImage: 'web-dev-future',
    organizer: {
      id: '1',
      name: 'TechForward Conference',
      bio: 'TechForward is a leading technology conference organizer focused on bringing cutting-edge insights and networking opportunities to developers, designers, and tech professionals.',
      title: 'Technology Conference Organizer',
      email: 'info@techforward.com',
      phone: '+1 (555) 123-4567',
      website: 'https://techforward.com',
      socialLinks: {
        twitter: '@techforward',
        linkedin: 'techforward-conference'
      }
    },
    venue: {
      id: '1',
      name: 'Innovation Hub Convention Center',
      address: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA',
      coordinates: {
        lat: 37.7749,
        lng: -122.4194
      },
      accessibility: ['Wheelchair accessible', 'Hearing loop available', 'Sign language interpreters on request'],
      parking: 'Paid parking available on-site ($15/day) and nearby street parking',
      transportation: 'Accessible via BART (Montgomery Station - 5 min walk), Bus lines 1, 12, 30, 45'
    },
    category: {
      id: 'technology',
      name: 'Technology',
      slug: 'technology'
    },
    tags: [
      { id: '1', name: 'Web Development', slug: 'web-development' },
      { id: '2', name: 'AI', slug: 'ai' },
      { id: '3', name: 'Performance', slug: 'performance' },
      { id: '4', name: 'UX Design', slug: 'ux-design' }
    ],
    startDate: '2024-03-15T09:00:00Z',
    endDate: '2024-03-15T17:00:00Z',
    duration: 480, // 8 hours in minutes
    capacity: 150,
    registeredCount: 127,
    status: 'upcoming',
    registrationOpen: true,
    registrationDeadline: '2024-03-10T23:59:59Z',
    isVirtual: false,
    isFree: false,
    isBookmarked: false,
    isRegistered: false,
    requirements: [
      'Laptop with modern web browser',
      'Basic knowledge of HTML, CSS, and JavaScript',
      'Code editor (VS Code recommended)',
      'Node.js installed (v16 or higher)'
    ],
    whatToExpect: [
      'Interactive workshops and hands-on coding',
      'Networking with industry professionals',
      'Q&A sessions with expert speakers',
      'Real-world project examples',
      'Take-home resources and code samples'
    ],
    ticketTiers: [
      {
        id: '1',
        name: 'Early Bird',
        price: 149,
        description: 'Limited time offer - save $50!',
        available: 0,
        total: 50,
        features: ['Full workshop access', 'Lunch included', 'Workshop materials', 'Certificate']
      },
      {
        id: '2',
        name: 'Regular',
        price: 199,
        description: 'Standard registration',
        available: 23,
        total: 75,
        features: ['Full workshop access', 'Lunch included', 'Workshop materials', 'Certificate']
      },
      {
        id: '3',
        name: 'Premium',
        price: 299,
        description: 'Includes exclusive networking session',
        available: 15,
        total: 25,
        features: ['Full workshop access', 'Lunch included', 'Workshop materials', 'Certificate', 'VIP networking session', 'One-on-one mentor time']
      }
    ],
    speakers: [
      {
        id: '1',
        name: 'Sarah Chen',
        title: 'Senior Frontend Engineer',
        company: 'Google',
        bio: 'Sarah is a senior frontend engineer at Google with 8+ years of experience in web development. She specializes in performance optimization and has contributed to several open-source projects.',
        socialLinks: {
          twitter: '@sarahchen_dev',
          linkedin: 'sarah-chen-dev'
        }
      },
      {
        id: '2',
        name: 'Marcus Rodriguez',
        title: 'UX Design Lead',
        company: 'Airbnb',
        bio: 'Marcus leads the UX design team at Airbnb, focusing on creating intuitive and accessible user experiences. He has been featured in Design Weekly and UX Magazine.',
        socialLinks: {
          twitter: '@marcusux',
          linkedin: 'marcus-rodriguez-ux'
        }
      }
    ],
    schedule: [
      {
        id: '1',
        time: '09:00',
        title: 'Registration & Welcome Coffee',
        description: 'Check-in, networking, and light breakfast',
        duration: 60
      },
      {
        id: '2',
        time: '10:00',
        title: 'Keynote: The Future of Web Development',
        description: 'Overview of emerging trends and technologies',
        duration: 60
      },
      {
        id: '3',
        time: '11:15',
        title: 'Workshop: AI-Powered Development Tools',
        description: 'Hands-on session with GitHub Copilot and other AI tools',
        duration: 105
      },
      {
        id: '4',
        time: '13:00',
        title: 'Lunch & Networking',
        description: 'Catered lunch with networking opportunities',
        duration: 60
      },
      {
        id: '5',
        time: '14:00',
        title: 'Performance Optimization Masterclass',
        description: 'Advanced techniques for web performance',
        duration: 90
      },
      {
        id: '6',
        time: '15:30',
        title: 'Modern UX Design Principles',
        description: 'Creating exceptional user experiences',
        duration: 90
      },
      {
        id: '7',
        time: '17:00',
        title: 'Closing & Q&A',
        description: 'Final thoughts and open discussion',
        duration: 30
      }
    ]
  };

  const currentEvent = event || mockEvent;

  // Countdown timer effect
  useEffect(() => {
    if (currentEvent.status === 'upcoming') {
      const updateCountdown = () => {
        const now = new Date().getTime();
        const eventTime = new Date(currentEvent.startDate).getTime();
        const difference = eventTime - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeLeft({ days, hours, minutes, seconds });
        } else {
          setTimeLeft(null);
        }
      };

      updateCountdown();
      const interval = setInterval(updateCountdown, 1000);

      return () => clearInterval(interval);
    }
  }, [currentEvent.startDate, currentEvent.status]);

  // Handle registration
  const handleRegister = async () => {
    try {
      if (onRegister) {
        await onRegister(currentEvent.id);
      }
      setIsRegistered(true);
    } catch (error) {
      console.error('Failed to register for event:', error);
    }
  };

  // Handle bookmark
  const handleBookmark = async () => {
    try {
      if (onBookmark) {
        await onBookmark(currentEvent.id);
      }
      setIsBookmarked(!isBookmarked);
    } catch (error) {
      console.error('Failed to bookmark event:', error);
    }
  };

  // Handle share actions
  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = currentEvent.title;
    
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

  // Handle add to calendar
  const handleAddToCalendar = (provider: string) => {
    if (onAddToCalendar) {
      onAddToCalendar(currentEvent.id, provider);
    }
  };

  // Format date and time
  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  // Get status color and icon
  const getStatusDisplay = (status: Event['status']) => {
    switch (status) {
      case 'upcoming':
        return { color: 'text-blue-600 bg-blue-100', icon: Clock, text: 'Upcoming' };
      case 'ongoing':
        return { color: 'text-green-600 bg-green-100', icon: CheckCircle, text: 'Live Now' };
      case 'completed':
        return { color: 'text-gray-600 bg-gray-100', icon: CheckCircle, text: 'Completed' };
      case 'cancelled':
        return { color: 'text-red-600 bg-red-100', icon: XCircle, text: 'Cancelled' };
      default:
        return { color: 'text-gray-600 bg-gray-100', icon: Clock, text: 'Unknown' };
    }
  };

  const statusDisplay = getStatusDisplay(currentEvent.status);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Event Not Found</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/events">
            <Button variant="primary">Back to Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <nav className="mb-6">
          <div className="flex items-center text-sm text-gray-600 space-x-2">
            <Link href="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/events" className="hover:text-blue-600 transition-colors">
              Events
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium truncate">
              {currentEvent.title}
            </span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="bg-white rounded-sm border border-gray-200 shadow-sm overflow-hidden">
              {/* Featured Image */}
              {currentEvent.featuredImage && (
                <div className="aspect-video bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white text-lg font-medium">Event Image</span>
                </div>
              )}

              <div className="p-6 md:p-8">
                {/* Event Header */}
                <header className="mb-8">
                  {/* Status Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`inline-flex items-center px-3 py-1 rounded-sm text-sm font-medium ${statusDisplay.color}`}>
                      <statusDisplay.icon className="w-4 h-4 mr-2" />
                      {statusDisplay.text}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={handleBookmark}
                        className={`p-2 rounded-sm transition-colors ${
                          isBookmarked
                            ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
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
                    {currentEvent.title}
                  </h1>

                  <p className="text-lg text-gray-600 mb-6">
                    {currentEvent.shortDescription}
                  </p>

                  {/* Event Meta Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-700">
                        <Calendar className="w-4 h-4 mr-3 text-gray-500" />
                        <div>
                          <div className="font-medium">{formatDateTime(currentEvent.startDate)}</div>
                          {currentEvent.endDate !== currentEvent.startDate && (
                            <div className="text-gray-500">to {formatTime(currentEvent.endDate)}</div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center text-sm text-gray-700">
                        <Clock className="w-4 h-4 mr-3 text-gray-500" />
                        <span>{Math.floor(currentEvent.duration / 60)} hours {currentEvent.duration % 60} minutes</span>
                      </div>

                      {currentEvent.venue && (
                        <div className="flex items-start text-sm text-gray-700">
                          <MapPin className="w-4 h-4 mr-3 text-gray-500 mt-0.5" />
                          <div>
                            <div className="font-medium">{currentEvent.venue.name}</div>
                            <div className="text-gray-500">
                              {currentEvent.venue.address}, {currentEvent.venue.city}, {currentEvent.venue.state}
                            </div>
                          </div>
                        </div>
                      )}

                      {currentEvent.virtualLink && (
                        <div className="flex items-center text-sm text-gray-700">
                          <Globe className="w-4 h-4 mr-3 text-gray-500" />
                          <span>Virtual Event</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-700">
                        <Users className="w-4 h-4 mr-3 text-gray-500" />
                        <span>{currentEvent.registeredCount} / {currentEvent.capacity} registered</span>
                      </div>

                      <div className="flex items-center text-sm text-gray-700">
                        <User className="w-4 h-4 mr-3 text-gray-500" />
                        <div>
                          <div className="font-medium">{currentEvent.organizer.name}</div>
                          <div className="text-gray-500">{currentEvent.organizer.title}</div>
                        </div>
                      </div>

                      {!currentEvent.isFree && currentEvent.ticketTiers && (
                        <div className="flex items-center text-sm text-gray-700">
                          <DollarSign className="w-4 h-4 mr-3 text-gray-500" />
                          <span>
                            From ${Math.min(...currentEvent.ticketTiers.map(t => t.price))}
                          </span>
                        </div>
                      )}

                      {currentEvent.isFree && (
                        <div className="flex items-center text-sm text-gray-700">
                          <DollarSign className="w-4 h-4 mr-3 text-gray-500" />
                          <span className="font-medium text-green-600">Free Event</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Category and Tags */}
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    <Link
                      href={`/events/categories/${currentEvent.category.slug}`}
                      className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-sm hover:bg-purple-200 transition-colors"
                    >
                      {currentEvent.category.name}
                    </Link>
                    {currentEvent.tags.map((tag) => (
                      <Link
                        key={tag.id}
                        href={`/events/tags/${tag.slug}`}
                        className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-sm hover:bg-gray-200 transition-colors"
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>

                  {/* Countdown Timer */}
                  {timeLeft && currentEvent.status === 'upcoming' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 mb-6">
                      <div className="flex items-center mb-2">
                        <Timer className="w-4 h-4 mr-2 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900">Event starts in:</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-white rounded-sm p-2">
                          <div className="text-lg font-bold text-blue-600">{timeLeft.days}</div>
                          <div className="text-xs text-gray-600">Days</div>
                        </div>
                        <div className="bg-white rounded-sm p-2">
                          <div className="text-lg font-bold text-blue-600">{timeLeft.hours}</div>
                          <div className="text-xs text-gray-600">Hours</div>
                        </div>
                        <div className="bg-white rounded-sm p-2">
                          <div className="text-lg font-bold text-blue-600">{timeLeft.minutes}</div>
                          <div className="text-xs text-gray-600">Minutes</div>
                        </div>
                        <div className="bg-white rounded-sm p-2">
                          <div className="text-lg font-bold text-blue-600">{timeLeft.seconds}</div>
                          <div className="text-xs text-gray-600">Seconds</div>
                        </div>
                      </div>
                    </div>
                  )}
                </header>

                {/* Event Description */}
                <div className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:my-1 mb-8">
                  <div dangerouslySetInnerHTML={{ __html: currentEvent.description }} />
                </div>
              </div>
            </article>

            {/* Event Schedule */}
            {currentEvent.schedule && currentEvent.schedule.length > 0 && (
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Event Schedule</h3>
                <div className="space-y-4">
                  {currentEvent.schedule.map((item) => (
                    <div key={item.id} className="flex items-start space-x-4 pb-4 border-b border-gray-200 last:border-b-0">
                      <div className="flex-shrink-0 w-16 text-sm font-medium text-gray-900">
                        {item.time}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>{item.duration} minutes</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Speakers */}
            {currentEvent.speakers && currentEvent.speakers.length > 0 && (
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Featured Speakers</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentEvent.speakers.map((speaker) => (
                    <div key={speaker.id} className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-medium">
                          {speaker.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-900">{speaker.name}</h4>
                        <p className="text-sm text-gray-600 mb-1">{speaker.title}</p>
                        <p className="text-sm text-blue-600 mb-2">{speaker.company}</p>
                        <p className="text-sm text-gray-700 line-clamp-3">{speaker.bio}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Venue Information */}
            {currentEvent.venue && (
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Venue Information</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">{currentEvent.venue.name}</h4>
                    <p className="text-sm text-gray-600">
                      {currentEvent.venue.address}<br />
                      {currentEvent.venue.city}, {currentEvent.venue.state} {currentEvent.venue.zipCode}
                    </p>
                  </div>

                  {currentEvent.venue.accessibility && currentEvent.venue.accessibility.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Accessibility</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {currentEvent.venue.accessibility.map((item, index) => (
                          <li key={index} className="flex items-center">
                            <CheckCircle className="w-3 h-3 mr-2 text-green-600" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentEvent.venue.parking && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Parking</h4>
                      <p className="text-sm text-gray-600">{currentEvent.venue.parking}</p>
                    </div>
                  )}

                  {currentEvent.venue.transportation && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Transportation</h4>
                      <p className="text-sm text-gray-600">{currentEvent.venue.transportation}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-6">
              {/* Registration Card */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6">
                <div className="text-center mb-4">
                  {currentEvent.isFree ? (
                    <div className="text-2xl font-bold text-green-600 mb-2">Free Event</div>
                  ) : currentEvent.ticketTiers && (
                    <div className="text-2xl font-bold text-gray-900 mb-2">
                      From ${Math.min(...currentEvent.ticketTiers.map(t => t.price))}
                    </div>
                  )}

                  <div className="text-sm text-gray-600 mb-4">
                    {currentEvent.capacity - currentEvent.registeredCount} spots remaining
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(currentEvent.registeredCount / currentEvent.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                {currentEvent.status === 'upcoming' && currentEvent.registrationOpen ? (
                  <Button
                    onClick={handleRegister}
                    disabled={isRegistered || currentEvent.registeredCount >= currentEvent.capacity}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-4"
                  >
                    {isRegistered ? 'Registered' :
                     currentEvent.registeredCount >= currentEvent.capacity ? 'Event Full' :
                     'Register Now'}
                  </Button>
                ) : (
                  <Button disabled className="w-full mb-4">
                    {currentEvent.status === 'completed' ? 'Event Completed' :
                     currentEvent.status === 'cancelled' ? 'Event Cancelled' :
                     'Registration Closed'}
                  </Button>
                )}

                {/* Add to Calendar */}
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Add to Calendar</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleAddToCalendar('google')}
                      className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-sm text-sm hover:bg-gray-50 transition-colors"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Google Calendar
                    </button>
                    <button
                      onClick={() => handleAddToCalendar('outlook')}
                      className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-sm text-sm hover:bg-gray-50 transition-colors"
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Outlook
                    </button>
                    <button
                      onClick={() => handleAddToCalendar('ical')}
                      className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-sm text-sm hover:bg-gray-50 transition-colors"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download iCal
                    </button>
                  </div>
                </div>
              </div>

              {/* Organizer Information */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Event Organizer</h4>
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-medium">
                      {currentEvent.organizer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-900">{currentEvent.organizer.name}</h5>
                    <p className="text-xs text-gray-600">{currentEvent.organizer.title}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-4">{currentEvent.organizer.bio}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <a href={`mailto:${currentEvent.organizer.email}`} className="hover:text-blue-600">
                      {currentEvent.organizer.email}
                    </a>
                  </div>
                  {currentEvent.organizer.phone && (
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <a href={`tel:${currentEvent.organizer.phone}`} className="hover:text-blue-600">
                        {currentEvent.organizer.phone}
                      </a>
                    </div>
                  )}
                  {currentEvent.organizer.website && (
                    <div className="flex items-center text-gray-600">
                      <Globe className="w-4 h-4 mr-2" />
                      <a href={currentEvent.organizer.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                        Visit Website
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Related Events */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Related Events</h4>
                <div className="space-y-4">
                  {[
                    {
                      title: 'Advanced React Patterns Workshop',
                      date: '2024-03-22T14:00:00Z',
                      location: 'Virtual Event',
                      price: 'Free'
                    },
                    {
                      title: 'UX Design Masterclass',
                      date: '2024-03-28T10:00:00Z',
                      location: 'Design Hub SF',
                      price: '$99'
                    },
                    {
                      title: 'AI in Web Development',
                      date: '2024-04-05T13:00:00Z',
                      location: 'Tech Center',
                      price: '$149'
                    }
                  ].map((relatedEvent, index) => (
                    <div key={index} className="group cursor-pointer">
                      <h5 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                        {relatedEvent.title}
                      </h5>
                      <div className="text-xs text-gray-500 space-y-1">
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          <span>{formatDateTime(relatedEvent.date)}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          <span>{relatedEvent.location}</span>
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="w-3 h-3 mr-1" />
                          <span>{relatedEvent.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event QR Code */}
              <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-6 text-center">
                <h4 className="text-sm font-semibold text-gray-900 mb-4">Share Event</h4>
                <div className="w-24 h-24 bg-gray-200 rounded-sm mx-auto mb-4 flex items-center justify-center">
                  <QrCode className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-xs text-gray-600">
                  Scan to share this event
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPage;

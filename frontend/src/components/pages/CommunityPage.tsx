'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ChevronRight, 
  Users, 
  MessageCircle, 
  Calendar, 
  Award,
  Heart,
  Shield,
  BookOpen,
  Zap,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface CommunityGuideline {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface FeaturedMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  contributions: string;
  joinedDate: string;
  postsCount: number;
  likesReceived: number;
}

interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'workshop' | 'discussion' | 'challenge' | 'meetup';
  participants: number;
}

const CommunityPage: React.FC = () => {
  // Community guidelines data
  const guidelines: CommunityGuideline[] = [
    {
      id: '1',
      title: 'Be Respectful',
      description: 'Treat all community members with kindness and respect. Disagreements are welcome, but personal attacks are not.',
      icon: Heart
    },
    {
      id: '2',
      title: 'Share Quality Content',
      description: 'Post meaningful, well-thought-out content that adds value to our community discussions.',
      icon: BookOpen
    },
    {
      id: '3',
      title: 'Stay On Topic',
      description: 'Keep discussions relevant to the community and the specific topic being discussed.',
      icon: Zap
    },
    {
      id: '4',
      title: 'No Spam or Self-Promotion',
      description: 'Avoid excessive self-promotion. Share your work when it adds value, but engage authentically.',
      icon: Shield
    }
  ];

  // Featured community members
  const featuredMembers: FeaturedMember[] = [
    {
      id: '1',
      name: 'Alex Thompson',
      title: 'Community Contributor',
      bio: 'Passionate writer and mentor who helps new members navigate the platform and improve their writing skills.',
      contributions: 'Mentored 50+ new writers, contributed to community guidelines',
      joinedDate: '2022-03-15',
      postsCount: 127,
      likesReceived: 2840
    },
    {
      id: '2',
      name: 'Maria Santos',
      title: 'Discussion Leader',
      bio: 'Tech industry veteran who leads engaging discussions about innovation, startups, and career development.',
      contributions: 'Hosted 25+ community discussions, featured in 15 publications',
      joinedDate: '2021-11-08',
      postsCount: 89,
      likesReceived: 3250
    },
    {
      id: '3',
      name: 'James Wilson',
      title: 'Content Creator',
      bio: 'Creative storyteller specializing in personal development and life lessons, inspiring thousands of readers.',
      contributions: 'Top contributor in Personal Stories category, 100K+ total views',
      joinedDate: '2022-01-20',
      postsCount: 156,
      likesReceived: 4120
    }
  ];

  // Upcoming community events
  const upcomingEvents: CommunityEvent[] = [
    {
      id: '1',
      title: 'Writing Workshop: Crafting Compelling Narratives',
      description: 'Learn techniques for creating engaging personal stories that resonate with readers.',
      date: '2024-02-15T18:00:00Z',
      type: 'workshop',
      participants: 45
    },
    {
      id: '2',
      title: 'Community Discussion: The Future of Remote Work',
      description: 'Join our monthly discussion about trends shaping the future of work and productivity.',
      date: '2024-02-20T19:00:00Z',
      type: 'discussion',
      participants: 78
    },
    {
      id: '3',
      title: '30-Day Writing Challenge',
      description: 'Challenge yourself to write consistently for 30 days with community support and feedback.',
      date: '2024-03-01T00:00:00Z',
      type: 'challenge',
      participants: 234
    },
    {
      id: '4',
      title: 'Virtual Meetup: Content Creators Network',
      description: 'Connect with fellow content creators, share experiences, and build lasting relationships.',
      date: '2024-02-25T17:00:00Z',
      type: 'meetup',
      participants: 67
    }
  ];

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format event date with time
  const formatEventDate = (dateString: string) => {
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

  // Get event type color
  const getEventTypeColor = (type: CommunityEvent['type']) => {
    switch (type) {
      case 'workshop': return 'bg-blue-100 text-blue-700';
      case 'discussion': return 'bg-green-100 text-green-700';
      case 'challenge': return 'bg-purple-100 text-purple-700';
      case 'meetup': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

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
            <span className="text-gray-900 font-medium">Community</span>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 md:p-12 mb-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Join Our Community
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Connect with passionate writers, share your stories, and be part of a supportive community 
              that celebrates authentic storytelling and meaningful conversations.
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">15,000+</div>
              <div className="text-sm text-gray-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">50,000+</div>
              <div className="text-sm text-gray-600">Stories Published</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">200,000+</div>
              <div className="text-sm text-gray-600">Comments & Discussions</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">100+</div>
              <div className="text-sm text-gray-600">Community Events</div>
            </div>
          </div>
        </div>

        {/* Community Guidelines */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Community Guidelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guidelines.map((guideline) => {
              const IconComponent = guideline.icon;
              return (
                <div key={guideline.id} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{guideline.title}</h3>
                    <p className="text-sm text-gray-600">{guideline.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Featured Community Members */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Featured Community Members</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredMembers.map((member) => (
              <div key={member.id} className="border border-gray-200 rounded-sm p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-blue-600">{member.title}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">{member.bio}</p>
                <p className="text-xs text-gray-600 mb-4">{member.contributions}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Joined {formatDate(member.joinedDate)}</span>
                  <div className="flex items-center space-x-3">
                    <span>{member.postsCount} posts</span>
                    <span>{member.likesReceived} likes</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Upcoming Community Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border border-gray-200 rounded-sm p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex-1">{event.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-sm ${getEventTypeColor(event.type)}`}>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">{event.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatEventDate(event.date)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-3 h-3" />
                    <span>{event.participants} participants</span>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  Join Event
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* How to Participate */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">How to Participate</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Your Stories</h3>
              <p className="text-sm text-gray-600">
                Write and publish your authentic stories, experiences, and insights to inspire and connect with others.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Engage in Discussions</h3>
              <p className="text-sm text-gray-600">
                Comment thoughtfully on stories, participate in community discussions, and build meaningful connections.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Support Others</h3>
              <p className="text-sm text-gray-600">
                Like, share, and provide constructive feedback to help fellow community members grow and improve.
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-blue-50 border border-blue-200 rounded-sm p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Stay Updated</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Get notified about upcoming community events, featured stories, and important community updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;

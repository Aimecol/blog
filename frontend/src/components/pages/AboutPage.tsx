'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Users, Target, Heart, Award, Mail, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

interface CompanyValue {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const AboutPage: React.FC = () => {
  // Team members data
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      title: 'Founder & CEO',
      bio: 'Sarah founded BlogSystem with a vision to create a platform where authentic stories and valuable insights could flourish. With 15+ years in digital media and content strategy, she leads our mission to empower writers and connect communities.',
      socialLinks: {
        linkedin: 'sarah-johnson-ceo',
        twitter: '@sarahjohnson',
        email: 'sarah@blogsystem.com'
      }
    },
    {
      id: '2',
      name: 'Michael Chen',
      title: 'Head of Technology',
      bio: 'Michael brings over 12 years of experience in building scalable web platforms. He ensures our technology infrastructure supports millions of readers while maintaining the fast, reliable experience our community expects.',
      socialLinks: {
        linkedin: 'michael-chen-tech',
        twitter: '@michaelchen_dev',
        email: 'michael@blogsystem.com'
      }
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      title: 'Community Manager',
      bio: 'Emily is passionate about building inclusive communities where every voice matters. She works closely with our writers and readers to foster meaningful connections and ensure everyone feels welcome on our platform.',
      socialLinks: {
        linkedin: 'emily-rodriguez-community',
        twitter: '@emilyrodriguez',
        email: 'emily@blogsystem.com'
      }
    },
    {
      id: '4',
      name: 'David Kim',
      title: 'Content Strategy Lead',
      bio: 'David helps shape the editorial direction of our platform, working with writers to develop compelling content that informs, inspires, and engages our global audience. His background spans journalism and digital publishing.',
      socialLinks: {
        linkedin: 'david-kim-content',
        twitter: '@davidkim_editor',
        email: 'david@blogsystem.com'
      }
    }
  ];

  // Company values data
  const companyValues: CompanyValue[] = [
    {
      id: '1',
      title: 'Authentic Storytelling',
      description: 'We believe in the power of genuine, personal narratives that connect people across different backgrounds and experiences.',
      icon: Heart
    },
    {
      id: '2',
      title: 'Community First',
      description: 'Our platform is built around fostering meaningful connections between writers and readers, creating a supportive ecosystem for all.',
      icon: Users
    },
    {
      id: '3',
      title: 'Quality Content',
      description: 'We are committed to maintaining high editorial standards while supporting diverse voices and perspectives from around the world.',
      icon: Award
    },
    {
      id: '4',
      title: 'Innovation & Growth',
      description: 'We continuously evolve our platform with cutting-edge technology to provide the best possible experience for our community.',
      icon: Target
    }
  ];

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
            <span className="text-gray-900 font-medium">About</span>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 md:p-12 mb-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About BlogSystem
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We're building the future of digital storytelling, where authentic voices meet engaged communities, 
              and every story has the power to inspire, educate, and connect people around the world.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="bg-blue-50 border border-blue-200 rounded-sm p-6 mb-12">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">Our Mission</h2>
            <p className="text-blue-800 leading-relaxed">
              To democratize storytelling by providing a platform where writers can share their authentic experiences, 
              insights, and expertise while building meaningful connections with readers who value quality content and 
              genuine human stories.
            </p>
          </div>

          {/* Company Story */}
          <div className="prose prose-sm max-w-none mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Story</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-gray-700 mb-4">
                  BlogSystem was born from a simple observation: in an age of information overload, people crave 
                  authentic, meaningful content that resonates with their experiences and aspirations. Founded in 2020 
                  by a team of passionate storytellers and technologists, we set out to create a platform that 
                  prioritizes quality over quantity.
                </p>
                <p className="text-gray-700 mb-4">
                  What started as a small community of writers sharing personal stories has grown into a thriving 
                  ecosystem of creators, thought leaders, and engaged readers from around the globe. Today, we host 
                  thousands of stories across diverse topics, from personal growth and technology to business insights 
                  and creative expression.
                </p>
              </div>
              <div>
                <p className="text-gray-700 mb-4">
                  Our platform has evolved significantly since our early days, but our core values remain unchanged: 
                  we believe in the power of authentic storytelling, the importance of community, and the potential 
                  of technology to bring people together rather than drive them apart.
                </p>
                <p className="text-gray-700 mb-4">
                  As we continue to grow, we remain committed to supporting writers at every stage of their journey, 
                  from first-time bloggers to established authors, while fostering a community where readers can 
                  discover content that truly matters to them.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Company Values */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyValues.map((value) => {
              const IconComponent = value.icon;
              return (
                <div key={value.id} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-lg font-medium">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-blue-600 mb-2">{member.title}</p>
                  <p className="text-sm text-gray-700 mb-3">{member.bio}</p>
                  {member.socialLinks && (
                    <div className="flex items-center space-x-3">
                      {member.socialLinks.linkedin && (
                        <a
                          href={`https://linkedin.com/in/${member.socialLinks.linkedin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-blue-600 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {member.socialLinks.twitter && (
                        <a
                          href={`https://twitter.com/${member.socialLinks.twitter.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-blue-400 transition-colors"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                      )}
                      {member.socialLinks.email && (
                        <a
                          href={`mailto:${member.socialLinks.email}`}
                          className="text-gray-500 hover:text-gray-700 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-blue-50 border border-blue-200 rounded-sm p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Stay Connected</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join our community and get the latest updates about new features, featured stories, and platform news 
            delivered directly to your inbox.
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

export default AboutPage;

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Cookie, Settings, Eye, BarChart, Target, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface CookieType {
  id: string;
  name: string;
  description: string;
  purpose: string;
  duration: string;
  essential: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

interface CookieCategory {
  id: string;
  title: string;
  description: string;
  cookies: CookieType[];
  enabled: boolean;
  essential: boolean;
}

const CookiePolicyPage: React.FC = () => {
  const [cookiePreferences, setCookiePreferences] = useState<Record<string, boolean>>({
    essential: true,
    analytics: true,
    marketing: false,
    preferences: true
  });

  // Cookie categories and types
  const cookieCategories: CookieCategory[] = [
    {
      id: 'essential',
      title: 'Essential Cookies',
      description: 'These cookies are necessary for the website to function and cannot be switched off.',
      essential: true,
      enabled: true,
      cookies: [
        {
          id: 'session',
          name: 'Session Cookie',
          description: 'Maintains your session while browsing the site',
          purpose: 'Authentication and security',
          duration: 'Session',
          essential: true,
          icon: Shield
        },
        {
          id: 'csrf',
          name: 'CSRF Token',
          description: 'Protects against cross-site request forgery attacks',
          purpose: 'Security',
          duration: 'Session',
          essential: true,
          icon: Shield
        }
      ]
    },
    {
      id: 'analytics',
      title: 'Analytics Cookies',
      description: 'These cookies help us understand how visitors interact with our website.',
      essential: false,
      enabled: cookiePreferences.analytics,
      cookies: [
        {
          id: 'google_analytics',
          name: 'Google Analytics',
          description: 'Tracks website usage and user behavior',
          purpose: 'Website analytics and improvement',
          duration: '2 years',
          essential: false,
          icon: BarChart
        },
        {
          id: 'hotjar',
          name: 'Hotjar',
          description: 'Records user interactions for UX analysis',
          purpose: 'User experience optimization',
          duration: '1 year',
          essential: false,
          icon: Eye
        }
      ]
    },
    {
      id: 'marketing',
      title: 'Marketing Cookies',
      description: 'These cookies are used to deliver personalized advertisements.',
      essential: false,
      enabled: cookiePreferences.marketing,
      cookies: [
        {
          id: 'facebook_pixel',
          name: 'Facebook Pixel',
          description: 'Tracks conversions from Facebook ads',
          purpose: 'Advertising and retargeting',
          duration: '90 days',
          essential: false,
          icon: Target
        },
        {
          id: 'google_ads',
          name: 'Google Ads',
          description: 'Enables personalized advertising',
          purpose: 'Targeted advertising',
          duration: '90 days',
          essential: false,
          icon: Target
        }
      ]
    },
    {
      id: 'preferences',
      title: 'Preference Cookies',
      description: 'These cookies remember your preferences and settings.',
      essential: false,
      enabled: cookiePreferences.preferences,
      cookies: [
        {
          id: 'theme',
          name: 'Theme Preference',
          description: 'Remembers your dark/light mode preference',
          purpose: 'User interface customization',
          duration: '1 year',
          essential: false,
          icon: Settings
        },
        {
          id: 'language',
          name: 'Language Preference',
          description: 'Stores your preferred language setting',
          purpose: 'Localization',
          duration: '1 year',
          essential: false,
          icon: Settings
        }
      ]
    }
  ];

  // Handle cookie preference changes
  const handlePreferenceChange = (categoryId: string, enabled: boolean) => {
    if (categoryId === 'essential') return; // Essential cookies cannot be disabled
    
    setCookiePreferences(prev => ({
      ...prev,
      [categoryId]: enabled
    }));
  };

  // Save cookie preferences
  const savePreferences = () => {
    // In a real application, this would save preferences to localStorage or send to server
    console.log('Saving cookie preferences:', cookiePreferences);
    alert('Cookie preferences saved successfully!');
  };

  // Accept all cookies
  const acceptAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: true,
      marketing: true,
      preferences: true
    });
  };

  // Reject non-essential cookies
  const rejectAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: false,
      marketing: false,
      preferences: false
    });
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
            <span className="text-gray-900 font-medium">Cookie Policy</span>
          </div>
        </nav>

        {/* Page Header */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Cookie className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cookie Policy
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Learn about how we use cookies and similar technologies to improve your experience on our website.
            </p>
          </div>

          {/* Last Updated */}
          <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 mb-8">
            <p className="text-sm text-blue-800">
              <strong>Last Updated:</strong> January 15, 2024
            </p>
          </div>

          {/* Introduction */}
          <div className="prose prose-sm max-w-none mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">What Are Cookies?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
              They are widely used to make websites work more efficiently and to provide information to website owners.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, 
              personalize content, and serve targeted advertisements. This policy explains what cookies we use, 
              why we use them, and how you can manage your cookie preferences.
            </p>
          </div>
        </div>

        {/* Cookie Categories */}
        <div className="space-y-6">
          {cookieCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-sm border border-gray-200 shadow-sm p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">{category.title}</h2>
                  <p className="text-gray-600">{category.description}</p>
                </div>
                <div className="flex items-center">
                  {category.essential ? (
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-sm">
                      Always Active
                    </span>
                  ) : (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cookiePreferences[category.id]}
                        onChange={(e) => handlePreferenceChange(category.id, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {category.cookies.map((cookie) => {
                  const IconComponent = cookie.icon;
                  return (
                    <div key={cookie.id} className="border border-gray-200 rounded-sm p-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900 mb-1">{cookie.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{cookie.description}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-700">Purpose:</span>
                              <span className="text-gray-600 ml-1">{cookie.purpose}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">Duration:</span>
                              <span className="text-gray-600 ml-1">{cookie.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Cookie Management */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Manage Your Cookie Preferences</h2>
          
          <div className="mb-6">
            <p className="text-gray-700 mb-4">
              You can control and manage cookies in various ways. Please note that removing or blocking cookies 
              may impact your user experience and parts of our website may no longer be fully accessible.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button onClick={acceptAll} className="bg-blue-600 hover:bg-blue-700 text-white">
              Accept All Cookies
            </Button>
            <Button onClick={rejectAll} variant="outline" className="border-gray-300">
              Reject Non-Essential
            </Button>
            <Button onClick={savePreferences} variant="outline" className="border-blue-300 text-blue-600">
              Save Preferences
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Browser Settings</h3>
              <p className="text-sm text-gray-700 mb-3">
                Most web browsers allow you to control cookies through their settings preferences. You can set your 
                browser to refuse cookies or delete certain cookies.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Chrome: Settings → Privacy and Security → Cookies</li>
                <li>• Firefox: Preferences → Privacy & Security</li>
                <li>• Safari: Preferences → Privacy</li>
                <li>• Edge: Settings → Cookies and Site Permissions</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Third-Party Opt-Outs</h3>
              <p className="text-sm text-gray-700 mb-3">
                You can opt out of certain third-party cookies used for advertising purposes:
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">Google Analytics Opt-out</a></li>
                <li>• <a href="https://www.facebook.com/settings?tab=ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">Facebook Ad Preferences</a></li>
                <li>• <a href="http://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">Digital Advertising Alliance</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Questions About Cookies?</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about our use of cookies or this Cookie Policy, please contact us:
          </p>
          <div className="text-sm text-gray-600">
            <p>Email: privacy@blogsystem.com</p>
            <p>Address: 123 Innovation Drive, Suite 400, San Francisco, CA 94105</p>
          </div>
        </div>

        {/* Related Links */}
        <div className="bg-gray-100 rounded-sm p-6 mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Related Policies</h3>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/contact" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;

'use client';

import React, { useState } from 'react';
import { Save, Upload, Globe, Mail, Shield, Palette, Database, Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface GeneralSettings {
  siteName: string;
  siteDescription: string;
  adminEmail: string;
  timezone: string;
  language: string;
  dateFormat: string;
}

interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  searchEngineIndexing: boolean;
  sitemapEnabled: boolean;
  robotsTxt: string;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  loginAttempts: number;
  sessionTimeout: number;
  passwordStrength: 'weak' | 'medium' | 'strong';
  ipWhitelist: string[];
}

interface NotificationSettings {
  emailNotifications: boolean;
  newComments: boolean;
  newUsers: boolean;
  systemUpdates: boolean;
  weeklyReports: boolean;
}

interface SettingsSectionProps {
  generalSettings?: GeneralSettings;
  seoSettings?: SEOSettings;
  securitySettings?: SecuritySettings;
  notificationSettings?: NotificationSettings;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({
  generalSettings,
  seoSettings,
  securitySettings,
  notificationSettings
}) => {
  const [activeTab, setActiveTab] = useState('general');

  // Mock data if not provided
  const [general, setGeneral] = useState<GeneralSettings>(generalSettings || {
    siteName: 'BlogSystem',
    siteDescription: 'A modern blog platform for sharing stories and insights',
    adminEmail: 'admin@blogsystem.com',
    timezone: 'UTC',
    language: 'en',
    dateFormat: 'MM/DD/YYYY'
  });

  const [seo, setSeo] = useState<SEOSettings>(seoSettings || {
    metaTitle: 'BlogSystem - Share Your Stories',
    metaDescription: 'Discover amazing stories, insights, and experiences from our community of writers and creators.',
    searchEngineIndexing: true,
    sitemapEnabled: true,
    robotsTxt: 'User-agent: *\nDisallow: /admin/\nAllow: /'
  });

  const [security, setSecurity] = useState<SecuritySettings>(securitySettings || {
    twoFactorAuth: false,
    loginAttempts: 5,
    sessionTimeout: 30,
    passwordStrength: 'medium',
    ipWhitelist: []
  });

  const [notifications, setNotifications] = useState<NotificationSettings>(notificationSettings || {
    emailNotifications: true,
    newComments: true,
    newUsers: false,
    systemUpdates: true,
    weeklyReports: true
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'seo', label: 'SEO', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  const handleSave = (section: string) => {
    console.log(`Saving ${section} settings`);
    // Here you would typically make an API call to save the settings
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Site Settings</h3>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <IconComponent className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={general.siteName}
                onChange={(e) => setGeneral({ ...general, siteName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Description
              </label>
              <textarea
                value={general.siteDescription}
                onChange={(e) => setGeneral({ ...general, siteDescription: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={general.adminEmail}
                  onChange={(e) => setGeneral({ ...general, adminEmail: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone
                </label>
                <select
                  value={general.timezone}
                  onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Denver">Mountain Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={() => handleSave('general')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* SEO Settings */}
      {activeTab === 'seo' && (
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Title
              </label>
              <input
                type="text"
                value={seo.metaTitle}
                onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Description
              </label>
              <textarea
                value={seo.metaDescription}
                onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="searchEngineIndexing"
                  checked={seo.searchEngineIndexing}
                  onChange={(e) => setSeo({ ...seo, searchEngineIndexing: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="searchEngineIndexing" className="ml-2 block text-sm text-gray-900">
                  Allow search engines to index this site
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="sitemapEnabled"
                  checked={seo.sitemapEnabled}
                  onChange={(e) => setSeo({ ...seo, sitemapEnabled: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="sitemapEnabled" className="ml-2 block text-sm text-gray-900">
                  Generate XML sitemap
                </label>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={() => handleSave('seo')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <div className="space-y-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="twoFactorAuth"
                checked={security.twoFactorAuth}
                onChange={(e) => setSecurity({ ...security, twoFactorAuth: e.target.checked })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="twoFactorAuth" className="ml-2 block text-sm text-gray-900">
                Enable Two-Factor Authentication
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  value={security.loginAttempts}
                  onChange={(e) => setSecurity({ ...security, loginAttempts: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Timeout (minutes)
                </label>
                <input
                  type="number"
                  value={security.sessionTimeout}
                  onChange={(e) => setSecurity({ ...security, sessionTimeout: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={() => handleSave('security')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailNotifications"
                  checked={notifications.emailNotifications}
                  onChange={(e) => setNotifications({ ...notifications, emailNotifications: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="emailNotifications" className="ml-2 block text-sm text-gray-900">
                  Enable email notifications
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="newComments"
                  checked={notifications.newComments}
                  onChange={(e) => setNotifications({ ...notifications, newComments: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="newComments" className="ml-2 block text-sm text-gray-900">
                  Notify on new comments
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="newUsers"
                  checked={notifications.newUsers}
                  onChange={(e) => setNotifications({ ...notifications, newUsers: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="newUsers" className="ml-2 block text-sm text-gray-900">
                  Notify on new user registrations
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="systemUpdates"
                  checked={notifications.systemUpdates}
                  onChange={(e) => setNotifications({ ...notifications, systemUpdates: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="systemUpdates" className="ml-2 block text-sm text-gray-900">
                  Notify on system updates
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="weeklyReports"
                  checked={notifications.weeklyReports}
                  onChange={(e) => setNotifications({ ...notifications, weeklyReports: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="weeklyReports" className="ml-2 block text-sm text-gray-900">
                  Send weekly analytics reports
                </label>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={() => handleSave('notifications')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsSection;

'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Shield, Eye, Lock, Database, Globe, Mail } from 'lucide-react';

// TypeScript interfaces
interface PolicySection {
  id: string;
  title: string;
  content: string;
  subsections?: PolicySubsection[];
}

interface PolicySubsection {
  id: string;
  title: string;
  content: string;
}

const PrivacyPolicyPage: React.FC = () => {
  // Privacy policy sections
  const policySections: PolicySection[] = [
    {
      id: '1',
      title: 'Information We Collect',
      content: 'We collect information you provide directly to us, information we obtain automatically when you use our services, and information from third-party sources.',
      subsections: [
        {
          id: '1.1',
          title: 'Information You Provide',
          content: 'This includes account information (name, email, password), profile information, content you create or upload, and communications with us.'
        },
        {
          id: '1.2',
          title: 'Automatically Collected Information',
          content: 'We collect device information, usage data, location information (with permission), and log data when you use our services.'
        },
        {
          id: '1.3',
          title: 'Third-Party Information',
          content: 'We may receive information from social media platforms, analytics providers, and advertising partners in accordance with their terms and policies.'
        }
      ]
    },
    {
      id: '2',
      title: 'How We Use Your Information',
      content: 'We use the information we collect to provide, maintain, and improve our services, communicate with you, and ensure security.',
      subsections: [
        {
          id: '2.1',
          title: 'Service Provision',
          content: 'To create and manage your account, process transactions, provide customer support, and deliver the content and features you request.'
        },
        {
          id: '2.2',
          title: 'Communication',
          content: 'To send you updates, newsletters, marketing communications (with your consent), and important service announcements.'
        },
        {
          id: '2.3',
          title: 'Improvement and Analytics',
          content: 'To analyze usage patterns, conduct research, develop new features, and improve our services and user experience.'
        }
      ]
    },
    {
      id: '3',
      title: 'Information Sharing and Disclosure',
      content: 'We do not sell your personal information. We may share information in limited circumstances as described below.',
      subsections: [
        {
          id: '3.1',
          title: 'With Your Consent',
          content: 'We may share information when you explicitly consent to such sharing, including when you choose to make your profile or content public.'
        },
        {
          id: '3.2',
          title: 'Service Providers',
          content: 'We work with third-party service providers who help us operate our platform, such as hosting, analytics, and payment processing services.'
        },
        {
          id: '3.3',
          title: 'Legal Requirements',
          content: 'We may disclose information if required by law, to protect our rights, or to ensure the safety of our users and the public.'
        }
      ]
    },
    {
      id: '4',
      title: 'Data Security',
      content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.',
      subsections: [
        {
          id: '4.1',
          title: 'Encryption',
          content: 'We use industry-standard encryption to protect data in transit and at rest, including SSL/TLS for data transmission and AES encryption for stored data.'
        },
        {
          id: '4.2',
          title: 'Access Controls',
          content: 'We limit access to personal information to employees and contractors who need it to perform their job functions and require them to maintain confidentiality.'
        },
        {
          id: '4.3',
          title: 'Regular Audits',
          content: 'We regularly review and update our security practices, conduct security audits, and monitor for potential vulnerabilities or breaches.'
        }
      ]
    },
    {
      id: '5',
      title: 'Your Rights and Choices',
      content: 'You have certain rights regarding your personal information, including the right to access, update, delete, and control how it is used.',
      subsections: [
        {
          id: '5.1',
          title: 'Access and Portability',
          content: 'You can access and download your personal information through your account settings or by contacting us directly.'
        },
        {
          id: '5.2',
          title: 'Correction and Deletion',
          content: 'You can update or delete your personal information through your account settings. Some information may be retained for legal or legitimate business purposes.'
        },
        {
          id: '5.3',
          title: 'Communication Preferences',
          content: 'You can opt out of marketing communications at any time by using the unsubscribe link in emails or updating your account preferences.'
        }
      ]
    },
    {
      id: '6',
      title: 'Cookies and Tracking Technologies',
      content: 'We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content.',
      subsections: [
        {
          id: '6.1',
          title: 'Types of Cookies',
          content: 'We use essential cookies for site functionality, analytics cookies to understand usage, and preference cookies to remember your settings.'
        },
        {
          id: '6.2',
          title: 'Third-Party Cookies',
          content: 'We may allow third-party services like Google Analytics to place cookies on our site to help us analyze traffic and improve our services.'
        },
        {
          id: '6.3',
          title: 'Cookie Management',
          content: 'You can control cookies through your browser settings, though disabling certain cookies may affect site functionality.'
        }
      ]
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
            <span className="text-gray-900 font-medium">Privacy Policy</span>
          </div>
        </nav>

        {/* Page Header */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
            </p>
          </div>

          {/* Last Updated */}
          <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 mb-8">
            <p className="text-sm text-blue-800">
              <strong>Last Updated:</strong> January 15, 2024
            </p>
            <p className="text-sm text-blue-700 mt-1">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page.
            </p>
          </div>

          {/* Introduction */}
          <div className="prose prose-sm max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed">
              BlogSystem ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website and use our services. Please read this policy 
              carefully to understand our practices regarding your personal data and how we will treat it.
            </p>
            <p className="text-gray-700 leading-relaxed">
              By using our services, you agree to the collection and use of information in accordance with this policy. If you do not 
              agree with our policies and practices, your choice is not to use our services.
            </p>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8">
          {policySections.map((section) => (
            <div key={section.id} className="bg-white rounded-sm border border-gray-200 shadow-sm p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {section.id}. {section.title}
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">{section.content}</p>
              
              {section.subsections && (
                <div className="space-y-4">
                  {section.subsections.map((subsection) => (
                    <div key={subsection.id} className="border-l-4 border-blue-200 pl-4">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {subsection.id} {subsection.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{subsection.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Additional Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Data Retention</h3>
              <p className="text-sm text-gray-700 mb-4">
                We retain your personal information for as long as necessary to provide our services, comply with legal obligations, 
                resolve disputes, and enforce our agreements. Account information is typically retained until you delete your account.
              </p>
              
              <h3 className="text-lg font-medium text-gray-900 mb-3">International Transfers</h3>
              <p className="text-sm text-gray-700">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards 
                are in place to protect your data in accordance with applicable data protection laws.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Children's Privacy</h3>
              <p className="text-sm text-gray-700 mb-4">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal information 
                from children under 13. If you become aware that a child has provided us with personal information, please contact us.
              </p>
              
              <h3 className="text-lg font-medium text-gray-900 mb-3">GDPR Compliance</h3>
              <p className="text-sm text-gray-700">
                If you are located in the European Union, you have additional rights under the General Data Protection Regulation (GDPR), 
                including the right to object to processing and the right to lodge a complaint with a supervisory authority.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about this Privacy Policy or our privacy practices, please contact us:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Email</p>
                <p className="text-sm text-gray-600">privacy@blogsystem.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Address</p>
                <p className="text-sm text-gray-600">123 Innovation Drive, Suite 400<br />San Francisco, CA 94105</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Database className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Data Protection Officer</p>
                <p className="text-sm text-gray-600">dpo@blogsystem.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="bg-gray-100 rounded-sm p-6 mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Related Policies</h3>
          <div className="flex flex-wrap gap-4">
            <Link href="/terms" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/cookies" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Cookie Policy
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

export default PrivacyPolicyPage;

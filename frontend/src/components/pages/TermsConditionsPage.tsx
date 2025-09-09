'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, FileText, Scale, Shield, AlertTriangle, Users, Copyright } from 'lucide-react';

// TypeScript interfaces
interface TermsSection {
  id: string;
  title: string;
  content: string;
  subsections?: TermsSubsection[];
}

interface TermsSubsection {
  id: string;
  title: string;
  content: string;
}

const TermsConditionsPage: React.FC = () => {
  // Terms and conditions sections
  const termsSections: TermsSection[] = [
    {
      id: '1',
      title: 'Acceptance of Terms',
      content: 'By accessing and using BlogSystem, you accept and agree to be bound by the terms and provision of this agreement.',
      subsections: [
        {
          id: '1.1',
          title: 'Agreement to Terms',
          content: 'These Terms and Conditions constitute a legally binding agreement between you and BlogSystem. If you do not agree to these terms, you may not access or use our services.'
        },
        {
          id: '1.2',
          title: 'Changes to Terms',
          content: 'We reserve the right to modify these terms at any time. We will notify users of material changes via email or through our platform. Continued use after changes constitutes acceptance.'
        }
      ]
    },
    {
      id: '2',
      title: 'User Accounts and Registration',
      content: 'To access certain features of our service, you must register for an account and provide accurate, complete information.',
      subsections: [
        {
          id: '2.1',
          title: 'Account Creation',
          content: 'You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials.'
        },
        {
          id: '2.2',
          title: 'Account Security',
          content: 'You are responsible for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.'
        },
        {
          id: '2.3',
          title: 'Account Termination',
          content: 'We may suspend or terminate your account at any time for violation of these terms or for any other reason at our sole discretion.'
        }
      ]
    },
    {
      id: '3',
      title: 'Acceptable Use Policy',
      content: 'You agree to use our services only for lawful purposes and in accordance with these Terms and Conditions.',
      subsections: [
        {
          id: '3.1',
          title: 'Prohibited Content',
          content: 'You may not post content that is illegal, harmful, threatening, abusive, defamatory, obscene, or otherwise objectionable. This includes hate speech, harassment, and spam.'
        },
        {
          id: '3.2',
          title: 'Prohibited Activities',
          content: 'You may not attempt to gain unauthorized access to our systems, interfere with other users, or use our services for any illegal or unauthorized purpose.'
        },
        {
          id: '3.3',
          title: 'Community Standards',
          content: 'You agree to respect other users and contribute positively to our community. Violations may result in content removal or account suspension.'
        }
      ]
    },
    {
      id: '4',
      title: 'Intellectual Property Rights',
      content: 'BlogSystem and its content are protected by copyright, trademark, and other intellectual property laws.',
      subsections: [
        {
          id: '4.1',
          title: 'Our Content',
          content: 'All content on BlogSystem, including text, graphics, logos, and software, is owned by us or our licensors and is protected by intellectual property laws.'
        },
        {
          id: '4.2',
          title: 'User Content',
          content: 'You retain ownership of content you create and post. By posting content, you grant us a non-exclusive, worldwide license to use, display, and distribute your content on our platform.'
        },
        {
          id: '4.3',
          title: 'Copyright Infringement',
          content: 'We respect intellectual property rights and will respond to valid copyright infringement notices in accordance with the Digital Millennium Copyright Act (DMCA).'
        }
      ]
    },
    {
      id: '5',
      title: 'Privacy and Data Protection',
      content: 'Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy.',
      subsections: [
        {
          id: '5.1',
          title: 'Data Collection',
          content: 'We collect and process personal information as described in our Privacy Policy, which is incorporated into these terms by reference.'
        },
        {
          id: '5.2',
          title: 'Data Security',
          content: 'We implement reasonable security measures to protect your personal information, but cannot guarantee absolute security.'
        }
      ]
    },
    {
      id: '6',
      title: 'Disclaimers and Limitation of Liability',
      content: 'Our services are provided "as is" without warranties of any kind, either express or implied.',
      subsections: [
        {
          id: '6.1',
          title: 'Service Availability',
          content: 'We do not guarantee that our services will be available at all times or free from interruptions, errors, or security vulnerabilities.'
        },
        {
          id: '6.2',
          title: 'Content Accuracy',
          content: 'We do not warrant the accuracy, completeness, or reliability of user-generated content. Users are responsible for verifying information before relying on it.'
        },
        {
          id: '6.3',
          title: 'Limitation of Damages',
          content: 'To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.'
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
            <span className="text-gray-900 font-medium">Terms and Conditions</span>
          </div>
        </nav>

        {/* Page Header */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 md:p-12 mb-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Terms and Conditions
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These terms govern your use of BlogSystem and outline the rights and responsibilities of all users.
            </p>
          </div>

          {/* Last Updated */}
          <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 mb-8">
            <p className="text-sm text-blue-800">
              <strong>Last Updated:</strong> January 15, 2024
            </p>
            <p className="text-sm text-blue-700 mt-1">
              These terms are effective immediately and apply to all users of our platform. Please review them carefully.
            </p>
          </div>

          {/* Introduction */}
          <div className="prose prose-sm max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed">
              Welcome to BlogSystem. These Terms and Conditions ("Terms") govern your use of our website and services. 
              By accessing or using BlogSystem, you agree to be bound by these Terms. If you disagree with any part of 
              these terms, then you may not access our services.
            </p>
            <p className="text-gray-700 leading-relaxed">
              These Terms apply to all visitors, users, and others who access or use our services. We reserve the right 
              to update and change these Terms by posting updates and changes to our website. You are advised to check 
              these Terms periodically for any changes.
            </p>
          </div>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {termsSections.map((section) => (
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

        {/* Additional Terms */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Additional Terms</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-start space-x-3 mb-4">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Indemnification</h3>
                  <p className="text-sm text-gray-700">
                    You agree to indemnify and hold harmless BlogSystem from any claims, damages, or expenses arising 
                    from your use of our services or violation of these terms.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 mb-4">
                <Scale className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Governing Law</h3>
                  <p className="text-sm text-gray-700">
                    These Terms are governed by the laws of the State of California, without regard to its conflict 
                    of law provisions. Any disputes will be resolved in the courts of San Francisco, California.
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <div className="flex items-start space-x-3 mb-4">
                <FileText className="w-5 h-5 text-green-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Severability</h3>
                  <p className="text-sm text-gray-700">
                    If any provision of these Terms is found to be unenforceable, the remaining provisions will 
                    continue to be valid and enforceable to the fullest extent permitted by law.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 mb-4">
                <Users className="w-5 h-5 text-purple-600 mt-1" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Entire Agreement</h3>
                  <p className="text-sm text-gray-700">
                    These Terms, together with our Privacy Policy, constitute the entire agreement between you and 
                    BlogSystem regarding the use of our services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dispute Resolution */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Dispute Resolution</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Informal Resolution</h3>
              <p className="text-sm text-gray-700">
                Before filing a claim against BlogSystem, you agree to try to resolve the dispute informally by 
                contacting us at legal@blogsystem.com. We'll try to resolve the dispute informally within 60 days.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Binding Arbitration</h3>
              <p className="text-sm text-gray-700">
                If we can't resolve the dispute informally, any legal dispute will be resolved through binding 
                arbitration rather than in court, except that you may assert claims in small claims court if they qualify.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Class Action Waiver</h3>
              <p className="text-sm text-gray-700">
                You and BlogSystem agree that any dispute resolution proceedings will be conducted only on an 
                individual basis and not in a class, consolidated, or representative action.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-sm border border-gray-200 shadow-sm p-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Information</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about these Terms and Conditions, please contact us:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Legal Department</p>
              <p className="text-sm text-gray-600">legal@blogsystem.com</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 mb-1">Mailing Address</p>
              <p className="text-sm text-gray-600">
                BlogSystem Legal Department<br />
                123 Innovation Drive, Suite 400<br />
                San Francisco, CA 94105
              </p>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="bg-gray-100 rounded-sm p-6 mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Related Policies</h3>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Cookie Policy
            </Link>
            <Link href="/community" className="text-blue-600 hover:text-blue-700 text-sm transition-colors">
              Community Guidelines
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

export default TermsConditionsPage;

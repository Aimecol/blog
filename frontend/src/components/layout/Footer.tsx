import React from 'react';
import Link from 'next/link';
import NewsletterForm from '@/components/newsletter/NewsletterForm';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Categories', href: '/categories' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' }
  ];

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
    { name: 'GitHub', href: '#', icon: Github }
  ];

  return (
    <footer className="bg-neutral-900 text-gray-300">
      {/* Main Footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-12 py-12">
        {/* Column 1: Brand & Description */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">BlogSystem</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              A modern blog platform where ideas come to life. Share your thoughts, 
              discover new perspectives, and connect with a community of writers and readers.
            </p>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <IconComponent className="w-5 h-5" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-sm font-medium text-white mb-4">Quick Links</h4>
          <nav className="space-y-2">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Column 3: Newsletter */}
        <div>
          <NewsletterForm variant="footer" />
        </div>
      </div>

      {/* Copyright Strip */}
      <div className="border-t border-gray-700 mt-8 pt-4 pb-4">
        <div className="px-4 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500 text-center md:text-left">
              © 2025 BlogSystem. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                Privacy
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-gray-300 transition-colors">
                Terms
              </Link>
              <span>•</span>
              <Link href="/cookies" className="hover:text-gray-300 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

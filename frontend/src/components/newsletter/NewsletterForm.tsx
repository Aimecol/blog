'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Mail } from 'lucide-react';

interface NewsletterFormProps {
  variant?: 'default' | 'footer';
  className?: string;
}

const NewsletterForm: React.FC<NewsletterFormProps> = ({ 
  variant = 'default',
  className = ''
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // TODO: Implement actual newsletter subscription API call
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      
      setMessage('Thank you for subscribing!');
      setEmail('');
    } catch (error) {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (variant === 'footer') {
    return (
      <div className={`space-y-3 ${className}`}>
        <h4 className="text-sm font-medium text-white mb-2">Stay Updated</h4>
        <p className="text-xs text-gray-400 mb-3">
          Get the latest posts delivered right to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="space-y-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-sm transition-colors"
          >
            {isSubmitting ? 'Subscribing...' : 'Subscribe'}
          </Button>
        </form>
        {message && (
          <p className={`text-xs ${message.includes('Thank you') ? 'text-green-400' : 'text-red-400'}`}>
            {message}
          </p>
        )}
      </div>
    );
  }

  // Default variant for main newsletter section
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-lg mx-auto text-center px-4">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        
        <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
          Stay Updated
        </h2>
        
        <p className="text-sm text-gray-500 mb-6">
          Subscribe to our newsletter and never miss our latest articles, tutorials, and insights.
        </p>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 rounded-sm border border-gray-300 text-sm p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white px-4 py-2 text-sm rounded-sm hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            {isSubmitting ? 'Subscribing...' : 'Subscribe'}
          </Button>
        </form>

        {message && (
          <p className={`text-sm ${message.includes('Thank you') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}

        <p className="text-xs text-gray-400">
          No spam, unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default NewsletterForm;

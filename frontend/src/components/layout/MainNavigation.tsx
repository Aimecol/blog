'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { categories } from '@/data/categories';

interface MainNavigationProps {
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
}

const MainNavigation: React.FC<MainNavigationProps> = ({ isSearchOpen, setIsSearchOpen }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigationLinks = ['Home', 'About', 'Contact'];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCategoriesOpen(false);
      }
    };

    if (isCategoriesOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCategoriesOpen]);

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="flex justify-between items-center px-4 md:px-12 py-2">
        {/* Primary Logo */}
        <Link href="/" className="text-lg font-semibold text-gray-900 hover:text-gray-700 transition-colors">
          <img src="/logo.png" alt="logo" className='w-10 h-10' />
        </Link>

        {/* Center Section - Navigation and Search */}
        <div className="flex-1 flex justify-center items-center mx-8">
          {isSearchOpen ? (
            <div className="w-full max-w-md">
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full px-4 py-2 border border-black-300 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-black-100 focus:border-transparent"
                autoFocus
                style={{
                  outline: 'none'
                }}
              />
            </div>
          ) : (
            <nav className="hidden md:flex items-center gap-6">
              {navigationLinks.map((link) => (
                <Link
                  key={link}
                  href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                  className="text-sm text-gray-700 hover:underline transition-all duration-200"
                >
                  {link}
                </Link>
              ))}
              
              {/* Categories Dropdown */}
              <div ref={dropdownRef}>
                <button
                  className="flex items-center gap-1 text-sm text-gray-700 cursor-pointer transition-all duration-200"
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                >
                  Categories
                  <ChevronDown className="w-3 h-3" />
                </button>
                
                {isCategoriesOpen && (
                  <div className="absolute top-full left-0 w-full z-40 px-6">
                    <div className="px-4 md:px-12 py-8 bg-white border-b border-gray-200 shadow-lg max-h-96 overflow-y-auto">
                      <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                          {categories.map((category) => (
                            <div key={category.id} className="space-y-3">
                              <Link
                                href={`/categories/${category.slug}`}
                                className="block group"
                                onClick={() => setIsCategoriesOpen(false)}
                              >
                                <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                                  {category.name}
                                </h3>
                                <p className="text-sm text-gray-600 line-clamp-2">
                                  {category.description}
                                </p>
                              </Link>
                              
                              {/* Show subcategories */}
                              {category.subcategories && category.subcategories.length > 0 && (
                                <div className="space-y-1 ml-4">
                                  {category.subcategories.map((subcategory) => (
                                    <Link
                                      key={subcategory.id}
                                      href={`/categories/${subcategory.slug}`}
                                      className="block text-sm text-gray-700 hover:text-blue-600 transition-colors py-1"
                                      onClick={() => setIsCategoriesOpen(false)}
                                    >
                                      {subcategory.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        
                        <div className="border-t border-gray-200 mt-8 pt-6 text-center">
                          <Link
                            href="/categories"
                            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium"
                            onClick={() => setIsCategoriesOpen(false)}
                          >
                            View All Categories
                            <ChevronDown className="w-4 h-4 ml-1 rotate-270" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </nav>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Write a Post Button */}
          <Search
            className="w-4 h-4 text-gray-600 hover:text-gray-700 transition-colors cursor-pointer"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-600" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="flex flex-col py-4 px-4">
            {navigationLinks.map((link) => (
              <Link
                key={link}
                href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                className="text-sm text-gray-700 py-2 hover:text-blue-600 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </Link>
            ))}
            
            {/* Categories in Mobile Menu */}
            <div className="border-t border-gray-200 mt-2 pt-2">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                Categories
              </div>
              <div className="space-y-1">
                {categories.map((category) => (
                  <div key={category.id}>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="flex items-center gap-2 py-2 pl-4 pr-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                    
                    {/* Show top subcategories in mobile */}
                    {category.subcategories && category.subcategories.length > 0 && (
                      <div className="ml-6 space-y-1">
                        {category.subcategories.slice(0, 3).map((subcategory) => (
                          <Link
                            key={subcategory.id}
                            href={`/categories/${subcategory.slug}`}
                            className="block py-1 px-2 text-xs text-gray-600 hover:text-blue-600 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subcategory.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <Link
                href="/categories"
                className="block text-center text-sm text-blue-600 hover:text-blue-700 font-medium mt-3 py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                View All Categories
              </Link>
            </div>
            
            {/* Write a Post Button for Mobile */}
            <div className="border-t border-gray-200 mt-4 pt-4">
              <Search
                className="w-4 h-4 text-gray-600 hover:text-gray-700 transition-colors cursor-pointer"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default MainNavigation;

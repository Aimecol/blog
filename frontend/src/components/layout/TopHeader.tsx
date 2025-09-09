'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Bell, UserCircle } from 'lucide-react';

interface TopHeaderProps {
  isSearchOpen: boolean;
}

const TopHeader: React.FC<TopHeaderProps> = ({ isSearchOpen }) => {
  return (
    <div className="bg-gray-50 h-10">
      <div className="flex justify-between items-center px-4 md:px-12 h-full">
        {/* Brand Name */}
        <div className="text-sm md:text-base font-bold text-gray-900">
          Blog
        </div>

        {/* Icon Trio */}
        <div className="flex items-center gap-4">
          
          <div className="relative inline-block">
            <Bell
              className="w-5 h-5 text-gray-600 hover:text-gray-700 transition-colors cursor-pointer"
            />
            <span className="absolute cursor-pointer -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
              3
            </span>
          </div>

          <Link href="/login" aria-label="User Profile" className='flex items-center justify-center gap-1 text-gray-600 hover:text-blue-700'>
            <UserCircle
              className="w-4 h-4 transition-colors cursor-pointer"
            />
            <div className='hidden md:block'>
              Login
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;

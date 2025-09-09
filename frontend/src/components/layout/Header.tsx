'use client';

import React, { useState } from 'react';
import TopHeader from './TopHeader';
import MainNavigation from './MainNavigation';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header>
      <TopHeader
        isSearchOpen={isSearchOpen}
      />
      <MainNavigation
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
      />
    </header>
  );
};

export default Header;

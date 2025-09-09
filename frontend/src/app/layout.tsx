'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
// import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import TopHeader from '@/components/layout/TopHeader';
import MainNavigation from '@/components/layout/MainNavigation';
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// export const metadata: Metadata = {
//   title: "BlogSystem - Share Your Story",
//   description: "A modern blog platform where ideas come to life. Share your thoughts, discover new perspectives, and connect with a community of writers and readers.",
//   keywords: "blog, writing, articles, community, stories, insights",
//   authors: [{ name: "BlogSystem Team" }],
//   openGraph: {
//     title: "BlogSystem - Share Your Story",
//     description: "A modern blog platform where ideas come to life.",
//     type: "website",
//     locale: "en_US",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "BlogSystem - Share Your Story",
//     description: "A modern blog platform where ideas come to life.",
//   },
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();

  // Check if current route is admin or login
  const isAdminRoute = pathname.startsWith('/admin') || pathname === '/login';

  return (
    <html lang="en" className={inter.variable}>
      <body className={`font-sans antialiased bg-white text-gray-900 min-h-screen ${isAdminRoute ? '' : 'flex flex-col relative'}`}>
        {!isAdminRoute && (
          <TopHeader
            isSearchOpen={isSearchOpen}
          />
        )}
        {!isAdminRoute && (
          <MainNavigation
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
          />
        )}
        <div className={isAdminRoute ? '' : 'flex-1'}>
          {children}
        </div>
        {!isAdminRoute && <Footer />}
      </body>
    </html>
  );
}

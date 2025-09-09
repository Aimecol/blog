import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Calendar, User } from 'lucide-react';

interface PostCardProps {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  featuredImage?: string;
  author: {
    name: string;
    avatar?: string;
  };
  publishedAt: string;
  readingTime?: number;
  variant?: 'default' | 'featured' | 'trending';
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  title,
  excerpt,
  slug,
  featuredImage,
  author,
  publishedAt,
  readingTime,
  variant = 'default'
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (variant === 'featured') {
    return (
      <Card className="overflow-hidden group cursor-pointer">
        <Link href={`/posts/${slug}`}>
          <div className="relative h-64 md:h-80">
            {featuredImage ? (
              <Image
                src={featuredImage}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-lg font-semibold">No Image</span>
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-bold md:text-3xl mb-2 line-clamp-2">
                {title}
              </h2>
              <p className="text-sm text-gray-200 mb-4 line-clamp-2">
                {excerpt}
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-300">
                  <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{author.name}</span>
                  </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{formatDate(publishedAt)}</span>
                </div>
                {readingTime && (
                  <span>{readingTime} min read</span>
                )}
              </div>
            </div>
          </div>
        </Link>
      </Card>
    );
  }

  if (variant === 'trending') {
    return (
      <Card hover className="overflow-hidden">
        <Link href={`/posts/${slug}`}>
          <div className="flex gap-3 p-4">
            <div className="relative w-20 h-20 flex-shrink-0">
              {featuredImage ? (
                <Image
                  src={featuredImage}
                  alt={title}
                  fill
                  className="object-cover rounded-sm"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-sm flex items-center justify-center">
                  <span className="text-gray-600 text-xs">No Image</span>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-1">
                {title}
              </h3>
              <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                {excerpt}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{author.name}</span>
                <span>•</span>
                <span>{formatDate(publishedAt)}</span>
              </div>
            </div>
          </div>
        </Link>
      </Card>
    );
  }

  // Default variant
  return (
    <Card hover className="overflow-hidden h-full">
      <Link href={`/posts/${slug}`}>
        <div className="relative h-48">
          {featuredImage ? (
            <Image
              src={featuredImage}
              alt={title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <span className="text-gray-600 text-sm">No Image</span>
            </div>
          )}
        </div>
        <CardHeader>
          <h3 className="text-sm md:text-base font-medium text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {excerpt}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span>{author.name}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(publishedAt)}</span>
            </div>
            {readingTime && (
              <>
                <span>•</span>
                <span>{readingTime} min read</span>
              </>
            )}
          </div>
        </CardHeader>
      </Link>
    </Card>
  );
};

export default PostCard;

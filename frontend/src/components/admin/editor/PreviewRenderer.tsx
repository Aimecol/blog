'use client';

import React from 'react';
import Image from 'next/image';
import {
  Monitor,
  Tablet,
  Smartphone,
  Share2,
  User,
  Calendar,
  Clock,
  Heart,
  Bookmark
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface MediaFile {
  id: string;
  url: string;
  file?: File;
  name: string;
  size: number;
  type: string;
  alt?: string;
}

interface PostData {
  title: string;
  content: string;
  excerpt: string;
  featuredImage: MediaFile | null;
  categories: string[];
  tags: string[];
  publishDate: string;
  authorId: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    slug: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface Tag {
  id: string;
  name: string;
  slug: string;
}

interface Author {
  id: string;
  name: string;
  email: string;
}

interface PreviewMode {
  type: 'edit' | 'preview' | 'side-by-side';
  device: 'desktop' | 'tablet' | 'mobile';
}

interface PreviewRendererProps {
  postData: PostData;
  previewMode: PreviewMode;
  onPreviewModeChange: (mode: PreviewMode) => void;
  mockCategories: Category[];
  mockTags: Tag[];
  mockAuthors: Author[];
  readingTime: number;
}

const PreviewRenderer: React.FC<PreviewRendererProps> = ({
  postData,
  previewMode,
  onPreviewModeChange,
  mockCategories,
  mockTags,
  mockAuthors,
  readingTime
}) => {
  const renderContentWithFormatting = (content: string) => {
    // Enhanced content rendering with support for both HTML tags and markdown
    return content
      // Handle existing HTML tags first (preserve them)
      .replace(/<strong>(.*?)<\/strong>/g, '<strong>$1</strong>')
      .replace(/<em>(.*?)<\/em>/g, '<em>$1</em>')
      .replace(/<u>(.*?)<\/u>/g, '<u>$1</u>')
      .replace(/<del>(.*?)<\/del>/g, '<del>$1</del>')
      // Then handle markdown syntax for backward compatibility
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/~~(.*?)~~/g, '<del>$1</del>')
      // Handle code blocks and other formatting
      .replace(/```\n([\s\S]*?)\n```/g, '<pre class="bg-gray-100 p-4 rounded-sm overflow-x-auto"><code>$1</code></pre>')
      .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-gray-300 pl-4 italic text-gray-600">$1</blockquote>')
      .replace(/^---$/gm, '<hr class="my-4 border-gray-300" />')
      .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold text-gray-900 mt-6 mb-4">$1</h1>')
      .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-gray-900 mt-5 mb-3">$1</h2>')
      .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold text-gray-900 mt-4 mb-2">$1</h3>')
      .replace(/^#### (.+)$/gm, '<h4 class="text-lg font-bold text-gray-900 mt-3 mb-2">$1</h4>')
      .replace(/^##### (.+)$/gm, '<h5 class="text-base font-bold text-gray-900 mt-2 mb-1">$1</h5>')
      .replace(/^###### (.+)$/gm, '<h6 class="text-sm font-bold text-gray-900 mt-2 mb-1">$1</h6>')
      .replace(/\n/g, '<br />');
  };

  return (
    <div className="space-y-6">
      {/* Preview Mode Controls */}
      <div className="flex items-center justify-between bg-gray-100 p-4 rounded-sm">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Preview Mode:</span>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPreviewModeChange({ ...previewMode, device: 'desktop' })}
              className={`p-2 ${previewMode.device === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              title="Desktop Preview"
            >
              <Monitor className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPreviewModeChange({ ...previewMode, device: 'tablet' })}
              className={`p-2 ${previewMode.device === 'tablet' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              title="Tablet Preview"
            >
              <Tablet className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onPreviewModeChange({ ...previewMode, device: 'mobile' })}
              className={`p-2 ${previewMode.device === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-gray-600'}`}
              title="Mobile Preview"
            >
              <Smartphone className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          {previewMode.device.charAt(0).toUpperCase() + previewMode.device.slice(1)} View
        </div>
      </div>

      {/* Preview Container */}
      <div className="bg-white border border-gray-200 rounded-sm overflow-hidden">
        <div className={`mx-auto transition-all duration-300 ${
          previewMode.device === 'mobile' ? 'max-w-sm' :
          previewMode.device === 'tablet' ? 'max-w-2xl' : 'max-w-4xl'
        }`}>
          {/* Post Header */}
          <div className="px-6 py-8 border-b border-gray-200">
            {/* Categories */}
            {postData.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {postData.categories.map(categoryId => {
                  const category = mockCategories.find(c => c.id === categoryId);
                  return category ? (
                    <span
                      key={categoryId}
                      className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {category.name}
                    </span>
                  ) : null;
                })}
              </div>
            )}

            {/* Title */}
            <h1 className={`font-bold text-gray-900 mb-4 ${
              previewMode.device === 'mobile' ? 'text-2xl' : 'text-3xl'
            }`}>
              {postData.title || 'Untitled Post'}
            </h1>

            {/* Post Meta */}
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                <span>{mockAuthors.find(a => a.id === postData.authorId)?.name || 'Unknown Author'}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{new Date(postData.publishDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                <span>{readingTime} min read</span>
              </div>
            </div>

            {/* Post Excerpt */}
            {postData.excerpt && (
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                {postData.excerpt}
              </p>
            )}

            {/* Social Sharing Buttons */}
            <div className="flex items-center space-x-3">
              <Button className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-sm text-sm hover:bg-blue-700">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 px-3 py-2 text-sm">
                <Heart className="w-4 h-4" />
                <span>Like</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 px-3 py-2 text-sm">
                <Bookmark className="w-4 h-4" />
                <span>Save</span>
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          {postData.featuredImage && (
            <div className="px-6 py-4">
              <Image
                src={postData.featuredImage.url}
                alt={postData.featuredImage.alt || postData.featuredImage.name}
                width={600}
                height={256}
                className="w-full h-64 object-cover rounded-sm"
                onError={(e) => {
                  console.error('Featured image failed to load:', postData.featuredImage?.url);
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Post Content */}
          <div className="px-6 py-4">
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              {postData.content ? (
                <div
                  className="content-preview"
                  dangerouslySetInnerHTML={{
                    __html: renderContentWithFormatting(postData.content)
                  }}
                />
              ) : (
                <p className="text-gray-400 italic">No content yet...</p>
              )}
            </div>
          </div>

          {/* Tags */}
          {postData.tags.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600 mr-2">Tags:</span>
                {postData.tags.map(tagId => {
                  const tag = mockTags.find(t => t.id === tagId);
                  return tag ? (
                    <span
                      key={tagId}
                      className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium bg-gray-100 text-gray-700"
                    >
                      #{tag.name}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          )}

          {/* Comments Section Preview */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Comments</h3>
              <span className="text-sm text-gray-600">0 comments</span>
            </div>

            {/* Comment Form */}
            <div className="bg-white rounded-sm border border-gray-200 p-4 mb-4">
              <textarea
                placeholder="Write a comment..."
                rows={3}
                className="w-full border border-gray-300 rounded-sm p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled
              />
              <div className="flex justify-end mt-2">
                <Button
                  disabled
                  className="px-4 py-2 bg-blue-600 text-white rounded-sm text-sm opacity-50 cursor-not-allowed"
                >
                  Post Comment
                </Button>
              </div>
            </div>

            <p className="text-sm text-gray-500 text-center">
              Be the first to comment on this post!
            </p>
          </div>

          {/* Related Posts Section */}
          <div className="px-6 py-4 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Posts</h3>
            <div className={`grid gap-4 ${
              previewMode.device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'
            }`}>
              {[1, 2].map((i) => (
                <div key={i} className="border border-gray-200 rounded-sm p-4 hover:shadow-sm transition-shadow">
                  <div className="w-full h-24 bg-gray-200 rounded-sm mb-3"></div>
                  <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
                    Sample Related Post Title {i}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    This is a sample excerpt for a related post that would appear here...
                  </p>
                  <div className="flex items-center text-xs text-gray-500">
                    <span>5 min read</span>
                    <span className="mx-2">•</span>
                    <span>2 days ago</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Preview */}
      <div className="bg-white rounded-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Preview</h3>
        <div className="border border-gray-200 rounded-sm p-4 bg-gray-50">
          <div className="text-blue-600 text-lg hover:underline cursor-pointer mb-1">
            {postData.seo.metaTitle || postData.title || 'Untitled Post'}
          </div>
          <div className="text-green-700 text-sm mb-2">
            https://blog.com/posts/{postData.seo.slug || 'post-slug'}
          </div>
          <div className="text-gray-600 text-sm">
            {postData.seo.metaDescription || postData.excerpt || 'No description available...'}
          </div>
        </div>
      </div>

      {/* Social Media Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Facebook Preview */}
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Facebook Preview</h3>
          <div className="border border-gray-200 rounded-sm overflow-hidden">
            {postData.featuredImage && (
              <Image
                src={postData.featuredImage.url}
                alt={postData.featuredImage.alt || ''}
                width={400}
                height={128}
                className="w-full h-32 object-cover"
              />
            )}
            <div className="p-3 bg-gray-50">
              <div className="text-xs text-gray-500 uppercase mb-1">yourblog.com</div>
              <div className="font-medium text-gray-900 text-sm mb-1">
                {postData.seo.metaTitle || postData.title || 'Untitled Post'}
              </div>
              <div className="text-xs text-gray-600">
                {postData.seo.metaDescription || postData.excerpt || 'No description...'}
              </div>
            </div>
          </div>
        </div>

        {/* Twitter Preview */}
        <div className="bg-white rounded-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Twitter Preview</h3>
          <div className="border border-gray-200 rounded-sm overflow-hidden">
            {postData.featuredImage && (
              <Image
                src={postData.featuredImage.url}
                alt={postData.featuredImage.alt || ''}
                width={400}
                height={128}
                className="w-full h-32 object-cover"
              />
            )}
            <div className="p-3">
              <div className="font-medium text-gray-900 text-sm mb-1">
                {postData.seo.metaTitle || postData.title || 'Untitled Post'}
              </div>
              <div className="text-xs text-gray-600 mb-2">
                {postData.seo.metaDescription || postData.excerpt || 'No description...'}
              </div>
              <div className="text-xs text-gray-500">yourblog.com</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewRenderer;


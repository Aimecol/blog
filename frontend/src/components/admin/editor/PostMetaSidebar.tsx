'use client';

import React from 'react';
import Image from 'next/image';
import { X, Plus, Settings, ImageIcon } from 'lucide-react';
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
  excerpt: string;
  status: 'draft' | 'published' | 'scheduled';
  publishDate: string;
  authorId: string;
  featuredImage: MediaFile | null;
  categories: string[];
  tags: string[];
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

interface ValidationErrors {
  categories?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    slug?: string;
  };
}

interface PostMetaSidebarProps {
  postData: PostData;
  onPostDataChange: (updates: Partial<PostData>) => void;
  mockCategories: Category[];
  mockTags: Tag[];
  mockAuthors: Author[];
  tagInput: string;
  onTagInputChange: (value: string) => void;
  onAddTag: (tagName: string) => void;
  onRemoveTag: (tagId: string) => void;
  showSEOSettings: boolean;
  onToggleSEOSettings: () => void;
  validationErrors: ValidationErrors;
  onFeaturedImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  getTagName: (tagId: string) => string;
}

const PostMetaSidebar: React.FC<PostMetaSidebarProps> = ({
  postData,
  onPostDataChange,
  mockCategories,
  mockTags,
  mockAuthors,
  tagInput,
  onTagInputChange,
  onAddTag,
  onRemoveTag,
  showSEOSettings,
  onToggleSEOSettings,
  validationErrors,
  onFeaturedImageUpload,
  getTagName
}) => {
  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newCategories = checked
      ? [...postData.categories, categoryId]
      : postData.categories.filter(id => id !== categoryId);

    onPostDataChange({ categories: newCategories });
  };

  const handleAddTag = (tagName: string) => {
    if (!tagName.trim()) return;
    onAddTag(tagName);
  };

  const handleRemoveTag = (tagId: string) => {
    onRemoveTag(tagId);
  };

  const getTagNameById = (tagId: string): string => {
    return getTagName(tagId);
  };

  return (
    <div className="w-full sm:w-40 md:w-80 lg:w-80 bg-white border-l border-gray-200 p-6">
      <div className="space-y-6">
        {/* Publish Settings */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Publish Settings</h3>

          <div className="space-y-4">
            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={postData.status}
                onChange={(e) => onPostDataChange({ status: e.target.value as PostData['status'] })}
                className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>

            {/* Publish Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {postData.status === 'scheduled' ? 'Schedule for' : 'Publish Date'}
              </label>
              <input
                type="datetime-local"
                value={postData.publishDate}
                onChange={(e) => onPostDataChange({ publishDate: e.target.value })}
                className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Author */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Author
              </label>
              <select
                value={postData.authorId}
                onChange={(e) => onPostDataChange({ authorId: e.target.value })}
                className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {mockAuthors.map(author => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Image</h3>

          {postData.featuredImage ? (
            <div className="space-y-3">
              <div className="relative">
                <Image
                  src={postData.featuredImage.url}
                  alt={postData.featuredImage.alt || postData.featuredImage.name}
                  width={300}
                  height={128}
                  className="w-full h-32 object-cover rounded-sm"
                />
                <button
                  onClick={() => onPostDataChange({ featuredImage: null })}
                  className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
              <input
                type="text"
                placeholder="Alt text for accessibility..."
                value={postData.featuredImage.alt || ''}
                onChange={(e) => onPostDataChange({
                  featuredImage: { ...postData.featuredImage!, alt: e.target.value }
                })}
                className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ) : (
            <div>
              <input
                type="file"
                accept="image/*"
                onChange={onFeaturedImageUpload}
                className="hidden"
                id="featured-image-upload"
              />
              <label
                htmlFor="featured-image-upload"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-sm cursor-pointer hover:bg-gray-50"
              >
                <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Click to upload image</span>
              </label>
            </div>
          )}
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {mockCategories.map(category => (
              <label key={category.id} className="flex items-center">
                <input
                  type="checkbox"
                  checked={postData.categories.includes(category.id)}
                  onChange={(e) => handleCategoryChange(category.id, e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">{category.name}</span>
              </label>
            ))}
          </div>

          {validationErrors.categories && (
            <p className="text-red-600 text-sm mt-1">{validationErrors.categories}</p>
          )}
        </div>

        {/* Tags */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>

          <div className="space-y-3">
            {/* Tag input */}
            <div className="flex">
              <input
                type="text"
                placeholder="Add a tag..."
                value={tagInput}
                onChange={(e) => onTagInputChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && tagInput.trim()) {
                    e.preventDefault();
                    handleAddTag(tagInput.trim());
                  }
                }}
                className="flex-1 border border-gray-300 rounded-l-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                onClick={() => tagInput.trim() && handleAddTag(tagInput.trim())}
                disabled={!tagInput.trim()}
                className="rounded-l-none"
                size="sm"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Selected tags */}
            {postData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {postData.tags.map(tagId => (
                  <span
                    key={tagId}
                    className="inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {getTagNameById(tagId)}
                    <button
                      onClick={() => handleRemoveTag(tagId)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Tag suggestions */}
            {tagInput && (
              <div className="border border-gray-200 rounded-sm bg-white shadow-sm max-h-32 overflow-y-auto">
                {mockTags
                  .filter(tag =>
                    tag.name.toLowerCase().includes(tagInput.toLowerCase()) &&
                    !postData.tags.includes(tag.id)
                  )
                  .map(tag => (
                    <button
                      key={tag.id}
                      onClick={() => handleAddTag(tag.name)}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                    >
                      {tag.name}
                    </button>
                  ))
                }
              </div>
            )}
          </div>
        </div>

        {/* SEO Settings */}
        <div>
          <button
            onClick={onToggleSEOSettings}
            className="flex items-center justify-between w-full text-lg font-semibold text-gray-900 mb-4"
          >
            <span>SEO Settings</span>
            <Settings className={`w-4 h-4 transform transition-transform ${showSEOSettings ? 'rotate-90' : ''}`} />
          </button>

          {showSEOSettings && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={postData.seo.metaTitle}
                  onChange={(e) => onPostDataChange({
                    seo: { ...postData.seo, metaTitle: e.target.value }
                  })}
                  className={`w-full border rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    validationErrors.seo?.metaTitle ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {validationErrors.seo?.metaTitle && (
                  <p className="text-red-600 text-xs mt-1">{validationErrors.seo.metaTitle}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {postData.seo.metaTitle.length}/60 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meta Description
                </label>
                <textarea
                  value={postData.seo.metaDescription}
                  onChange={(e) => onPostDataChange({
                    seo: { ...postData.seo, metaDescription: e.target.value }
                  })}
                  rows={3}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {postData.seo.metaDescription.length}/160 characters
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={postData.seo.slug}
                  onChange={(e) => onPostDataChange({
                    seo: { ...postData.seo, slug: e.target.value }
                  })}
                  className={`w-full border rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    validationErrors.seo?.slug ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {validationErrors.seo?.slug && (
                  <p className="text-red-600 text-xs mt-1">{validationErrors.seo.slug}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  URL: /posts/{postData.seo.slug || 'post-slug'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Social Media Preview */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Preview</h3>

          <div className="border border-gray-200 rounded-sm p-3 bg-gray-50">
            {postData.featuredImage && (
              <Image
                src={postData.featuredImage.url}
                alt={postData.featuredImage.alt || ''}
                width={300}
                height={96}
                className="w-full h-24 object-cover rounded-sm mb-2"
              />
            )}
            <h4 className="font-medium text-sm text-gray-900 mb-1">
              {postData.seo.metaTitle || postData.title || 'Post Title'}
            </h4>
            <p className="text-xs text-gray-600 mb-1">
              {postData.seo.metaDescription || postData.excerpt || 'Post description...'}
            </p>
            <p className="text-xs text-gray-500">
              blog.com/posts/{postData.seo.slug || 'post-slug'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostMetaSidebar;



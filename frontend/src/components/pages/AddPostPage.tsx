'use client';

import React, { useState, useCallback, useMemo } from 'react';
import {
  Save,
  Eye,
  Send,
  ArrowLeft,
  CheckCircle,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import PostMetaSidebar from '@/components/admin/editor/PostMetaSidebar';

import PreviewRenderer from '@/components/admin/editor/PreviewRenderer';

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
  status: 'draft' | 'published' | 'scheduled';
  publishDate: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    slug: string;
  };
  authorId: string;
  mediaFiles: MediaFile[];
}



interface PreviewMode {
  type: 'edit' | 'preview' | 'side-by-side';
  device: 'desktop' | 'tablet' | 'mobile';
}

interface ValidationErrors {
  title?: string;
  content?: string;
  categories?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    slug?: string;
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

interface AddPostPageProps {
  onBack?: () => void;
  onSave?: (postData: PostData) => Promise<void>;
  onPublish?: (postData: PostData) => Promise<void>;
}

const AddPostPage: React.FC<AddPostPageProps> = ({ onBack, onSave, onPublish }) => {
  // State management
  const [postData, setPostData] = useState<PostData>({
    title: '',
    content: '',
    excerpt: '',
    featuredImage: null,
    categories: [],
    tags: [],
    status: 'draft',
    publishDate: new Date().toISOString().slice(0, 16),
    seo: {
      metaTitle: '',
      metaDescription: '',
      slug: ''
    },
    authorId: '1',
    mediaFiles: []
  });





  const [previewMode, setPreviewMode] = useState<PreviewMode>({
    type: 'edit',
    device: 'desktop'
  });

  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [tagInput, setTagInput] = useState('');
  const [showSEOSettings, setShowSEOSettings] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Rich text editor state
  const [textareaRef, setTextareaRef] = useState<HTMLTextAreaElement | null>(null);



  // Mock data
  const mockCategories: Category[] = [
    { id: '1', name: 'Technology', slug: 'technology' },
    { id: '2', name: 'Design', slug: 'design' },
    { id: '3', name: 'Business', slug: 'business' },
    { id: '4', name: 'Marketing', slug: 'marketing' },
    { id: '5', name: 'Development', slug: 'development' }
  ];

  const mockTags: Tag[] = useMemo(() => [
    { id: '1', name: 'React', slug: 'react' },
    { id: '2', name: 'JavaScript', slug: 'javascript' },
    { id: '3', name: 'TypeScript', slug: 'typescript' },
    { id: '4', name: 'Next.js', slug: 'nextjs' },
    { id: '5', name: 'CSS', slug: 'css' },
    { id: '6', name: 'HTML', slug: 'html' },
    { id: '7', name: 'Node.js', slug: 'nodejs' },
    { id: '8', name: 'API', slug: 'api' }
  ], []);

  const mockAuthors: Author[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    { id: '3', name: 'Mike Johnson', email: 'mike@example.com' }
  ];

  // Computed values
  const wordCount = postData.content.trim().split(/\s+/).filter(word => word.length > 0).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  // Helper functions
  const updatePostData = useCallback((updates: Partial<PostData>) => {
    setPostData(prev => ({ ...prev, ...updates }));
  }, []);

  const handleContentChange = useCallback((content: string) => {
    updatePostData({ content });
  }, [updatePostData]);

  const handleTitleChange = useCallback((title: string) => {
    updatePostData({ title });
    // Auto-generate slug from title if SEO slug is empty
    if (!postData.seo.slug || postData.seo.slug === '') {
      const slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '') // Remove leading/trailing dashes
        .trim();
      updatePostData({
        seo: { ...postData.seo, slug }
      });
    }
  }, [updatePostData, postData.seo]);















  const handleAddTag = useCallback((tagName: string) => {
    if (!tagName.trim()) return;

    // Find existing tag or create new one
    const existingTag = mockTags.find(tag => tag.name.toLowerCase() === tagName.toLowerCase());
    const tagId = existingTag ? existingTag.id : `new-${Date.now()}`;

    if (!postData.tags.includes(tagId)) {
      updatePostData({ tags: [...postData.tags, tagId] });
    }
    setTagInput('');
  }, [mockTags, postData.tags, updatePostData]);

  const handleRemoveTag = useCallback((tagId: string) => {
    updatePostData({ tags: postData.tags.filter(id => id !== tagId) });
  }, [postData.tags, updatePostData]);

  const handleFeaturedImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image file size must be less than 5MB');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      // Create a mock media file object
      const mediaFile: MediaFile = {
        id: `img-${Date.now()}`,
        url: URL.createObjectURL(file),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        alt: ''
      };

      updatePostData({ featuredImage: mediaFile });
    } catch (error) {
      console.error('Error uploading image:', error);
      setUploadError('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }, [updatePostData]);

  const getTagName = useCallback((tagId: string): string => {
    const tag = mockTags.find(t => t.id === tagId);
    return tag ? tag.name : tagId.replace('new-', '');
  }, [mockTags]);

  // Validation functions
  const validatePost = useCallback((): boolean => {
    const errors: ValidationErrors = {};

    // Title validation
    if (!postData.title.trim()) {
      errors.title = 'Title is required';
    } else if (postData.title.length > 100) {
      errors.title = 'Title must be less than 100 characters';
    }

    // Content validation
    if (!postData.content.trim()) {
      errors.content = 'Content is required';
    } else if (postData.content.length < 50) {
      errors.content = 'Content must be at least 50 characters';
    }

    // Category validation
    if (postData.categories.length === 0) {
      errors.categories = 'At least one category is required';
    }

    // SEO validation
    if (postData.seo.metaTitle && postData.seo.metaTitle.length > 60) {
      errors.seo = { ...errors.seo, metaTitle: 'Meta title must be less than 60 characters' };
    }

    if (postData.seo.metaDescription && postData.seo.metaDescription.length > 160) {
      errors.seo = { ...errors.seo, metaDescription: 'Meta description must be less than 160 characters' };
    }

    if (!postData.seo.slug.trim()) {
      errors.seo = { ...errors.seo, slug: 'URL slug is required' };
    } else if (!/^[a-z0-9-]+$/.test(postData.seo.slug)) {
      errors.seo = { ...errors.seo, slug: 'URL slug can only contain lowercase letters, numbers, and hyphens' };
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [postData]);

  // Save functions
  const handleSaveDraft = useCallback(async () => {
    if (!validatePost()) return;

    setIsSaving(true);
    try {
      if (onSave) {
        await onSave(postData);
      } else {
        // Fallback: Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Draft saved:', postData);
      }

      updatePostData({ status: 'draft' });
      setLastSaved(new Date());
    } catch (error) {
      console.error('Error saving draft:', error);
      setUploadError('Failed to save draft. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }, [validatePost, updatePostData, postData, onSave]);

  const handlePublish = useCallback(async () => {
    if (!validatePost()) return;

    setIsSaving(true);
    try {
      if (onPublish) {
        await onPublish(postData);
      } else {
        // Fallback: Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Post published:', postData);
      }

      updatePostData({ status: 'published' });
      setLastSaved(new Date());
    } catch (error) {
      console.error('Error publishing post:', error);
      setUploadError('Failed to publish post. Please try again.');
    } finally {
      setIsSaving(false);
    }
  }, [validatePost, updatePostData, postData, onPublish]);

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 's':
            e.preventDefault();
            handleSaveDraft();
            break;
          case 'Enter':
            e.preventDefault();
            if (e.shiftKey) {
              handlePublish();
            }
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleSaveDraft, handlePublish]);

  return (
    <>
      {/* Editor and Preview Content Styles */}
      <style>{`
        /* Rich Text Editor Styles */
        [contenteditable] {
          min-height: 24rem;
          padding: 1.5rem;
          border: none;
          outline: none;
          line-height: 1.7;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          font-size: 16px;
          color: #1f2937;
          background: #ffffff;
          border-radius: 8px;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: box-shadow 0.2s ease;
          word-wrap: break-word;
          overflow-wrap: break-word;
          white-space: pre-wrap;
          -webkit-user-select: text;
          -moz-user-select: text;
          -ms-user-select: text;
          user-select: text;
        }

        [contenteditable]:focus {
          outline: none;
          box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1), 0 0 0 3px rgba(59, 130, 246, 0.1);
          caret-color: #3b82f6;
        }

        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
          font-style: italic;
        }

        /* Improve text selection appearance */
        [contenteditable]::selection {
          background-color: rgba(59, 130, 246, 0.2);
          color: inherit;
        }

        [contenteditable] *::selection {
          background-color: rgba(59, 130, 246, 0.2);
          color: inherit;
        }

        /* Ensure proper line break behavior */
        [contenteditable] div {
          margin: 0;
          padding: 0;
          min-height: 1.7em;
        }

        [contenteditable] p {
          margin: 0;
          padding: 0;
          min-height: 1.7em;
        }

        /* Ensure proper line spacing */
        [contenteditable] br {
          line-height: 1.7;
        }

        /* Handle empty lines properly */
        [contenteditable] div:empty::before,
        [contenteditable] p:empty::before {
          content: '\u00a0'; /* Non-breaking space to maintain line height */
          color: transparent;
        }

        /* Text Formatting */
        [contenteditable] strong, [contenteditable] b {
          font-weight: 700;
          color: #111827;
        }

        [contenteditable] em, [contenteditable] i {
          font-style: italic;
        }

        [contenteditable] u {
          text-decoration: underline;
          text-decoration-color: #3b82f6;
          text-underline-offset: 2px;
        }

        [contenteditable] del, [contenteditable] s {
          text-decoration: line-through;
          color: #6b7280;
        }

        /* Lists */
        [contenteditable] ul {
          list-style-type: disc;
          margin: 1rem 0;
          padding-left: 1.5rem;
        }

        [contenteditable] ol {
          list-style-type: decimal;
          margin: 1rem 0;
          padding-left: 1.5rem;
        }

        [contenteditable] li {
          margin: 0.25rem 0;
          line-height: 1.6;
        }

        [contenteditable] ul ul, [contenteditable] ol ol {
          margin: 0.25rem 0;
        }

        /* Alignment - Support both block and inline alignment */
        [contenteditable] div[style*="text-align: center"],
        [contenteditable] span[style*="text-align: center"] {
          text-align: center;
        }

        [contenteditable] div[style*="text-align: right"],
        [contenteditable] span[style*="text-align: right"] {
          text-align: right;
        }

        [contenteditable] div[style*="text-align: justify"],
        [contenteditable] span[style*="text-align: justify"] {
          text-align: justify;
        }

        [contenteditable] div[style*="text-align: left"],
        [contenteditable] span[style*="text-align: left"] {
          text-align: left;
        }

        /* Inline alignment spans */
        [contenteditable] span[style*="display: inline-block"] {
          display: inline-block;
          min-width: fit-content;
        }

        /* Ensure alignment spans don't break text flow */
        [contenteditable] span[style*="text-align"][style*="width: 100%"] {
          display: inline-block;
          width: 100%;
          box-sizing: border-box;
        }

        /* Headings with Professional Hierarchy */
        [contenteditable] h1 {
          font-size: 2.25rem;
          font-weight: 800;
          margin: 2rem 0 1rem 0;
          line-height: 1.2;
          color: #111827;
          border-bottom: 3px solid #e5e7eb;
          padding-bottom: 0.5rem;
        }

        [contenteditable] h2 {
          font-size: 1.875rem;
          font-weight: 700;
          margin: 1.75rem 0 0.75rem 0;
          line-height: 1.3;
          color: #1f2937;
          border-bottom: 2px solid #f3f4f6;
          padding-bottom: 0.25rem;
        }

        [contenteditable] h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 1.5rem 0 0.5rem 0;
          line-height: 1.4;
          color: #374151;
        }

        [contenteditable] h4 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 1.25rem 0 0.5rem 0;
          line-height: 1.4;
          color: #4b5563;
        }

        [contenteditable] h5 {
          font-size: 1.125rem;
          font-weight: 600;
          margin: 1rem 0 0.25rem 0;
          line-height: 1.5;
          color: #6b7280;
        }

        [contenteditable] h6 {
          font-size: 1rem;
          font-weight: 600;
          margin: 0.75rem 0 0.25rem 0;
          line-height: 1.5;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Blockquotes and Code */
        [contenteditable] blockquote {
          border-left: 4px solid #3b82f6;
          padding-left: 1rem;
          margin: 1.5rem 0;
          font-style: italic;
          color: #4b5563;
          background: #f8fafc;
          padding: 1rem;
          border-radius: 0 6px 6px 0;
        }

        [contenteditable] code {
          background: #f1f5f9;
          padding: 0.125rem 0.25rem;
          border-radius: 3px;
          font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
          font-size: 0.875em;
          color: #dc2626;
        }

        [contenteditable] pre {
          background: #1e293b;
          color: #e2e8f0;
          padding: 1rem;
          border-radius: 6px;
          overflow-x: auto;
          margin: 1rem 0;
          font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
        }

        /* Paragraphs and Spacing */
        [contenteditable] p {
          margin: 0.75rem 0;
          line-height: 1.7;
        }

        [contenteditable] p:first-child {
          margin-top: 0;
        }

        [contenteditable] p:last-child {
          margin-bottom: 0;
        }

        /* Links */
        [contenteditable] a {
          color: #3b82f6;
          text-decoration: underline;
          text-decoration-color: rgba(59, 130, 246, 0.3);
          text-underline-offset: 2px;
          transition: all 0.2s ease;
        }

        [contenteditable] a:hover {
          color: #1d4ed8;
          text-decoration-color: #1d4ed8;
        }

        /* Preview Content Styles */
        .content-preview h1 {
          font-size: 2rem;
          font-weight: bold;
          margin: 1.5rem 0 1rem 0;
          color: #1f2937;
        }
        .content-preview h2 {
          font-size: 1.75rem;
          font-weight: bold;
          margin: 1.25rem 0 0.75rem 0;
          color: #1f2937;
        }
        .content-preview h3 {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 1rem 0 0.5rem 0;
          color: #1f2937;
        }
        .content-preview h4 {
          font-size: 1.25rem;
          font-weight: bold;
          margin: 0.75rem 0 0.5rem 0;
          color: #1f2937;
        }
        .content-preview h5 {
          font-size: 1.125rem;
          font-weight: bold;
          margin: 0.5rem 0 0.25rem 0;
          color: #1f2937;
        }
        .content-preview h6 {
          font-size: 1rem;
          font-weight: bold;
          margin: 0.5rem 0 0.25rem 0;
          color: #1f2937;
        }
        .content-preview strong {
          font-weight: bold;
          color: #1f2937;
        }
        .content-preview em {
          font-style: italic;
        }
        .content-preview u {
          text-decoration: underline;
        }
        .content-preview del {
          text-decoration: line-through;
          color: #6b7280;
        }
        .content-preview div[style*="text-align"] {
          margin: 0.5rem 0;
        }
        .content-preview blockquote {
          border-left: 4px solid #d1d5db;
          padding-left: 1rem;
          font-style: italic;
          color: #6b7280;
          margin: 1rem 0;
        }
        .content-preview pre {
          background-color: #f3f4f6;
          padding: 1rem;
          border-radius: 0.375rem;
          overflow-x: auto;
          margin: 1rem 0;
        }
        .content-preview hr {
          margin: 1rem 0;
          border-color: #d1d5db;
        }
      `}</style>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Posts
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">
                {postData.title || 'New Post'}
              </h1>
            </div>

            <div className="flex items-center space-x-3">
              {lastSaved && (
                <div className="flex items-center text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 mr-1 text-green-500" />
                  Saved {lastSaved.toLocaleTimeString()}
                </div>
              )}

              <Button
                variant="outline"
                onClick={() => setPreviewMode(prev => ({
                  ...prev,
                  type: prev.type === 'edit' ? 'preview' : 'edit'
                }))}
              >
                <Eye className="w-4 h-4 mr-2" />
                {previewMode.type === 'edit' ? 'Preview' : 'Edit'}
              </Button>

              <Button variant="outline" disabled={isSaving} onClick={handleSaveDraft}>
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Draft'}
              </Button>

              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={isSaving}
                onClick={handlePublish}
              >
                <Send className="w-4 h-4 mr-2" />
                {isSaving ? 'Publishing...' : 'Publish'}
              </Button>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex">
          {/* Main Content */}
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {previewMode.type === 'edit' ? (
                <div className="space-y-6">
                  {/* Title Input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Enter post title..."
                      value={postData.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      className={`w-full text-3xl font-bold border-none outline-none bg-transparent placeholder-gray-400 ${
                        validationErrors.title ? 'text-red-600' : 'text-gray-900'
                      }`}
                    />
                    {validationErrors.title && (
                      <p className="text-red-600 text-sm mt-1">{validationErrors.title}</p>
                    )}
                    <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
                      <span>{postData.title.length} characters</span>
                      {postData.title.length > 60 && (
                        <span className="text-orange-600">Consider shorter title for SEO</span>
                      )}
                    </div>
                  </div>

                  {/* Content Editor */}
                  <ContentEditor
                    content={postData.content}
                    onContentChange={handleContentChange}
                    setTextareaRef={setTextareaRef}
                    validationErrors={validationErrors}
                  />

                  {/* Excerpt */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Post Excerpt
                    </label>
                    <textarea
                      placeholder="Write a brief summary of your post..."
                      value={postData.excerpt}
                      onChange={(e) => updatePostData({ excerpt: e.target.value })}
                      rows={3}
                      className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      This will be used as the post summary in listings and social media previews.
                    </p>
                  </div>
                </div>
              ) : (
                <PreviewRenderer
                  postData={postData}
                  previewMode={previewMode}
                  onPreviewModeChange={setPreviewMode}
                  mockCategories={mockCategories}
                  mockTags={mockTags}
                  mockAuthors={mockAuthors}
                  readingTime={readingTime}
                />
              )}
            </div>
          </div>

          {/* Sidebar */}
          <PostMetaSidebar
            postData={postData}
            onPostDataChange={updatePostData}
            mockCategories={mockCategories}
            mockTags={mockTags}
            mockAuthors={mockAuthors}
            tagInput={tagInput}
            onTagInputChange={setTagInput}
            onAddTag={handleAddTag}
            onRemoveTag={handleRemoveTag}
            showSEOSettings={showSEOSettings}
            onToggleSEOSettings={() => setShowSEOSettings(!showSEOSettings)}
            validationErrors={validationErrors}
            onFeaturedImageUpload={handleFeaturedImageUpload}
            getTagName={getTagName}
          />
        </div>



        {/* Upload Error Display */}
        {uploadError && (
          <div className="fixed bottom-4 right-4 bg-red-600 text-white px-4 py-2 rounded-sm shadow-lg z-50">
            <div className="flex items-center justify-between">
              <span>{uploadError}</span>
              <button
                onClick={() => setUploadError(null)}
                className="ml-2 text-white hover:text-gray-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {isUploading && (
          <div className="fixed bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-sm shadow-lg z-50">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              <span>Uploading...</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AddPostPage;
'use client';

import React, { useState } from 'react';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import ContentPreview from '@/components/admin/editor/ContentPreview';

export default function ImageUploadTestPage() {
  const [content, setContent] = useState(`
<p>Test image upload functionality:</p>
<p>Click the image button in the toolbar to upload an image from your device.</p>
<p>You can also test with existing content below:</p>
  `.trim());

  const [validationErrors, setValidationErrors] = useState({});

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Image Upload Test</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">ContentEditor with Image Upload</h2>
            <ContentEditor
              content={content}
              onContentChange={handleContentChange}
              validationErrors={validationErrors}
            />
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
            <div className="border border-gray-200 rounded p-4 min-h-96 overflow-hidden">
              <ContentPreview
                content={content}
                className="max-w-full overflow-hidden"
              />
            </div>
          </div>
        </div>

        {/* Testing Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Enhanced Image Upload Testing Instructions</h2>
          <div className="text-blue-800 space-y-3">
            <div>
              <h3 className="font-semibold">1. Multiple Image Upload Test:</h3>
              <p>• Click the image button (📷) in the toolbar</p>
              <p>• Select multiple image files at once (hold Ctrl/Cmd)</p>
              <p>• Or drag and drop multiple files simultaneously</p>
              <p>• Verify all images appear in the preview grid</p>
              <p>• Test removing individual images before upload</p>
            </div>

            <div>
              <h3 className="font-semibold">2. Image Styling Test:</h3>
              <p>• Upload images and switch to the "Style & Options" tab</p>
              <p>• Try different style presets (Profile Picture, Gallery Image, etc.)</p>
              <p>• Test alignment options (left, center, right, float left/right)</p>
              <p>• Experiment with size controls (small, medium, large, original)</p>
              <p>• Adjust border radius for rounded corners or circle crop</p>
              <p>• Enable shadows with different intensities</p>
            </div>

            <div>
              <h3 className="font-semibold">3. Batch Upload Test:</h3>
              <p>• Select 5-10 images for batch upload</p>
              <p>• Watch individual progress bars for each image</p>
              <p>• Verify all images are inserted in sequence</p>
              <p>• Test undo functionality with multiple images</p>
            </div>

            <div>
              <h3 className="font-semibold">4. Advanced Features Test:</h3>
              <p>• Test drag-to-reorder in the preview grid</p>
              <p>• Apply different styles to different images</p>
              <p>• Use global alt text and captions</p>
              <p>• Test the tabbed interface (Upload vs Style tabs)</p>
            </div>

            <div>
              <h3 className="font-semibold">5. Responsive Design Test:</h3>
              <p>• Test float left/right images with text wrapping</p>
              <p>• Resize browser window to test mobile responsiveness</p>
              <p>• Verify images scale properly on different screen sizes</p>
            </div>

            <div>
              <h3 className="font-semibold">6. File Validation Test:</h3>
              <p>• Try uploading files larger than 5MB (should show error)</p>
              <p>• Try uploading non-image files (should show error)</p>
              <p>• Upload more than 10 images (should respect limit)</p>
            </div>
          </div>
        </div>

        {/* Expected Results */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-green-900 mb-4">Expected Results</h2>
          <div className="text-green-800 space-y-2">
            <p>✅ Multiple image selection works (file input and drag-drop)</p>
            <p>✅ Image preview grid shows all selected images</p>
            <p>✅ Individual image removal works before upload</p>
            <p>✅ Batch upload with individual progress tracking</p>
            <p>✅ Tabbed interface (Upload and Style tabs) functions correctly</p>
            <p>✅ Style presets apply correctly to images</p>
            <p>✅ Alignment options work (left, center, right, float left/right)</p>
            <p>✅ Size controls work (small, medium, large, original)</p>
            <p>✅ Border radius creates rounded corners and circles</p>
            <p>✅ Shadow effects apply with different intensities</p>
            <p>✅ Global alt text and captions apply to all images</p>
            <p>✅ Images display with applied styling in preview</p>
            <p>✅ Responsive design works on mobile devices</p>
            <p>✅ File validation works for multiple files</p>
            <p>✅ Undo/redo works with batch image insertion</p>
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-yellow-900 mb-4">Enhanced Feature Set</h2>
          <div className="text-yellow-800 space-y-2">
            <p>🔄 <strong>Previous Version:</strong> Basic single image upload with simple dialog</p>
            <p>✨ <strong>Enhanced Version:</strong> Professional multi-image upload with advanced styling:</p>
            <ul className="ml-6 mt-2 space-y-1">
              <li>• <strong>Multiple Image Selection:</strong> Select and upload up to 10 images at once</li>
              <li>• <strong>Batch Upload:</strong> Individual progress tracking for each image</li>
              <li>• <strong>Advanced Styling:</strong> Alignment, size, borders, shadows, shapes</li>
              <li>• <strong>Style Presets:</strong> Pre-configured styles for common use cases</li>
              <li>• <strong>Tabbed Interface:</strong> Separate upload and styling workflows</li>
              <li>• <strong>Image Management:</strong> Remove individual images before upload</li>
              <li>• <strong>Real-time Preview:</strong> See styling changes immediately</li>
              <li>• <strong>Responsive Design:</strong> Optimized for all screen sizes</li>
              <li>• <strong>Enhanced UX:</strong> Drag-and-drop, progress indicators, error handling</li>
            </ul>
          </div>
        </div>

        {/* Raw Content Display */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Raw HTML Content</h2>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap break-all bg-gray-100 p-4 rounded border overflow-auto max-h-64">
            {content}
          </pre>
        </div>

        {/* Technical Details */}
        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Enhanced Technical Implementation</h2>
          <div className="text-gray-700 space-y-2 text-sm">
            <p><strong>Enhanced Media Models:</strong> Extended ImageModel with ImageStyling interface</p>
            <p><strong>Batch Upload Service:</strong> MediaUploadService with concurrent upload support</p>
            <p><strong>Advanced UI Components:</strong> Tabbed ImageUploadDialog with styling controls</p>
            <p><strong>Multiple Image Handling:</strong> Updated handleImageInsert for batch operations</p>
            <p><strong>Style Engine:</strong> Dynamic CSS generation for image styling options</p>
            <p><strong>Preview Enhancement:</strong> Real-time styling preview with responsive design</p>
            <p><strong>Performance:</strong> Optimized with concurrency limits and progress tracking</p>
            <p><strong>Accessibility:</strong> Enhanced with proper ARIA labels and keyboard navigation</p>
            <p><strong>Type Safety:</strong> Full TypeScript coverage for all styling options</p>
          </div>
        </div>
      </div>
    </div>
  );
}

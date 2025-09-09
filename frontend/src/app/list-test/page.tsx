'use client';

import React, { useState } from 'react';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import ContentPreview from '@/components/admin/editor/ContentPreview';

export default function ListTestPage() {
  const [content, setContent] = useState(`
<p>Test list functionality:</p>
<ul>
  <li>First bullet point</li>
  <li>Second bullet point with <strong>bold text</strong></li>
  <li>Third bullet point
    <ul>
      <li>Nested bullet point</li>
      <li>Another nested item</li>
    </ul>
  </li>
</ul>
<ol>
  <li>First numbered item</li>
  <li>Second numbered item with <em>italic text</em></li>
  <li>Third numbered item
    <ol>
      <li>Nested numbered item</li>
      <li>Another nested numbered item</li>
    </ol>
  </li>
</ol>
<p>Mixed lists:</p>
<ul>
  <li>Bullet point</li>
  <li>Another bullet with nested numbers:
    <ol>
      <li>Nested number one</li>
      <li>Nested number two</li>
    </ol>
  </li>
</ul>
  `.trim());

  const [validationErrors, setValidationErrors] = useState({});

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">List Rendering Test</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Editor Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">ContentEditor</h2>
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
          <h2 className="text-lg font-semibold text-blue-900 mb-4">List Testing Instructions</h2>
          <div className="text-blue-800 space-y-3">
            <div>
              <h3 className="font-semibold">1. Bullet List Test:</h3>
              <p>• Click the bullet list button in the toolbar</p>
              <p>• Type some text and press Enter to create new list items</p>
              <p>• Verify bullets appear correctly in the preview</p>
            </div>
            
            <div>
              <h3 className="font-semibold">2. Numbered List Test:</h3>
              <p>• Click the numbered list button in the toolbar</p>
              <p>• Type some text and press Enter to create new numbered items</p>
              <p>• Verify numbers appear sequentially in the preview</p>
            </div>
            
            <div>
              <h3 className="font-semibold">3. Nested List Test:</h3>
              <p>• Create a list item and press Tab to indent (if supported)</p>
              <p>• Or manually create nested lists in the editor</p>
              <p>• Verify nested lists have proper indentation and different bullet styles</p>
            </div>
            
            <div>
              <h3 className="font-semibold">4. Mixed Content Test:</h3>
              <p>• Add formatting (bold, italic) to list items</p>
              <p>• Mix lists with other content (paragraphs, headings)</p>
              <p>• Verify all content renders correctly in the preview</p>
            </div>
          </div>
        </div>

        {/* Expected Results */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-green-900 mb-4">Expected Results</h2>
          <div className="text-green-800 space-y-2">
            <p>✅ Bullet lists display with proper disc bullets</p>
            <p>✅ Numbered lists display with sequential numbers (1, 2, 3...)</p>
            <p>✅ Nested bullet lists use circle and square bullets</p>
            <p>✅ Nested numbered lists use letters (a, b, c...) and roman numerals</p>
            <p>✅ List items have proper spacing and indentation</p>
            <p>✅ Lists integrate well with other formatted content</p>
            <p>✅ Preview matches the editor appearance</p>
          </div>
        </div>

        {/* Raw Content Display */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Raw HTML Content</h2>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap break-all bg-gray-100 p-4 rounded border overflow-auto max-h-64">
            {content}
          </pre>
        </div>
      </div>
    </div>
  );
}

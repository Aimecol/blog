'use client';

import React, { useState } from 'react';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import ContentPreview from '@/components/admin/editor/ContentPreview';

export default function CursorTestPage() {
  const [content, setContent] = useState('<p>Test cursor behavior by typing here. Try selecting text and applying formatting.</p>');
  const [validationErrors, setValidationErrors] = useState({});

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Cursor Position & Text Input Test</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">ContentEditor Test</h2>
          <ContentEditor
            content={content}
            onContentChange={handleContentChange}
            validationErrors={validationErrors}
          />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Test Instructions</h2>
          <div className="text-blue-800 space-y-3">
            <div>
              <h3 className="font-semibold">1. Manual Typing Test:</h3>
              <p>• Type characters one by one - cursor should stay in position</p>
              <p>• Type words and sentences - no cursor jumping</p>
              <p>• Press Enter for line breaks - cursor should move naturally</p>
            </div>
            
            <div>
              <h3 className="font-semibold">2. Text Selection Test:</h3>
              <p>• Click and drag to select text with mouse</p>
              <p>• Use Shift+Arrow keys to select text</p>
              <p>• Double-click to select words</p>
              <p>• Triple-click to select paragraphs</p>
            </div>
            
            <div>
              <h3 className="font-semibold">3. Formatting Test:</h3>
              <p>• Select text and click Bold button</p>
              <p>• Select text and apply Italic formatting</p>
              <p>• Try other formatting options (underline, lists, etc.)</p>
              <p>• Verify formatting applies to selected text only</p>
            </div>
            
            <div>
              <h3 className="font-semibold">4. Expected Results:</h3>
              <p className="text-green-700">✅ Cursor maintains position during typing</p>
              <p className="text-green-700">✅ Text selection works reliably</p>
              <p className="text-green-700">✅ Formatting applies to selected text</p>
              <p className="text-green-700">✅ No cursor jumps or selection loss</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Content Output</h2>
          <div className="bg-gray-100 p-4 rounded border">
            <h3 className="font-medium mb-2">Raw Content:</h3>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap break-all">
              {content}
            </pre>
          </div>
          <div className="mt-4 bg-gray-100 p-4 rounded border overflow-hidden">
            <h3 className="font-medium mb-2">Rendered Preview:</h3>
            <ContentPreview
              content={content}
              className="max-w-full overflow-hidden"
            />
          </div>
        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-yellow-900 mb-4">Known Issues (Should be Fixed)</h2>
          <div className="text-yellow-800 space-y-2">
            <p>❌ <del>Cursor jumping to end after each character typed</del> - FIXED</p>
            <p>❌ <del>Inability to select text with mouse drag</del> - FIXED</p>
            <p>❌ <del>Selection being lost immediately after making it</del> - FIXED</p>
            <p>❌ <del>Keyboard selection (Shift+arrows) not working</del> - FIXED</p>
            <p>❌ <del>Cannot apply formatting to selected text</del> - FIXED</p>
            <p>❌ <del>Formatting being applied to wrong position</del> - FIXED</p>
            <p>❌ <del>Toolbar buttons not responding when text selected</del> - FIXED</p>
          </div>
        </div>
      </div>
    </div>
  );
}

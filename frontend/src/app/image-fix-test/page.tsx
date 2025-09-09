'use client';

import React, { useState } from 'react';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import ContentPreview from '@/components/admin/editor/ContentPreview';

export default function ImageFixTestPage() {
  const [content, setContent] = useState(`
<p>Test the fixed image upload functionality:</p>
<p>This page specifically tests the fix for the "InvalidNodeTypeError: Failed to execute 'setStartAfter' on 'Range'" error.</p>
<p>Try uploading multiple images to verify the cursor positioning works correctly.</p>
  `.trim());

  const [validationErrors, setValidationErrors] = useState({});

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Image Upload Fix Test</h1>
        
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

        {/* Fix Details */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Bug Fix Details</h2>
          <div className="text-blue-800 space-y-3">
            <div>
              <h3 className="font-semibold">Issue Fixed:</h3>
              <p className="font-mono text-sm bg-red-100 p-2 rounded mt-2">
                InvalidNodeTypeError: Failed to execute 'setStartAfter' on 'Range': the given Node has no parent.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold">Root Cause:</h3>
              <p>• DocumentFragment nodes don't have a parent once inserted into the DOM</p>
              <p>• Trying to set cursor position after a fragment that no longer exists</p>
              <p>• Race condition between DOM insertion and cursor positioning</p>
            </div>
            
            <div>
              <h3 className="font-semibold">Solution Implemented:</h3>
              <p>• Track individual inserted elements instead of using DocumentFragment</p>
              <p>• Insert images one by one with proper parent node checking</p>
              <p>• Added comprehensive error handling with fallback cursor positioning</p>
              <p>• Type safety improvements with proper HTMLElement typing</p>
            </div>
            
            <div>
              <h3 className="font-semibold">Test Instructions:</h3>
              <p>• Click the image button and upload multiple images</p>
              <p>• Verify no console errors appear</p>
              <p>• Check that cursor is positioned correctly after insertion</p>
              <p>• Test with different image counts (1, 3, 5, 10 images)</p>
              <p>• Verify undo/redo functionality works properly</p>
            </div>
          </div>
        </div>

        {/* Expected Results */}
        <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-green-900 mb-4">Expected Results After Fix</h2>
          <div className="text-green-800 space-y-2">
            <p>✅ No "InvalidNodeTypeError" in console</p>
            <p>✅ Multiple images upload successfully</p>
            <p>✅ Cursor positioned correctly after image insertion</p>
            <p>✅ Images appear in the correct order</p>
            <p>✅ Proper spacing between multiple images</p>
            <p>✅ Undo/redo works with batch image insertion</p>
            <p>✅ No DOM manipulation errors</p>
            <p>✅ Fallback cursor positioning works if primary method fails</p>
          </div>
        </div>

        {/* Technical Implementation */}
        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Technical Fix Implementation</h2>
          <div className="text-gray-700 space-y-3 text-sm">
            <div>
              <h3 className="font-semibold">Before (Problematic Code):</h3>
              <pre className="bg-red-100 p-3 rounded mt-2 overflow-x-auto">
{`const fragment = document.createDocumentFragment();
// ... add images to fragment
range.insertNode(fragment);
newRange.setStartAfter(fragment.lastChild || fragment); // ERROR!`}
              </pre>
            </div>
            
            <div>
              <h3 className="font-semibold">After (Fixed Code):</h3>
              <pre className="bg-green-100 p-3 rounded mt-2 overflow-x-auto">
{`let lastInsertedElement: HTMLElement | null = null;
// Insert images individually
if (index === 0) {
  range.insertNode(imageElement);
  lastInsertedElement = imageElement;
} else {
  if (lastInsertedElement?.parentNode) {
    lastInsertedElement.parentNode.insertBefore(imageElement, lastInsertedElement.nextSibling);
    lastInsertedElement = imageElement;
  }
}
// Safe cursor positioning with error handling
if (lastInsertedElement && (lastInsertedElement as HTMLElement).parentNode) {
  try {
    newRange.setStartAfter(lastInsertedElement as HTMLElement);
  } catch (rangeError) {
    // Fallback positioning
  }
}`}
              </pre>
            </div>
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

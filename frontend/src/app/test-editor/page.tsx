'use client';

import React, { useState } from 'react';
import ContentEditor from '@/components/admin/editor/ContentEditor';
import ContentPreview from '@/components/admin/editor/ContentPreview';

export default function TestEditorPage() {
  const [content, setContent] = useState('<p>Test the formatting functionality:</p><ul><li>Try <strong>bold</strong>, <em>italic</em>, <u>underline</u></li><li>Test lists and indentation</li><li>Add blockquotes and code blocks</li><li>Insert images, links, and tables</li></ul>');
  const [validationErrors, setValidationErrors] = useState({});

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    console.log('Content changed:', newContent);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">ContentEditor Test Page</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Rich Text Editor</h2>
          <ContentEditor
            content={content}
            onContentChange={handleContentChange}
            validationErrors={validationErrors}
          />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Content Output</h2>
          <div className="bg-gray-100 p-4 rounded border">
            <h3 className="font-medium mb-2">Raw HTML:</h3>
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

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">Testing Instructions</h2>
          <div className="text-blue-800 space-y-2">
            <p><strong>Text Formatting:</strong> Select text and use toolbar buttons for bold, italic, underline, strikethrough</p>
            <p><strong>Lists:</strong> Click bullet or numbered list buttons to create lists</p>
            <p><strong>Alignment:</strong> Use alignment buttons to align text left, center, right, or justify</p>
            <p><strong>Headings:</strong> Use heading dropdown to apply H1-H6 styles</p>
            <p><strong>Structure:</strong> Add blockquotes, code blocks, and horizontal rules</p>
            <p><strong>Media:</strong> Insert images, links, tables, and videos using media buttons</p>
            <p><strong>Indentation:</strong> Use indent/outdent buttons to adjust text indentation</p>
            <p><strong>Colors:</strong> Change text color and font size using the respective controls</p>
            <p><strong>Clear Format:</strong> Remove all formatting from selected text</p>
            <p><strong>Undo/Redo:</strong> Use Ctrl+Z and Ctrl+Shift+Z or toolbar buttons</p>
          </div>
        </div>
      </div>
    </div>
  );
}

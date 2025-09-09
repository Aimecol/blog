'use client';

import React, { useState, useRef, useCallback } from 'react';

export default function SimpleEditorTest() {
  const [content, setContent] = useState('<p>Simple test content</p>');
  const contentEditableRef = useRef<HTMLDivElement>(null);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    console.log('Content changed:', newContent);
  };

  const handleBold = useCallback(() => {
    try {
      if (!contentEditableRef.current) {
        console.warn('ContentEditable ref not available');
        return;
      }

      contentEditableRef.current.focus();
      const success = document.execCommand('bold', false);
      
      if (success) {
        // Save content after a small delay
        setTimeout(() => {
          if (contentEditableRef.current) {
            const newContent = contentEditableRef.current.innerHTML;
            handleContentChange(newContent);
          }
        }, 10);
      } else {
        console.warn('Bold command failed');
      }
    } catch (error) {
      console.error('Failed to apply bold formatting:', error);
    }
  }, []);

  const handleInput = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const newContent = target.innerHTML;
    handleContentChange(newContent);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Simple Editor Test</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="mb-4">
            <button
              onClick={handleBold}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Bold
            </button>
          </div>
          
          <div
            ref={contentEditableRef}
            contentEditable
            onInput={handleInput}
            className="w-full min-h-32 border border-gray-300 rounded p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Content Output</h2>
          <pre className="text-sm text-gray-700 whitespace-pre-wrap break-all bg-gray-100 p-4 rounded">
            {content}
          </pre>
        </div>
      </div>
    </div>
  );
}

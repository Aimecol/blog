'use client';

import React, { useEffect, useCallback } from 'react';
import { useContentProcessor } from '@/hooks/useContentProcessor';

interface ValidationErrors {
  content?: string;
}

interface EditorContentProps {
  content: string;
  contentEditableRef: React.RefObject<HTMLDivElement | null>;
  isTyping: boolean;
  setIsTyping: (typing: boolean) => void;
  lastContent: string;
  setLastContent: (content: string) => void;
  onContentChange: (content: string) => void;
  contentUpdateTimeoutRef: React.MutableRefObject<NodeJS.Timeout | null>;
  saveToHistory: (content: string) => void;
  validationErrors: ValidationErrors;
  setTextareaRef?: (ref: HTMLTextAreaElement | null) => void;
}

const EditorContent: React.FC<EditorContentProps> = ({
  content,
  contentEditableRef,
  isTyping,
  setIsTyping,
  lastContent,
  setLastContent,
  onContentChange,
  contentUpdateTimeoutRef,
  saveToHistory,
  validationErrors,
  setTextareaRef
}) => {
  const { processContentWithDebounce, processInternalToHtml, processHtmlToInternal } = useContentProcessor();

  // Set up the mock textarea interface for contentEditable
  useEffect(() => {
    if (contentEditableRef.current && setTextareaRef) {
      const el = contentEditableRef.current;
      
      // Store the original focus method to avoid infinite recursion
      const originalFocus = el.focus.bind(el);

      // Create a mock textarea-like interface for the contentEditable div
      const mockTextarea = Object.assign(el, {
        value: content,
        selectionStart: 0,
        selectionEnd: 0,
        setSelectionRange(start: number, end: number) {
          const selection = window.getSelection();
          if (!selection) return;

          // Ensure the element has a text node
          if (!el.firstChild) {
            el.textContent = content;
          }

          const textLength = el.textContent?.length ?? 0;
          const safeStart = Math.min(start, textLength);
          const safeEnd = Math.min(end, textLength);

          try {
            const range = document.createRange();
            range.setStart(el.firstChild!, safeStart);
            range.setEnd(el.firstChild!, safeEnd);
            selection.removeAllRanges();
            selection.addRange(range);
          } catch (err) {
            console.warn('Selection range error:', err);
          }
        },
        focus() {
          originalFocus();
        }
      }) as unknown as HTMLTextAreaElement;

      setTextareaRef(mockTextarea);

      return () => {
        setTextareaRef(null);
      };
    }
  }, [setTextareaRef, content, contentEditableRef]);

  // Initialize content only once when component mounts or when content changes externally
  useEffect(() => {
    if (contentEditableRef.current && !isTyping) {
      const currentContent = contentEditableRef.current.innerHTML;
      const processedContent = processInternalToHtml(content);

      // Only update if the content is significantly different (not just formatting differences)
      if (currentContent !== processedContent && content !== lastContent) {
        // Save cursor position before updating
        const selection = window.getSelection();
        let savedRange: Range | null = null;

        if (selection && selection.rangeCount > 0) {
          savedRange = selection.getRangeAt(0).cloneRange();
        }

        // Update content without using dangerouslySetInnerHTML
        contentEditableRef.current.innerHTML = processedContent;

        // Restore cursor position after a minimal delay
        if (savedRange) {
          setTimeout(() => {
            try {
              if (contentEditableRef.current && selection) {
                selection.removeAllRanges();
                selection.addRange(savedRange);
              }
            } catch (err) {
              console.warn('Could not restore cursor position:', err);
              // Fallback: place cursor at the end
              if (contentEditableRef.current && selection) {
                const range = document.createRange();
                range.selectNodeContents(contentEditableRef.current);
                range.collapse(false);
                selection.removeAllRanges();
                selection.addRange(range);
              }
            }
          }, 0);
        }
      }
    }
  }, [content, isTyping, lastContent, contentEditableRef, processInternalToHtml]);

  const handleInput = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const htmlContent = e.currentTarget.innerHTML;
    setIsTyping(true);

    // Clear any existing timeout to prevent race conditions
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }

    // Debounce content processing to avoid interfering with typing
    contentUpdateTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);

      // Process the content and update state
      const processedContent = processHtmlToInternal(htmlContent);
      if (processedContent !== lastContent) {
        onContentChange(processedContent);
        setLastContent(processedContent);
      }
    }, 300); // Longer debounce to allow for natural typing
  }, [processHtmlToInternal, onContentChange, lastContent, setLastContent, contentUpdateTimeoutRef, setIsTyping]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    // Set typing state for any key that could change content
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      setIsTyping(true);
    }

    // Special handling for Enter key
    if (e.key === 'Enter') {
      // Allow natural line break behavior
      setIsTyping(true);
    }
  }, [setIsTyping]);

  const handleFocus = useCallback(() => {
    // Don't change typing state on focus to avoid cursor jumps
    // Clear any pending content updates
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }
  }, [contentUpdateTimeoutRef]);

  const handleBlur = useCallback(() => {
    setIsTyping(false);

    // Clear any pending timeouts
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }

    // Ensure final content sync on blur
    if (contentEditableRef.current) {
      const htmlContent = contentEditableRef.current.innerHTML;
      const processedContent = processHtmlToInternal(htmlContent);

      if (processedContent !== lastContent) {
        onContentChange(processedContent);
        setLastContent(processedContent);
      }
    }
  }, [setIsTyping, contentEditableRef, processHtmlToInternal, onContentChange, lastContent, setLastContent, contentUpdateTimeoutRef]);

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    
    // Modern approach to insert text
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      const textNode = document.createTextNode(text);
      range.insertNode(textNode);
      range.setStartAfter(textNode);
      range.setEndAfter(textNode);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }, []);

  // Initialize content on mount
  useEffect(() => {
    if (contentEditableRef.current && contentEditableRef.current.innerHTML === '') {
      contentEditableRef.current.innerHTML = processInternalToHtml(content);
    }
  }, []);

  return (
    <div
      ref={contentEditableRef}
      contentEditable
      role="textbox"
      aria-multiline="true"
      aria-label="Blog post content editor"
      onInput={handleInput}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseUp={() => {
        // Mouse interactions handled
      }}
      onKeyUp={() => {
        // Key interactions handled
      }}
      onPaste={handlePaste}
      className={`content-editor w-full min-h-96 border-none outline-none text-gray-900 leading-relaxed ${
        validationErrors.content ? 'text-red-600' : ''
      }`}
      style={{
        minHeight: '24rem',
        padding: '1.5rem',
        lineHeight: 1.7,
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: '16px',
        color: '#1f2937',
        background: 'transparent'
      }}
      suppressContentEditableWarning={true}
    />
  );
};

export default EditorContent;

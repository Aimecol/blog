import { useState, useRef, useCallback } from 'react';

interface UseEditorContentProps {
  initialContent: string;
  onContentChange: (content: string) => void;
  debounceMs?: number;
}

export const useEditorContent = ({ 
  initialContent, 
  onContentChange, 
  debounceMs = 150 
}: UseEditorContentProps) => {
  const [content, setContent] = useState(initialContent);
  const [isTyping, setIsTyping] = useState(false);
  const [lastContent, setLastContent] = useState(initialContent);
  const contentUpdateTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialRender = useRef(true);

  const processHtmlContent = useCallback((htmlContent: string): string => {
    // Simplified content processing - much cleaner than the original
    return htmlContent
      // Convert div breaks to newlines
      .replace(/<div><br\s*\/?><\/div>/g, '\n')
      .replace(/<div><\/div>/g, '\n')
      .replace(/<br\s*\/?>/g, '\n')
      // Clean up extra whitespace
      .replace(/\n\s*\n/g, '\n')
      .trim();
  }, []);

  const debouncedContentChange = useCallback((htmlContent: string) => {
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }
    
    contentUpdateTimeoutRef.current = setTimeout(() => {
      const processedContent = processHtmlContent(htmlContent);
      if (processedContent !== lastContent) {
        setLastContent(processedContent);
        onContentChange(processedContent);
      }
      setIsTyping(false);
    }, debounceMs);
  }, [processHtmlContent, lastContent, onContentChange, debounceMs]);

  const handleContentUpdate = useCallback((htmlContent: string) => {
    setIsTyping(true);
    debouncedContentChange(htmlContent);
  }, [debouncedContentChange]);

  const clearContentTimeout = useCallback(() => {
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }
  }, []);

  return {
    content,
    setContent,
    isTyping,
    setIsTyping,
    lastContent,
    setLastContent,
    isInitialRender,
    handleContentUpdate,
    clearContentTimeout,
    processHtmlContent
  };
};

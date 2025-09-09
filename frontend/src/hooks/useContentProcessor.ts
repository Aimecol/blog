import { useCallback, useMemo } from 'react';

export const useContentProcessor = () => {
  // Memoized HTML processing patterns
  const htmlPatterns = useMemo(() => ({
    lineBreaks: [
      { pattern: /<div><br><\/div>/g, replacement: '\n' },
      { pattern: /<div><br\s*\/?><\/div>/g, replacement: '\n' },
      { pattern: /<div>\s*<\/div>/g, replacement: '\n' },
      { pattern: /<div>/g, replacement: '\n' },
      { pattern: /<\/div>/g, replacement: '' },
      { pattern: /<br\s*\/?>/g, replacement: '\n' },
      { pattern: /<p><br\s*\/?><\/p>/g, replacement: '\n' },
      { pattern: /<p>\s*<\/p>/g, replacement: '\n' },
      { pattern: /<p>/g, replacement: '\n' },
      { pattern: /<\/p>/g, replacement: '' }
    ],
    formatting: [
      { pattern: /<b>/g, replacement: '<strong>' },
      { pattern: /<\/b>/g, replacement: '</strong>' },
      { pattern: /<i>/g, replacement: '<em>' },
      { pattern: /<\/i>/g, replacement: '</em>' }
    ],
    entities: [
      { pattern: /&nbsp;/g, replacement: ' ' },
      { pattern: /&amp;/g, replacement: '&' },
      { pattern: /&lt;(?!\/?(strong|em|u|del|h[1-6]|ul|ol|li|blockquote|code|pre))/g, replacement: '<' },
      { pattern: /&gt;(?<!\/?(strong|em|u|del|h[1-6]|ul|ol|li|blockquote|code|pre)&gt;)/g, replacement: '>' }
    ],
    markdown: [
      { pattern: /\*\*(.*?)\*\*/g, replacement: '<strong>$1</strong>' },
      { pattern: /(?<!\*)\*([^*]+)\*(?!\*)/g, replacement: '<em>$1</em>' },
      { pattern: /~~(.*?)~~/g, replacement: '<del>$1</del>' }
    ],
    headings: [
      { pattern: /^#{6}\s(.+)$/gm, replacement: '<h6>$1</h6>' },
      { pattern: /^#{5}\s(.+)$/gm, replacement: '<h5>$1</h5>' },
      { pattern: /^#{4}\s(.+)$/gm, replacement: '<h4>$1</h4>' },
      { pattern: /^#{3}\s(.+)$/gm, replacement: '<h3>$1</h3>' },
      { pattern: /^#{2}\s(.+)$/gm, replacement: '<h2>$1</h2>' },
      { pattern: /^#{1}\s(.+)$/gm, replacement: '<h1>$1</h1>' }
    ]
  }), []);

  // Process HTML content to internal format
  const processHtmlToInternal = useCallback((htmlContent: string): string => {
    let processed = htmlContent;

    // Apply line break patterns
    htmlPatterns.lineBreaks.forEach(({ pattern, replacement }) => {
      processed = processed.replace(pattern, replacement);
    });

    // Apply formatting patterns
    htmlPatterns.formatting.forEach(({ pattern, replacement }) => {
      processed = processed.replace(pattern, replacement);
    });

    // Apply entity patterns
    htmlPatterns.entities.forEach(({ pattern, replacement }) => {
      processed = processed.replace(pattern, replacement);
    });

    return processed.trim();
  }, [htmlPatterns]);

  // Process internal content to display HTML
  const processInternalToHtml = useCallback((content: string): string => {
    let processed = content;

    // Extract and preserve HTML tags
    const htmlTagPattern = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^<>]*>/g;
    const htmlTags: string[] = [];
    let match;
    let index = 0;

    while ((match = htmlTagPattern.exec(content)) !== null) {
      htmlTags.push(match[0]);
      processed = processed.replace(match[0], `__HTML_TAG_${index}__`);
      index++;
    }

    // Escape remaining content
    processed = processed
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Restore HTML tags
    htmlTags.forEach((tag, i) => {
      processed = processed.replace(`__HTML_TAG_${i}__`, tag);
    });

    // Convert line breaks to HTML
    processed = processed.replace(/\n/g, '<br>');

    // Apply markdown formatting
    htmlPatterns.markdown.forEach(({ pattern, replacement }) => {
      processed = processed.replace(pattern, replacement);
    });

    // Apply heading patterns
    htmlPatterns.headings.forEach(({ pattern, replacement }) => {
      processed = processed.replace(pattern, replacement);
    });

    return processed;
  }, [htmlPatterns]);

  // Sanitize content for security
  const sanitizeContent = useCallback((content: string): string => {
    // Remove potentially dangerous tags and attributes
    const dangerousTags = /<(script|iframe|object|embed|form|input|textarea|select|button)[^>]*>.*?<\/\1>/gi;
    const dangerousAttributes = /(on\w+|javascript:|data:text\/html)/gi;
    
    return content
      .replace(dangerousTags, '')
      .replace(dangerousAttributes, '');
  }, []);

  // Debounced content processing
  const processContentWithDebounce = useCallback((
    htmlContent: string,
    onContentChange: (content: string) => void,
    lastContent: string,
    timeoutRef: React.MutableRefObject<NodeJS.Timeout | null>,
    debounceMs: number = 150
  ) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const processedContent = processHtmlToInternal(htmlContent);
      const sanitizedContent = sanitizeContent(processedContent);
      
      if (sanitizedContent !== lastContent) {
        onContentChange(sanitizedContent);
      }
    }, debounceMs);
  }, [processHtmlToInternal, sanitizeContent]);

  return {
    processHtmlToInternal,
    processInternalToHtml,
    sanitizeContent,
    processContentWithDebounce
  };
};

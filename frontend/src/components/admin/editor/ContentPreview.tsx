'use client';

import React from 'react';

interface ContentPreviewProps {
  content: string;
  className?: string;
}

const ContentPreview: React.FC<ContentPreviewProps> = ({ 
  content, 
  className = '' 
}) => {
  // Process content to ensure proper rendering with container constraints
  const processContentForPreview = (htmlContent: string): string => {
    let processed = htmlContent;

    // Basic cleanup for better rendering
    processed = processed
      // Fix any malformed empty list items
      .replace(/<li>\s*<\/li>/g, '<li>&nbsp;</li>')
      // Ensure proper spacing between consecutive lists
      .replace(/<\/ul>\s*<ul>/g, '</ul><ul>')
      .replace(/<\/ol>\s*<ol>/g, '</ol><ol>')
      // Process images with container-aware styling
      .replace(/<img([^>]*?)>/g, (match, attributes) => {
        // Extract existing style attribute if present
        const styleMatch = attributes.match(/style="([^"]*?)"/);
        const existingStyles = styleMatch ? styleMatch[1] : '';

        // Remove existing style attribute to avoid duplication
        const cleanAttributes = attributes.replace(/style="[^"]*?"/, '').trim();

        // Combine existing styles with container-safe defaults
        const containerSafeStyles = [
          'max-width: 100%',
          'height: auto',
          'display: block',
          'margin: 0.5rem auto', // Center by default
          'box-sizing: border-box',
          existingStyles
        ].filter(Boolean).join('; ');

        return `<img ${cleanAttributes} style="${containerSafeStyles}" class="preview-image">`;
      })
      // Ensure figures (image with caption) have proper styling
      .replace(/<figure([^>]*?)>/g, (match, attributes) => {
        const styleMatch = attributes.match(/style="([^"]*?)"/);
        const existingStyles = styleMatch ? styleMatch[1] : '';
        const cleanAttributes = attributes.replace(/style="[^"]*?"/, '').trim();

        const figureStyles = [
          'margin: 1rem 0',
          'text-align: center',
          'max-width: 100%',
          'overflow: hidden',
          existingStyles
        ].filter(Boolean).join('; ');

        return `<figure ${cleanAttributes} style="${figureStyles}" class="preview-figure">`;
      })
      .replace(/<figcaption([^>]*?)>/g, '<figcaption$1 style="font-size: 0.875rem; color: #6b7280; margin-top: 0.5rem; font-style: italic; line-height: 1.4;" class="preview-caption">')
      // Clean up excessive whitespace
      .replace(/\s+/g, ' ')
      .trim();

    return processed;
  };

  const processedContent = processContentForPreview(content);

  return (
    <div 
      className={`content-preview ${className}`}
      dangerouslySetInnerHTML={{ 
        __html: processedContent 
      }}
    />
  );
};

export default ContentPreview;

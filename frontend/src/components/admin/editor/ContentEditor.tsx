'use client';

import React, { useEffect, useCallback, useState, useRef } from 'react';
import EditorToolbar from './EditorToolbar';
import EditorContent from './EditorContent';
import EditorDropdowns from './EditorDropdowns';
import ImageUploadDialog from './ImageUploadDialog';
import { useEditorState } from '@/hooks/useEditorState';
import { useAutoSave } from '@/hooks/useAutoSave';
import { EDITOR_STYLES } from '@/constants/editorConfig';
import { ImageModel, ImageStyling, ImageLayout } from '@/types/media';

interface ValidationErrors {
  content?: string;
}

interface ContentEditorProps {
  content: string;
  onContentChange: (content: string) => void;
  setTextareaRef?: (ref: HTMLTextAreaElement | null) => void;
  validationErrors?: ValidationErrors;
}

const ContentEditor: React.FC<ContentEditorProps> = ({
  content,
  onContentChange,
  setTextareaRef,
  validationErrors = {}
}) => {
  // Image upload dialog state
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);

  // Sticky toolbar state
  const [isToolbarSticky, setIsToolbarSticky] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);

  // Use the custom editor state hook
  const editorState = useEditorState({
    initialContent: content,
    onContentChange
  });

  // Auto-save functionality
  const { forceAutoSave } = useAutoSave({
    content: editorState.content,
    onSave: async (content) => {
      // Auto-save logic here - could save to localStorage or API
      console.log('Auto-saving content:', content);
    },
    intervalMs: 30000, // 30 seconds
    enabled: true
  });

  // Sticky toolbar functionality
  useEffect(() => {
    const handleScroll = () => {
      if (!toolbarRef.current || !editorContainerRef.current) return;

      const toolbarRect = toolbarRef.current.getBoundingClientRect();
      const containerRect = editorContainerRef.current.getBoundingClientRect();

      // Check if toolbar should be sticky
      const shouldBeSticky = containerRect.top <= 0 && containerRect.bottom > toolbarRect.height;

      setIsToolbarSticky(shouldBeSticky);
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial check
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Helper function to save content to history after formatting
  const saveFormattingToHistory = useCallback(() => {
    try {
      // Use setTimeout to ensure DOM updates are complete
      setTimeout(() => {
        try {
          if (editorState.contentEditableRef.current) {
            const content = editorState.contentEditableRef.current.innerHTML;

            // Validate content before saving
            if (content !== null && content !== undefined) {
              editorState.saveToHistory(content);
              editorState.updateContent(content);
            }
          }
        } catch (innerError) {
          console.warn('Failed to save content to history:', innerError);
        }
      }, 10); // Small delay to ensure DOM is updated
    } catch (error) {
      console.warn('Failed to schedule content save:', error);
    }
  }, [editorState]);

  // Helper function to focus editor and maintain selection
  const focusEditor = useCallback(() => {
    try {
      if (editorState.contentEditableRef.current) {
        editorState.contentEditableRef.current.focus();
      }
    } catch (error) {
      console.warn('Failed to focus editor:', error);
    }
  }, [editorState]);

  // Helper function to detect current formatting at cursor position
  const updateFormattingState = useCallback(() => {
    try {
      if (!editorState.contentEditableRef.current) return;

      let alignment: 'left' | 'center' | 'right' | 'justify' = 'left';
      let heading: 'none' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' = 'none';

      // Detect alignment with error handling
      try {
        if (document.queryCommandState('justifyCenter')) {
          alignment = 'center';
        } else if (document.queryCommandState('justifyRight')) {
          alignment = 'right';
        } else if (document.queryCommandState('justifyFull')) {
          alignment = 'justify';
        }
      } catch (alignError) {
        console.warn('Failed to detect alignment:', alignError);
      }

      // Detect heading level with error handling
      try {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          let element = selection.getRangeAt(0).commonAncestorContainer;

          // Find the closest element node
          while (element && element.nodeType !== Node.ELEMENT_NODE && element.parentNode) {
            element = element.parentNode;
          }

          if (element && element.nodeType === Node.ELEMENT_NODE) {
            const tagName = (element as Element).tagName?.toLowerCase();
            if (tagName && ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) {
              heading = tagName as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
            }
          }
        }
      } catch (headingError) {
        console.warn('Failed to detect heading:', headingError);
      }

      // Detect text formatting with error handling
      let bold = false, italic = false, underline = false, strikethrough = false;
      try {
        bold = document.queryCommandState('bold');
        italic = document.queryCommandState('italic');
        underline = document.queryCommandState('underline');
        strikethrough = document.queryCommandState('strikeThrough');
      } catch (formatError) {
        console.warn('Failed to detect text formatting:', formatError);
      }

      const formatState = {
        bold,
        italic,
        underline,
        strikethrough,
        alignment,
        fontSize: editorState.editorFormat.fontSize, // Keep current
        textColor: editorState.editorFormat.textColor, // Keep current
        heading
      };

      editorState.updateFormat(formatState);
    } catch (error) {
      console.warn('Failed to update formatting state:', error);
    }
  }, [editorState]);

  // 1. HIGHEST PRIORITY: Text formatting (bold, italic, underline, strikethrough)
  const handleTextFormat = useCallback((format: 'bold' | 'italic' | 'underline' | 'strikethrough') => {
    try {
      if (!editorState.contentEditableRef.current) {
        console.warn('ContentEditable ref not available for text formatting');
        return;
      }

      const commandMap = {
        bold: 'bold',
        italic: 'italic',
        underline: 'underline',
        strikethrough: 'strikeThrough'
      };

      // Focus the editor first
      focusEditor();

      // Apply the formatting command
      const success = document.execCommand(commandMap[format], false);

      if (success) {
        // Save to history with delay to ensure DOM is updated
        saveFormattingToHistory();

        // Update formatting state to reflect actual DOM state
        setTimeout(() => {
          updateFormattingState();
        }, 20);
      } else {
        console.warn(`execCommand failed for ${format} formatting`);
      }
    } catch (error) {
      console.error(`Failed to apply ${format} formatting:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  const handleAlignment = useCallback((alignment: 'left' | 'center' | 'right' | 'justify') => {
    try {
      if (!editorState.contentEditableRef.current) {
        console.warn('ContentEditable ref not available for alignment');
        return;
      }

      const commandMap = {
        left: 'justifyLeft',
        center: 'justifyCenter',
        right: 'justifyRight',
        justify: 'justifyFull'
      };

      focusEditor();
      const success = document.execCommand(commandMap[alignment], false);

      if (success) {
        saveFormattingToHistory();
        setTimeout(() => {
          updateFormattingState();
        }, 20);
      } else {
        console.warn(`execCommand failed for ${alignment} alignment`);
      }
    } catch (error) {
      console.error(`Failed to apply ${alignment} alignment:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // 2. HIGH PRIORITY: List formatting (bullet and numbered lists)
  const handleListFormat = useCallback((type: 'bullet' | 'numbered') => {
    try {
      if (!editorState.contentEditableRef.current) {
        console.warn('ContentEditable ref not available for list formatting');
        return;
      }

      const commandMap = {
        bullet: 'insertUnorderedList',
        numbered: 'insertOrderedList'
      };

      focusEditor();
      const success = document.execCommand(commandMap[type], false);

      if (success) {
        saveFormattingToHistory();
        setTimeout(() => {
          updateFormattingState();
        }, 20);
      } else {
        console.warn(`execCommand failed for ${type} list, trying fallback`);

        // Fallback: Manual list creation
        try {
          const selection = window.getSelection();
          if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const listElement = document.createElement(type === 'bullet' ? 'ul' : 'ol');
            const listItem = document.createElement('li');

            // If there's selected text, use it as the list item content
            if (!selection.isCollapsed) {
              listItem.appendChild(range.extractContents());
            } else {
              listItem.textContent = 'List item';
            }

            listElement.appendChild(listItem);
            range.insertNode(listElement);

            // Position cursor at the end of the list item
            const newRange = document.createRange();
            newRange.setStartAfter(listItem.lastChild || listItem);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);

            saveFormattingToHistory();
            setTimeout(() => {
              updateFormattingState();
            }, 20);
          }
        } catch (fallbackError) {
          console.error('Fallback list creation also failed:', fallbackError);
        }
      }
    } catch (error) {
      console.error(`Failed to create ${type} list:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // 3. MEDIUM PRIORITY: Text indentation
  const handleIndent = useCallback((type: 'indent' | 'outdent') => {
    try {
      if (!editorState.contentEditableRef.current) {
        console.warn('ContentEditable ref not available for indentation');
        return;
      }

      const commandMap = {
        indent: 'indent',
        outdent: 'outdent'
      };

      focusEditor();
      const success = document.execCommand(commandMap[type], false);

      if (success) {
        saveFormattingToHistory();
        setTimeout(() => {
          updateFormattingState();
        }, 20);
      } else {
        console.warn(`execCommand failed for ${type}, trying fallback`);

        // Fallback: Manual indentation using margin
        try {
          const selection = window.getSelection();
          if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            let element = range.commonAncestorContainer;

            // Find the closest block element
            while (element && element.nodeType !== Node.ELEMENT_NODE && element.parentNode) {
              element = element.parentNode;
            }

            if (element && element.nodeType === Node.ELEMENT_NODE) {
              const blockElement = element as HTMLElement;
              const currentMargin = parseInt(blockElement.style.marginLeft || '0', 10);

              if (type === 'indent') {
                blockElement.style.marginLeft = `${currentMargin + 20}px`;
              } else {
                blockElement.style.marginLeft = `${Math.max(0, currentMargin - 20)}px`;
              }

              saveFormattingToHistory();
              setTimeout(() => {
                updateFormattingState();
              }, 20);
            }
          }
        } catch (fallbackError) {
          console.error('Fallback indentation also failed:', fallbackError);
        }
      }
    } catch (error) {
      console.error(`Failed to ${type} text:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // 4. MEDIUM PRIORITY: Structure formatting (blockquote, code, hr)
  const handleStructure = useCallback((type: 'blockquote' | 'code' | 'hr') => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();
      const selection = window.getSelection();

      if (!selection || selection.rangeCount === 0) return;

      const range = selection.getRangeAt(0);

      switch (type) {
        case 'blockquote': {
          // Try using execCommand first
          let success = false;
          try {
            success = document.execCommand('formatBlock', false, 'blockquote');
          } catch (e) {
            // Fallback to manual creation
          }

          if (!success) {
            const blockquote = document.createElement('blockquote');
            blockquote.style.borderLeft = '4px solid #e5e7eb';
            blockquote.style.paddingLeft = '1rem';
            blockquote.style.margin = '1rem 0';
            blockquote.style.fontStyle = 'italic';
            blockquote.style.color = '#6b7280';

            if (!selection.isCollapsed) {
              blockquote.appendChild(range.extractContents());
            } else {
              blockquote.textContent = 'Quote text here...';
            }

            range.insertNode(blockquote);

            // Position cursor inside blockquote
            const newRange = document.createRange();
            newRange.selectNodeContents(blockquote);
            newRange.collapse(false);
            selection.removeAllRanges();
            selection.addRange(newRange);
          }
          break;
        }

        case 'code': {
          if (selection.isCollapsed) {
            // Insert code block
            const codeBlock = document.createElement('pre');
            const code = document.createElement('code');
            codeBlock.style.backgroundColor = '#f3f4f6';
            codeBlock.style.padding = '1rem';
            codeBlock.style.borderRadius = '0.375rem';
            codeBlock.style.overflow = 'auto';
            codeBlock.style.margin = '1rem 0';
            codeBlock.style.fontFamily = 'monospace';

            code.textContent = 'Code goes here...';
            codeBlock.appendChild(code);
            range.insertNode(codeBlock);

            // Position cursor inside code block
            const newRange = document.createRange();
            newRange.selectNodeContents(code);
            selection.removeAllRanges();
            selection.addRange(newRange);
          } else {
            // Wrap selected text in inline code
            const code = document.createElement('code');
            code.style.backgroundColor = '#f3f4f6';
            code.style.padding = '0.125rem 0.25rem';
            code.style.borderRadius = '0.25rem';
            code.style.fontFamily = 'monospace';
            code.style.fontSize = '0.875em';

            code.appendChild(range.extractContents());
            range.insertNode(code);
          }
          break;
        }

        case 'hr': {
          const hr = document.createElement('hr');
          hr.style.margin = '1rem 0';
          hr.style.border = 'none';
          hr.style.borderTop = '1px solid #d1d5db';

          // Insert at current position
          range.deleteContents();
          range.insertNode(hr);

          // Position cursor after HR
          const newRange = document.createRange();
          newRange.setStartAfter(hr);
          newRange.collapse(true);
          selection.removeAllRanges();
          selection.addRange(newRange);
          break;
        }
      }

      saveFormattingToHistory();
      updateFormattingState();
    } catch (error) {
      console.warn(`Failed to apply ${type} structure:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // 5. LOWEST PRIORITY: Media insertion (image, video, table, link)
  const handleMediaInsert = useCallback((type: 'image' | 'video' | 'table' | 'link') => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();
      const selection = window.getSelection();

      if (!selection || selection.rangeCount === 0) return;

      const range = selection.getRangeAt(0);

      switch (type) {
        case 'image': {
          // Open image upload dialog instead of prompt
          setIsImageDialogOpen(true);
          break;
        }

        case 'link': {
          const url = prompt('Enter URL:');
          if (url) {
            let linkText = '';

            if (!selection.isCollapsed) {
              linkText = selection.toString();
            } else {
              linkText = prompt('Enter link text:') || url;
            }

            const link = document.createElement('a');
            link.href = url;
            link.textContent = linkText;
            link.style.color = '#3b82f6';
            link.style.textDecoration = 'underline';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            if (!selection.isCollapsed) {
              range.deleteContents();
            }
            range.insertNode(link);

            // Position cursor after link
            const newRange = document.createRange();
            newRange.setStartAfter(link);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);
          }
          break;
        }

        case 'table': {
          const rows = parseInt(prompt('Number of rows:') || '3', 10);
          const cols = parseInt(prompt('Number of columns:') || '3', 10);

          if (rows > 0 && cols > 0 && rows <= 20 && cols <= 10) {
            const table = document.createElement('table');
            table.style.borderCollapse = 'collapse';
            table.style.width = '100%';
            table.style.margin = '1rem 0';
            table.style.border = '1px solid #d1d5db';

            for (let i = 0; i < rows; i++) {
              const row = document.createElement('tr');

              for (let j = 0; j < cols; j++) {
                const cell = document.createElement(i === 0 ? 'th' : 'td');
                cell.style.border = '1px solid #d1d5db';
                cell.style.padding = '0.5rem';
                cell.style.textAlign = 'left';

                if (i === 0) {
                  cell.style.backgroundColor = '#f9fafb';
                  cell.style.fontWeight = 'bold';
                  cell.textContent = `Header ${j + 1}`;
                } else {
                  cell.textContent = `Cell ${i}-${j + 1}`;
                }

                row.appendChild(cell);
              }

              table.appendChild(row);
            }

            range.deleteContents();
            range.insertNode(table);

            // Position cursor after table
            const newRange = document.createRange();
            newRange.setStartAfter(table);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);
          }
          break;
        }

        case 'video': {
          const videoUrl = prompt('Enter video URL (YouTube, Vimeo, or direct video URL):');
          if (videoUrl) {
            let embedHtml = '';

            // Check for YouTube
            const youtubeMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
            if (youtubeMatch) {
              const videoId = youtubeMatch[1];
              embedHtml = `<iframe width="560" height="315" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen style="max-width: 100%; margin: 1rem 0;"></iframe>`;
            }
            // Check for Vimeo
            else if (videoUrl.includes('vimeo.com')) {
              const vimeoMatch = videoUrl.match(/vimeo\.com\/(\d+)/);
              if (vimeoMatch) {
                const videoId = vimeoMatch[1];
                embedHtml = `<iframe src="https://player.vimeo.com/video/${videoId}" width="560" height="315" frameborder="0" allowfullscreen style="max-width: 100%; margin: 1rem 0;"></iframe>`;
              }
            }
            // Direct video URL
            else {
              embedHtml = `<video controls style="max-width: 100%; margin: 1rem 0;"><source src="${videoUrl}" type="video/mp4">Your browser does not support the video tag.</video>`;
            }

            if (embedHtml) {
              const tempDiv = document.createElement('div');
              tempDiv.innerHTML = embedHtml;
              const videoElement = tempDiv.firstChild as HTMLElement;

              range.deleteContents();
              range.insertNode(videoElement);

              // Position cursor after video
              const newRange = document.createRange();
              newRange.setStartAfter(videoElement);
              newRange.collapse(true);
              selection.removeAllRanges();
              selection.addRange(newRange);
            }
          }
          break;
        }
      }

      saveFormattingToHistory();
      updateFormattingState();
    } catch (error) {
      console.warn(`Failed to insert ${type}:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // Handle multiple image insertion from upload dialog
  const handleImageInsert = useCallback((images: ImageModel[]) => {
    if (!editorState.contentEditableRef.current || images.length === 0) return;

    try {
      focusEditor();
      const selection = window.getSelection();

      if (!selection) {
        console.warn('No selection available for image insertion');
        return;
      }

      if (selection.rangeCount === 0) {
        // If no selection, insert at the end
        const editor = editorState.contentEditableRef.current;
        const range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      const range = selection.getRangeAt(0);
      let lastInsertedElement: HTMLElement | null = null;

      // Clear the current selection content
      range.deleteContents();

      // Check if we need to create a layout container for multiple images
      const hasLayout = images.length > 1 && images[0].styling?.layout?.type !== 'none';

      if (hasLayout) {
        // Create layout container for multiple images
        const layoutContainer = createLayoutContainer(images);
        range.insertNode(layoutContainer);
        lastInsertedElement = layoutContainer;
      } else {
        // Process and insert each image individually
        images.forEach((image, index) => {
          try {
            const imageElement = createImageElement(image);

            // Insert the image element
            if (index === 0) {
              // Insert the first image at the current range position
              range.insertNode(imageElement);
              lastInsertedElement = imageElement;
            } else {
              // Insert subsequent images after the previous element
              if (lastInsertedElement && lastInsertedElement.parentNode) {
                lastInsertedElement.parentNode.insertBefore(imageElement, lastInsertedElement.nextSibling);
                lastInsertedElement = imageElement;
              } else {
                // Fallback: append to the editor if parent is not available
                const editor = editorState.contentEditableRef.current;
                if (editor) {
                  editor.appendChild(imageElement);
                  lastInsertedElement = imageElement;
                }
              }
            }

            // Add spacing between images (except for the last one)
            if (index < images.length - 1) {
              const spacer = document.createElement('div');
              spacer.style.height = '1rem';
              spacer.innerHTML = '&nbsp;'; // Add non-breaking space to ensure the div has content

              if (lastInsertedElement && lastInsertedElement.parentNode) {
                lastInsertedElement.parentNode.insertBefore(spacer, lastInsertedElement.nextSibling);
                lastInsertedElement = spacer;
              }
            }
          } catch (insertError) {
            console.error(`Failed to insert image ${index + 1}:`, insertError);
          }
        });
      }

      // Position cursor after the last inserted element
      if (lastInsertedElement && (lastInsertedElement as HTMLElement).parentNode) {
        try {
          const newRange = document.createRange();
          newRange.setStartAfter(lastInsertedElement as HTMLElement);
          newRange.collapse(true);
          selection.removeAllRanges();
          selection.addRange(newRange);
        } catch (rangeError) {
          console.warn('Failed to position cursor after image insertion:', rangeError);
          // Fallback: position cursor at the end of the editor
          try {
            const editor = editorState.contentEditableRef.current;
            if (editor) {
              const fallbackRange = document.createRange();
              fallbackRange.selectNodeContents(editor);
              fallbackRange.collapse(false);
              selection.removeAllRanges();
              selection.addRange(fallbackRange);
            }
          } catch (fallbackError) {
            console.warn('Failed to position cursor at end of editor:', fallbackError);
          }
        }
      }

      saveFormattingToHistory();
      setTimeout(() => {
        updateFormattingState();
      }, 20);

    } catch (error) {
      console.error('Failed to insert images:', error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // Helper function to create image element with styling
  const createImageElement = useCallback((image: ImageModel): HTMLElement => {
    const img = document.createElement('img');
    img.src = image.url;
    img.alt = image.altText;

    // Apply styling if provided
    const styling: Partial<ImageStyling> = image.styling || {};

    // Base styles
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
    img.style.display = 'block';

    // Size styling
    if (styling.size) {
      switch (styling.size) {
        case 'small':
          img.style.maxWidth = '300px';
          break;
        case 'medium':
          img.style.maxWidth = '600px';
          break;
        case 'large':
          img.style.maxWidth = '900px';
          break;
        case 'custom':
          if (styling.customWidth) img.style.width = `${styling.customWidth}px`;
          if (styling.customHeight) img.style.height = `${styling.customHeight}px`;
          break;
        case 'original':
        default:
          // Keep original size but respect max-width
          break;
      }
    }

    // Alignment styling
    if (styling.alignment) {
      switch (styling.alignment) {
        case 'left':
          img.style.marginLeft = '0';
          img.style.marginRight = 'auto';
          break;
        case 'center':
          img.style.marginLeft = 'auto';
          img.style.marginRight = 'auto';
          break;
        case 'right':
          img.style.marginLeft = 'auto';
          img.style.marginRight = '0';
          break;
        case 'float-left':
          img.style.float = 'left';
          img.style.marginRight = '1rem';
          img.style.marginBottom = '1rem';
          break;
        case 'float-right':
          img.style.float = 'right';
          img.style.marginLeft = '1rem';
          img.style.marginBottom = '1rem';
          break;
      }
    }

    // Shape styling
    if (styling.shape?.borderRadius) {
      img.style.borderRadius = `${styling.shape.borderRadius}px`;
    }

    // Border styling
    if (styling.border?.enabled) {
      img.style.border = `${styling.border.width}px ${styling.border.style} ${styling.border.color}`;
    }

    // Shadow styling
    if (styling.shadow?.enabled) {
      const shadowIntensity = styling.shadow.intensity || 'light';
      const shadows = {
        light: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        heavy: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      };
      img.style.boxShadow = shadows[shadowIntensity];
    }

    // Spacing styling
    if (styling.spacing) {
      if (styling.spacing.marginTop) img.style.marginTop = `${styling.spacing.marginTop}px`;
      if (styling.spacing.marginBottom) img.style.marginBottom = `${styling.spacing.marginBottom}px`;
      if (styling.spacing.marginLeft && styling.alignment !== 'float-left' && styling.alignment !== 'float-right') {
        img.style.marginLeft = `${styling.spacing.marginLeft}px`;
      }
      if (styling.spacing.marginRight && styling.alignment !== 'float-left' && styling.alignment !== 'float-right') {
        img.style.marginRight = `${styling.spacing.marginRight}px`;
      }
    }

    // Filter styling
    if (styling.filters) {
      const filters = [];
      if (styling.filters.brightness !== 100) filters.push(`brightness(${styling.filters.brightness}%)`);
      if (styling.filters.contrast !== 100) filters.push(`contrast(${styling.filters.contrast}%)`);
      if (styling.filters.saturation !== 100) filters.push(`saturate(${styling.filters.saturation}%)`);
      if (styling.filters.grayscale > 0) filters.push(`grayscale(${styling.filters.grayscale}%)`);

      if (filters.length > 0) {
        img.style.filter = filters.join(' ');
      }
    }

    // Add data attributes for metadata
    img.setAttribute('data-image-id', image.id);
    if (image.caption) {
      img.setAttribute('data-caption', image.caption);
    }

    // Create a container for the image with caption if needed
    if (image.caption) {
      const figure = document.createElement('figure');
      figure.style.margin = '1rem 0';
      figure.style.textAlign = styling.alignment === 'left' ? 'left' :
                              styling.alignment === 'right' ? 'right' : 'center';

      figure.appendChild(img);

      const caption = document.createElement('figcaption');
      caption.textContent = image.caption;
      caption.style.fontSize = '0.875rem';
      caption.style.color = '#6b7280';
      caption.style.marginTop = '0.5rem';
      caption.style.fontStyle = 'italic';
      caption.style.lineHeight = '1.4';

      figure.appendChild(caption);
      return figure;
    }

    return img;
  }, []);

  // Create layout container for multiple images with flexbox or grid
  const createLayoutContainer = useCallback((images: ImageModel[]): HTMLDivElement => {
    const container = document.createElement('div');
    const layout = images[0].styling?.layout;

    if (!layout || layout.type === 'none') {
      return container;
    }

    // Add CSS classes for styling
    container.className = `image-layout-container layout-${layout.type}`;

    // Apply layout styles
    if (layout.type === 'flexbox') {
      container.style.display = 'flex';
      container.style.flexDirection = layout.flexbox.direction;
      container.style.flexWrap = layout.flexbox.wrap;
      container.style.justifyContent = layout.flexbox.justifyContent;
      container.style.alignItems = layout.flexbox.alignItems;
      container.style.gap = `${layout.flexbox.gap}px`;
    } else if (layout.type === 'grid') {
      container.style.display = 'grid';
      container.style.gap = `${layout.grid.gap}px`;
      container.style.gridAutoFlow = layout.grid.autoFlow;

      // Set grid template columns
      switch (layout.grid.templateColumns) {
        case 'auto':
          container.style.gridTemplateColumns = 'auto';
          break;
        case '1fr':
          container.style.gridTemplateColumns = '1fr';
          break;
        case '2fr':
          container.style.gridTemplateColumns = '1fr 1fr';
          break;
        case 'repeat-2':
          container.style.gridTemplateColumns = 'repeat(2, 1fr)';
          break;
        case 'repeat-3':
          container.style.gridTemplateColumns = 'repeat(3, 1fr)';
          break;
        case 'repeat-4':
          container.style.gridTemplateColumns = 'repeat(4, 1fr)';
          break;
        case 'custom':
          container.style.gridTemplateColumns = layout.grid.customColumns || 'repeat(3, 1fr)';
          break;
        default:
          container.style.gridTemplateColumns = 'repeat(3, 1fr)';
      }
    }

    // Add margin for container spacing
    container.style.margin = '1rem 0';
    container.style.maxWidth = '100%';
    container.style.overflow = 'hidden';

    // Create and append image elements
    images.forEach(image => {
      const imageElement = createImageElement(image);
      // Reset individual image margins when in layout container
      if (imageElement instanceof HTMLImageElement) {
        imageElement.style.margin = '0';
      } else if (imageElement instanceof HTMLElement) {
        // Handle figure elements
        imageElement.style.margin = '0';
      }
      container.appendChild(imageElement);
    });

    return container;
  }, [createImageElement]);

  const handleHeading = useCallback((heading: 'none' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();

      if (heading === 'none') {
        // Remove heading formatting
        const success = document.execCommand('formatBlock', false, 'div');
        if (success) {
          saveFormattingToHistory();
          updateFormattingState();
        }
      } else {
        // Apply heading formatting
        const success = document.execCommand('formatBlock', false, heading);
        if (success) {
          saveFormattingToHistory();
          updateFormattingState();
        }
      }
    } catch (error) {
      console.warn(`Failed to apply heading ${heading}:`, error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  const handleFontSize = useCallback((fontSize: string) => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();
      const selection = window.getSelection();

      if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
        // Apply font size to selected text
        const range = selection.getRangeAt(0);
        const span = document.createElement('span');
        span.style.fontSize = fontSize;

        try {
          span.appendChild(range.extractContents());
          range.insertNode(span);

          // Select the newly formatted content
          const newRange = document.createRange();
          newRange.selectNodeContents(span);
          selection.removeAllRanges();
          selection.addRange(newRange);
        } catch (e) {
          // Fallback: just update state
          console.warn('Failed to apply font size to selection:', e);
        }
      }

      editorState.updateFormat({ fontSize });
      saveFormattingToHistory();
      updateFormattingState();
    } catch (error) {
      console.warn('Failed to change font size:', error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  const handleTextColor = useCallback((textColor: string) => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();

      // Try using execCommand first
      let success = false;
      try {
        success = document.execCommand('foreColor', false, textColor);
      } catch (e) {
        // Fallback to manual application
      }

      if (!success) {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
          const range = selection.getRangeAt(0);
          const span = document.createElement('span');
          span.style.color = textColor;

          try {
            span.appendChild(range.extractContents());
            range.insertNode(span);

            // Select the newly formatted content
            const newRange = document.createRange();
            newRange.selectNodeContents(span);
            selection.removeAllRanges();
            selection.addRange(newRange);
          } catch (e) {
            console.warn('Failed to apply text color to selection:', e);
          }
        }
      }

      editorState.updateFormat({ textColor });
      saveFormattingToHistory();
      updateFormattingState();
    } catch (error) {
      console.warn('Failed to change text color:', error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  const handleClearFormat = useCallback(() => {
    if (!editorState.contentEditableRef.current) return;

    try {
      focusEditor();

      // Clear all formatting using execCommand
      const commands = ['bold', 'italic', 'underline', 'strikeThrough'];
      commands.forEach(command => {
        try {
          if (document.queryCommandState(command)) {
            document.execCommand(command, false);
          }
        } catch (e) {
          // Ignore individual command failures
        }
      });

      // Reset block formatting to normal paragraph
      try {
        document.execCommand('formatBlock', false, 'div');
      } catch (e) {
        // Ignore if formatBlock fails
      }

      // Reset alignment
      try {
        document.execCommand('justifyLeft', false);
      } catch (e) {
        // Ignore if justify fails
      }

      // Save to history
      saveFormattingToHistory();

      // Update formatting state to reflect cleared formatting
      updateFormattingState();
    } catch (error) {
      console.warn('Failed to clear formatting:', error);
    }
  }, [editorState, focusEditor, saveFormattingToHistory, updateFormattingState]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.editor-dropdown')) {
        editorState.closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [editorState]);

  // Update formatting state when cursor position changes
  useEffect(() => {
    const editor = editorState.contentEditableRef.current;
    if (!editor) return;

    const handleSelectionChange = () => {
      // Small delay to ensure DOM is updated
      setTimeout(updateFormattingState, 10);
    };

    const handleKeyUp = () => {
      updateFormattingState();
    };

    const handleMouseUp = () => {
      updateFormattingState();
    };

    editor.addEventListener('keyup', handleKeyUp);
    editor.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('selectionchange', handleSelectionChange);

    return () => {
      editor.removeEventListener('keyup', handleKeyUp);
      editor.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, [editorState, updateFormattingState]);

  return (
    <>
      {/* Editor Styles */}
      <style>{EDITOR_STYLES}</style>

      <div ref={editorContainerRef} className="border border-gray-200 rounded-lg bg-white">
        {/* Sticky Toolbar Container */}
        <div
          ref={toolbarRef}
          className={`sticky-toolbar-container ${isToolbarSticky ? 'is-sticky' : ''}`}
        >
          <EditorToolbar
            editorFormat={editorState.editorFormat}
            onTextFormat={handleTextFormat}
            onAlignment={handleAlignment}
            onListFormat={handleListFormat}
            onIndent={handleIndent}
            onStructure={handleStructure}
            onMediaInsert={handleMediaInsert}
            onHeading={handleHeading}
            onFontSize={handleFontSize}
            onTextColor={handleTextColor}
            onUndo={editorState.handleUndo}
            onRedo={editorState.handleRedo}
            onClearFormat={handleClearFormat}
            canUndo={editorState.canUndo}
            canRedo={editorState.canRedo}
            showColorPicker={editorState.showColorPicker}
            showFontSizeMenu={editorState.showFontSizeMenu}
            showHeadingMenu={editorState.showHeadingMenu}
            onToggleColorPicker={editorState.toggleColorPicker}
            onToggleFontSizeMenu={editorState.toggleFontSizeMenu}
            onToggleHeadingMenu={editorState.toggleHeadingMenu}
          />
        </div>

        {/* Dropdowns */}
        <div className={`border-b border-gray-200 p-1 bg-gray-50 editor-dropdown ${isToolbarSticky ? 'is-sticky' : ''}`}>
          <EditorDropdowns
            editorFormat={editorState.editorFormat}
            showColorPicker={editorState.showColorPicker}
            showFontSizeMenu={editorState.showFontSizeMenu}
            showHeadingMenu={editorState.showHeadingMenu}
            onToggleColorPicker={editorState.toggleColorPicker}
            onToggleFontSizeMenu={editorState.toggleFontSizeMenu}
            onToggleHeadingMenu={editorState.toggleHeadingMenu}
            onFontSize={handleFontSize}
            onTextColor={handleTextColor}
            onHeading={handleHeading}
          />
        </div>

        {/* Content Editor */}
        <div className="editor-content-container">
          <EditorContent
            content={editorState.content}
            contentEditableRef={editorState.contentEditableRef}
            isTyping={editorState.isTyping}
            setIsTyping={editorState.setIsTyping}
            lastContent={editorState.lastContent}
            setLastContent={editorState.setLastContent}
            onContentChange={editorState.updateContent}
            contentUpdateTimeoutRef={editorState.contentUpdateTimeoutRef}
            saveToHistory={editorState.saveToHistory}
            validationErrors={validationErrors}
            setTextareaRef={setTextareaRef}
          />
        </div>

        {/* Validation Error */}
        {validationErrors.content && (
          <div className="p-3 border-t border-gray-200 bg-red-50">
            <p className="text-red-600 text-sm">{validationErrors.content}</p>
          </div>
        )}
      </div>

      {/* Image Upload Dialog */}
      <ImageUploadDialog
        isOpen={isImageDialogOpen}
        onClose={() => setIsImageDialogOpen(false)}
        onImageInsert={handleImageInsert}
      />
    </>
  );
};

export default ContentEditor;

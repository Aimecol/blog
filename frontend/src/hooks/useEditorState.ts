import { useState, useRef, useCallback, useMemo } from 'react';

interface EditorFormat {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  alignment: 'left' | 'center' | 'right' | 'justify';
  fontSize: string;
  textColor: string;
  heading: 'none' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

interface UseEditorStateProps {
  initialContent: string;
  onContentChange: (content: string) => void;
}

export const useEditorState = ({ initialContent, onContentChange }: UseEditorStateProps) => {
  // Core state
  const [content, setContent] = useState(initialContent);
  const [isTyping, setIsTyping] = useState(false);
  const [lastContent, setLastContent] = useState(initialContent);
  
  // Editor formatting state
  const [editorFormat, setEditorFormat] = useState<EditorFormat>({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    alignment: 'left',
    fontSize: '16px',
    textColor: '#000000',
    heading: 'none'
  });

  // History management
  const [contentHistory, setContentHistory] = useState<string[]>([initialContent]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // UI state
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFontSizeMenu, setShowFontSizeMenu] = useState(false);
  const [showHeadingMenu, setShowHeadingMenu] = useState(false);

  // Refs
  const contentEditableRef = useRef<HTMLDivElement>(null);
  const contentUpdateTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialRender = useRef(true);

  // Memoized computed values
  const canUndo = useMemo(() => historyIndex > 0, [historyIndex]);
  const canRedo = useMemo(() => historyIndex < contentHistory.length - 1, [historyIndex, contentHistory.length]);

  // Content management
  const updateContent = useCallback((newContent: string) => {
    setContent(newContent);
    setLastContent(newContent);
    onContentChange(newContent);
  }, [onContentChange]);

  // History management
  const saveToHistory = useCallback((content: string) => {
    setContentHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(content);
      return newHistory.slice(-50); // Keep last 50 entries
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  }, [historyIndex]);

  const handleUndo = useCallback(() => {
    if (canUndo) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      const previousContent = contentHistory[newIndex];
      setContent(previousContent);
      
      if (contentEditableRef.current) {
        contentEditableRef.current.innerHTML = previousContent;
      }
    }
  }, [canUndo, historyIndex, contentHistory]);

  const handleRedo = useCallback(() => {
    if (canRedo) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      const nextContent = contentHistory[newIndex];
      setContent(nextContent);
      
      if (contentEditableRef.current) {
        contentEditableRef.current.innerHTML = nextContent;
      }
    }
  }, [canRedo, historyIndex, contentHistory]);

  // Format management
  const updateFormat = useCallback((formatUpdate: Partial<EditorFormat>) => {
    setEditorFormat(prev => ({ ...prev, ...formatUpdate }));
  }, []);

  const resetFormat = useCallback(() => {
    setEditorFormat({
      bold: false,
      italic: false,
      underline: false,
      strikethrough: false,
      alignment: 'left',
      fontSize: '16px',
      textColor: '#000000',
      heading: 'none'
    });
  }, []);

  // UI state management
  const toggleColorPicker = useCallback(() => {
    setShowColorPicker(prev => !prev);
    setShowFontSizeMenu(false);
    setShowHeadingMenu(false);
  }, []);

  const toggleFontSizeMenu = useCallback(() => {
    setShowFontSizeMenu(prev => !prev);
    setShowColorPicker(false);
    setShowHeadingMenu(false);
  }, []);

  const toggleHeadingMenu = useCallback(() => {
    setShowHeadingMenu(prev => !prev);
    setShowColorPicker(false);
    setShowFontSizeMenu(false);
  }, []);

  const closeAllMenus = useCallback(() => {
    setShowColorPicker(false);
    setShowFontSizeMenu(false);
    setShowHeadingMenu(false);
  }, []);

  // Cleanup timeout
  const clearContentTimeout = useCallback(() => {
    if (contentUpdateTimeoutRef.current) {
      clearTimeout(contentUpdateTimeoutRef.current);
    }
  }, []);

  return {
    // Content state
    content,
    setContent,
    isTyping,
    setIsTyping,
    lastContent,
    setLastContent,
    updateContent,

    // Editor format state
    editorFormat,
    updateFormat,
    resetFormat,

    // History state
    contentHistory,
    historyIndex,
    canUndo,
    canRedo,
    saveToHistory,
    handleUndo,
    handleRedo,

    // UI state
    showColorPicker,
    showFontSizeMenu,
    showHeadingMenu,
    toggleColorPicker,
    toggleFontSizeMenu,
    toggleHeadingMenu,
    closeAllMenus,

    // Refs
    contentEditableRef,
    contentUpdateTimeoutRef,
    isInitialRender,

    // Utilities
    clearContentTimeout
  };
};

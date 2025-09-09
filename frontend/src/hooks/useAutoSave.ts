import { useEffect, useRef, useCallback } from 'react';

interface UseAutoSaveProps {
  content: string;
  onSave: (content: string) => Promise<void>;
  intervalMs?: number;
  enabled?: boolean;
}

export const useAutoSave = ({ 
  content, 
  onSave, 
  intervalMs = 30000, // 30 seconds default
  enabled = true 
}: UseAutoSaveProps) => {
  const lastSavedContent = useRef(content);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isSaving = useRef(false);

  const performAutoSave = useCallback(async () => {
    if (!enabled || isSaving.current || content === lastSavedContent.current) {
      return;
    }

    try {
      isSaving.current = true;
      await onSave(content);
      lastSavedContent.current = content;
      console.log('Auto-saved at', new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      isSaving.current = false;
    }
  }, [content, onSave, enabled]);

  const scheduleAutoSave = useCallback(() => {
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }

    if (enabled && content !== lastSavedContent.current) {
      autoSaveTimeoutRef.current = setTimeout(performAutoSave, intervalMs);
    }
  }, [performAutoSave, intervalMs, enabled, content]);

  // Schedule auto-save when content changes
  useEffect(() => {
    scheduleAutoSave();
    
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [scheduleAutoSave]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, []);

  const forceAutoSave = useCallback(() => {
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }
    performAutoSave();
  }, [performAutoSave]);

  return {
    forceAutoSave,
    isAutoSaveEnabled: enabled,
    lastSavedContent: lastSavedContent.current
  };
};

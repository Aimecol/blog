'use client';

import React from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Indent,
  Outdent,
  Quote,
  Code,
  Minus,
  Type,
  Palette,
  Undo,
  Redo,
  RemoveFormatting,
  Image,
  Video,
  Table,
  Link
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { FONT_SIZES, COLORS, HEADING_OPTIONS, KEYBOARD_SHORTCUTS } from '@/constants/editorConfig';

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

interface EditorToolbarProps {
  editorFormat: EditorFormat;
  onTextFormat: (format: 'bold' | 'italic' | 'underline' | 'strikethrough') => void;
  onAlignment: (alignment: 'left' | 'center' | 'right' | 'justify') => void;
  onListFormat: (type: 'bullet' | 'numbered') => void;
  onIndent: (type: 'indent' | 'outdent') => void;
  onStructure: (type: 'blockquote' | 'code' | 'hr') => void;
  onMediaInsert: (type: 'image' | 'video' | 'table' | 'link') => void;
  onHeading: (heading: 'none' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') => void;
  onFontSize: (size: string) => void;
  onTextColor: (color: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onClearFormat: () => void;
  canUndo: boolean;
  canRedo: boolean;
  showColorPicker: boolean;
  showFontSizeMenu: boolean;
  showHeadingMenu: boolean;
  onToggleColorPicker: () => void;
  onToggleFontSizeMenu: () => void;
  onToggleHeadingMenu: () => void;
}

const TextFormattingSection: React.FC<{
  editorFormat: EditorFormat;
  onTextFormat: EditorToolbarProps['onTextFormat'];
}> = ({ editorFormat, onTextFormat }) => (
  <>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onTextFormat('bold')}
      className={`min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] ${editorFormat.bold ? 'bg-gray-200' : ''}`}
      title={`Bold (${KEYBOARD_SHORTCUTS.BOLD})`}
    >
      <Bold className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onTextFormat('italic')}
      className={`min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] ${editorFormat.italic ? 'bg-gray-200' : ''}`}
      title={`Italic (${KEYBOARD_SHORTCUTS.ITALIC})`}
    >
      <Italic className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onTextFormat('underline')}
      className={`min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] ${editorFormat.underline ? 'bg-gray-200' : ''}`}
      title={`Underline (${KEYBOARD_SHORTCUTS.UNDERLINE})`}
    >
      <Underline className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onTextFormat('strikethrough')}
      className={`min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] ${editorFormat.strikethrough ? 'bg-gray-200' : ''}`}
      title="Strikethrough"
    >
      <Strikethrough className="w-4 h-4" />
    </Button>
  </>
);

const AlignmentSection: React.FC<{
  editorFormat: EditorFormat;
  onAlignment: EditorToolbarProps['onAlignment'];
}> = ({ editorFormat, onAlignment }) => (
  <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onAlignment('left')}
      className={editorFormat.alignment === 'left' ? 'bg-gray-200' : ''}
      title="Align Left"
    >
      <AlignLeft className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onAlignment('center')}
      className={editorFormat.alignment === 'center' ? 'bg-gray-200' : ''}
      title="Align Center"
    >
      <AlignCenter className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onAlignment('right')}
      className={editorFormat.alignment === 'right' ? 'bg-gray-200' : ''}
      title="Align Right"
    >
      <AlignRight className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onAlignment('justify')}
      className={editorFormat.alignment === 'justify' ? 'bg-gray-200' : ''}
      title="Justify"
    >
      <AlignJustify className="w-4 h-4" />
    </Button>
  </div>
);

const ListSection: React.FC<{
  onListFormat: EditorToolbarProps['onListFormat'];
  onIndent: EditorToolbarProps['onIndent'];
}> = ({ onListFormat, onIndent }) => (
  <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onListFormat('bullet')}
      title="Bullet List"
    >
      <List className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onListFormat('numbered')}
      title="Numbered List"
    >
      <ListOrdered className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onIndent('outdent')}
      title="Decrease Indent"
    >
      <Outdent className="w-4 h-4" />
    </Button>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onIndent('indent')}
      title="Increase Indent"
    >
      <Indent className="w-4 h-4" />
    </Button>
  </div>
);

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editorFormat,
  onTextFormat,
  onAlignment,
  onListFormat,
  onIndent,
  onStructure,
  onMediaInsert,
  onHeading,
  onFontSize,
  onTextColor,
  onUndo,
  onRedo,
  onClearFormat,
  canUndo,
  canRedo,
  showColorPicker,
  showFontSizeMenu,
  showHeadingMenu,
  onToggleColorPicker,
  onToggleFontSizeMenu,
  onToggleHeadingMenu
}) => {
  return (
    <div className="border-b border-gray-200 bg-white">
      {/* Mobile-first responsive toolbar */}
      <div className="p-1 sm:p-1 flex">
        {/* Primary row - most used tools */}
        <div className="flex flex-wrap items-center gap-1 mb-2 sm:mb-0">
          {/* History Controls */}
          <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onUndo}
              disabled={!canUndo}
              title={`Undo (${KEYBOARD_SHORTCUTS.UNDO})`}
              className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px]"
            >
              <Undo className="w-4 h-4 sm:w-4 sm:h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onRedo}
              disabled={!canRedo}
              title={`Redo (${KEYBOARD_SHORTCUTS.REDO})`}
              className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px]"
            >
              <Redo className="w-4 h-4 sm:w-4 sm:h-4" />
            </Button>
          </div>

          {/* Text Formatting - Always visible */}
          <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
            <TextFormattingSection editorFormat={editorFormat} onTextFormat={onTextFormat} />
          </div>

          {/* Mobile: Show only essential tools in first row */}
          <div className="flex items-center sm:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onListFormat('bullet')}
              title="Bullet List"
              className="min-h-[44px] min-w-[44px]"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMediaInsert('image')}
              title="Insert Image"
              className="min-h-[44px] min-w-[44px]"
            >
              <Image className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Secondary row - Desktop: inline, Mobile: second row */}
        <div className="flex flex-wrap items-center gap-1">
          {/* Alignment - Hidden on mobile, shown on tablet+ */}
          <div className="hidden sm:flex items-center border-r border-gray-200 pr-2 mr-2">
            <AlignmentSection editorFormat={editorFormat} onAlignment={onAlignment} />
          </div>

          {/* Lists and Indentation */}
          <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
            <div className="hidden sm:flex">
              <ListSection onListFormat={onListFormat} onIndent={onIndent} />
            </div>
            {/* Mobile: Show remaining list tools */}
            <div className="flex sm:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onListFormat('numbered')}
                title="Numbered List"
                className="min-h-[44px] min-w-[44px]"
              >
                <ListOrdered className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Structure Elements - Tablet+ only */}
          <div className="hidden md:flex items-center border-r border-gray-200 pr-2 mr-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onStructure('blockquote')}
              title="Quote"
            >
              <Quote className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onStructure('code')}
              title="Code Block"
            >
              <Code className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onStructure('hr')}
              title="Horizontal Rule"
            >
              <Minus className="w-4 h-4" />
            </Button>
          </div>

          {/* Media Insertion - Responsive */}
          <div className="flex items-center border-r border-gray-200 pr-2 mr-2">
            {/* Mobile: Show only image, hide others */}
            <div className="flex sm:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMediaInsert('link')}
                title="Insert Link"
                className="min-h-[44px] min-w-[44px]"
              >
                <Link className="w-4 h-4" />
              </Button>
            </div>

            {/* Desktop: Show all media tools */}
            <div className="hidden sm:flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMediaInsert('image')}
                title="Insert Image"
              >
                <Image className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMediaInsert('video')}
                title="Insert Video"
              >
                <Video className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMediaInsert('table')}
                title="Insert Table"
              >
                <Table className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMediaInsert('link')}
                title="Insert Link"
              >
                <Link className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Clear Formatting - Always visible */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFormat}
            title="Clear Formatting"
            className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px]"
          >
            <RemoveFormatting className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EditorToolbar;

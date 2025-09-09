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
  Link,
  Image as ImageIcon,
  Images,
  Video,
  Table,
  Paperclip,
  Type,
  Palette,
  Undo,
  Redo,
  Eraser,
  ChevronDown
} from 'lucide-react';

// TypeScript interfaces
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

interface RichTextToolbarProps {
  editorFormat: EditorFormat;
  onFormatChange: (format: Partial<EditorFormat>) => void;
  onTextFormat: (type: 'bold' | 'italic' | 'underline' | 'strikethrough') => void;
  onAlignment: (alignment: EditorFormat['alignment']) => void;
  onListFormat: (type: 'bullet' | 'numbered') => void;
  onIndent: (type: 'indent' | 'outdent') => void;
  onStructure: (type: 'blockquote' | 'code' | 'hr') => void;
  onMediaInsert: (type: 'link' | 'image' | 'gallery' | 'video' | 'table' | 'file') => void;
  onHeading: (level: EditorFormat['heading']) => void;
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

const RichTextToolbar: React.FC<RichTextToolbarProps> = ({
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
    <div className="border border-gray-300 rounded-t-sm bg-gray-50">
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200">
        {/* Text Formatting */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300">
          <button
            type="button"
            onClick={() => onTextFormat('bold')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.bold ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onTextFormat('italic')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.italic ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onTextFormat('underline')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.underline ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Underline (Ctrl+U)"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onTextFormat('strikethrough')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.strikethrough ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>
        </div>

        {/* Alignment */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300">
          <button
            type="button"
            onClick={() => onAlignment('left')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.alignment === 'left' ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onAlignment('center')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.alignment === 'center' ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onAlignment('right')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.alignment === 'right' ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onAlignment('justify')}
            className={`p-2 rounded hover:bg-gray-200 ${editorFormat.alignment === 'justify' ? 'bg-blue-100 text-blue-600' : ''}`}
            title="Justify"
          >
            <AlignJustify className="w-4 h-4" />
          </button>
        </div>

        {/* Lists and Structure */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300">
          <button
            type="button"
            onClick={() => onListFormat('bullet')}
            className="p-2 rounded hover:bg-gray-200"
            title="Bulleted List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onListFormat('numbered')}
            className="p-2 rounded hover:bg-gray-200"
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onIndent('indent')}
            className="p-2 rounded hover:bg-gray-200"
            title="Indent"
          >
            <Indent className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onIndent('outdent')}
            className="p-2 rounded hover:bg-gray-200"
            title="Outdent"
          >
            <Outdent className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStructure('blockquote')}
            className="p-2 rounded hover:bg-gray-200"
            title="Blockquote"
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStructure('code')}
            className="p-2 rounded hover:bg-gray-200"
            title="Code Block"
          >
            <Code className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStructure('hr')}
            className="p-2 rounded hover:bg-gray-200"
            title="Horizontal Rule"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Media and Links */}
        <div className="flex items-center gap-1 pr-2 border-r border-gray-300">
          <button
            type="button"
            onClick={() => onMediaInsert('link')}
            className="p-2 rounded hover:bg-gray-200"
            title="Insert Link"
          >
            <Link className="w-4 h-4" />
          </button>
          <label className="p-2 rounded hover:bg-gray-200 cursor-pointer" title="Insert Image">
            <ImageIcon className="w-4 h-4" />
            <input
              type="file"
              accept="image/*"
              onChange={() => onMediaInsert('image')}
              className="hidden"
            />
          </label>
          <label className="p-2 rounded hover:bg-gray-200 cursor-pointer" title="Insert Gallery">
            <Images className="w-4 h-4" />
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={() => onMediaInsert('gallery')}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={() => onMediaInsert('video')}
            className="p-2 rounded hover:bg-gray-200"
            title="Insert Video"
          >
            <Video className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onMediaInsert('table')}
            className="p-2 rounded hover:bg-gray-200"
            title="Insert Table"
          >
            <Table className="w-4 h-4" />
          </button>
          <label className="p-2 rounded hover:bg-gray-200 cursor-pointer" title="Attach File">
            <Paperclip className="w-4 h-4" />
            <input
              type="file"
              onChange={() => onMediaInsert('file')}
              className="hidden"
            />
          </label>
        </div>

        {/* Advanced Formatting */}
        <div className="flex items-center gap-1">
          {/* Heading Dropdown */}
          <div className="relative dropdown-menu">
            <button
              type="button"
              onClick={onToggleHeadingMenu}
              className="p-2 rounded hover:bg-gray-200 flex items-center"
              title="Heading"
            >
              <Type className="w-4 h-4 mr-1" />
              <ChevronDown className="w-3 h-3" />
            </button>
            {showHeadingMenu && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-sm shadow-lg z-10 min-w-32">
                {['none', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((heading) => (
                  <button
                    key={heading}
                    type="button"
                    onClick={() => onHeading(heading as EditorFormat['heading'])}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${
                      editorFormat.heading === heading ? 'bg-blue-50 text-blue-600' : ''
                    }`}
                  >
                    {heading === 'none' ? 'Normal' : heading.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Font Size Dropdown */}
          <div className="relative dropdown-menu">
            <button
              type="button"
              onClick={onToggleFontSizeMenu}
              className="p-2 rounded hover:bg-gray-200 flex items-center text-sm"
              title="Font Size"
            >
              {editorFormat.fontSize}
              <ChevronDown className="w-3 h-3 ml-1" />
            </button>
            {showFontSizeMenu && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-sm shadow-lg z-10">
                {['12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onFontSize(size)}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-50 ${
                      editorFormat.fontSize === size ? 'bg-blue-50 text-blue-600' : ''
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color Picker */}
          <div className="relative dropdown-menu">
            <button
              type="button"
              onClick={onToggleColorPicker}
              className="p-2 rounded hover:bg-gray-200"
              title="Text Color"
            >
              <Palette className="w-4 h-4" />
            </button>
            {showColorPicker && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-sm shadow-lg z-10 p-3">
                <input
                  type="color"
                  value={editorFormat.textColor}
                  onChange={(e) => onTextColor(e.target.value)}
                  className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
                />
                <div className="mt-2 grid grid-cols-6 gap-1">
                  {['#000000', '#333333', '#666666', '#999999', '#cccccc', '#ffffff',
                    '#ff0000', '#ff6600', '#ffcc00', '#33cc33', '#0066cc', '#6600cc'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onTextColor(color)}
                      className="w-6 h-6 rounded border border-gray-300"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Undo/Redo */}
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            className={`p-2 rounded hover:bg-gray-200 ${!canUndo ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Undo (Ctrl+Z)"
          >
            <Undo className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            className={`p-2 rounded hover:bg-gray-200 ${!canRedo ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Redo (Ctrl+Y)"
          >
            <Redo className="w-4 h-4" />
          </button>

          {/* Clear Formatting */}
          <button
            type="button"
            onClick={onClearFormat}
            className="p-2 rounded hover:bg-gray-200"
            title="Clear Formatting"
          >
            <Eraser className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RichTextToolbar;

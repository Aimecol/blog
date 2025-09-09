'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Type, Palette } from 'lucide-react';
import { FONT_SIZES, COLORS, HEADING_OPTIONS } from '@/constants/editorConfig';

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

interface EditorDropdownsProps {
  editorFormat: EditorFormat;
  showColorPicker: boolean;
  showFontSizeMenu: boolean;
  showHeadingMenu: boolean;
  onToggleColorPicker: () => void;
  onToggleFontSizeMenu: () => void;
  onToggleHeadingMenu: () => void;
  onFontSize: (size: string) => void;
  onTextColor: (color: string) => void;
  onHeading: (heading: 'none' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') => void;
}

const EditorDropdowns: React.FC<EditorDropdownsProps> = ({
  editorFormat,
  showColorPicker,
  showFontSizeMenu,
  showHeadingMenu,
  onToggleColorPicker,
  onToggleFontSizeMenu,
  onToggleHeadingMenu,
  onFontSize,
  onTextColor,
  onHeading
}) => {
  return (
    <div className="flex items-center space-x-2">
      {/* Heading Selector */}
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleHeadingMenu}
          className="min-w-[80px] justify-start"
          title="Text Style"
        >
          <Type className="w-4 h-4 mr-1" />
          <span className="text-xs">
            {HEADING_OPTIONS.find(h => h.value === editorFormat.heading)?.label || 'Normal'}
          </span>
        </Button>
        
        {showHeadingMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 min-w-[120px]">
            {HEADING_OPTIONS.map((heading) => (
              <button
                key={heading.value}
                onClick={() => {
                  onHeading(heading.value);
                  onToggleHeadingMenu();
                }}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${
                  editorFormat.heading === heading.value ? 'bg-blue-50 text-blue-600' : ''
                }`}
              >
                {heading.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Font Size Selector */}
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleFontSizeMenu}
          className="min-w-[60px] justify-start"
          title="Font Size"
        >
          <span className="text-xs">{editorFormat.fontSize}</span>
        </Button>
        
        {showFontSizeMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
            {FONT_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => {
                  onFontSize(size);
                  onToggleFontSizeMenu();
                }}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${
                  editorFormat.fontSize === size ? 'bg-blue-50 text-blue-600' : ''
                }`}
                style={{ fontSize: size }}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Color Picker */}
      <div className="relative">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleColorPicker}
          className="p-2"
          title="Text Color"
        >
          <Palette className="w-4 h-4" />
          <div
            className="w-3 h-3 border border-gray-300 ml-1"
            style={{ backgroundColor: editorFormat.textColor }}
          />
        </Button>
        
        {showColorPicker && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 p-3">
            <div className="grid grid-cols-6 gap-1 w-48">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    onTextColor(color);
                    onToggleColorPicker();
                  }}
                  className={`w-6 h-6 border border-gray-300 rounded hover:scale-110 transition-transform ${
                    editorFormat.textColor === color ? 'ring-2 ring-blue-500' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            
            {/* Custom color input */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <label className="block text-xs text-gray-600 mb-1">Custom Color:</label>
              <input
                type="color"
                value={editorFormat.textColor}
                onChange={(e) => onTextColor(e.target.value)}
                className="w-full h-8 border border-gray-300 rounded cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditorDropdowns;

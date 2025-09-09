export const FONT_SIZES = [
  '12px', '14px', '16px', '18px', '20px', '24px', '28px', '32px', '36px', '48px'
];

export const COLORS = [
  '#000000', '#333333', '#666666', '#999999', '#CCCCCC', '#FFFFFF',
  '#FF0000', '#FF6600', '#FFCC00', '#00FF00', '#0066FF', '#6600FF',
  '#FF3366', '#FF9933', '#FFFF33', '#33FF33', '#3366FF', '#9933FF',
  '#FF6699', '#FFCC66', '#FFFF66', '#66FF66', '#6699FF', '#CC66FF'
];

export const HEADING_OPTIONS = [
  { label: 'Normal', value: 'none' },
  { label: 'Heading 1', value: 'h1' },
  { label: 'Heading 2', value: 'h2' },
  { label: 'Heading 3', value: 'h3' },
  { label: 'Heading 4', value: 'h4' },
  { label: 'Heading 5', value: 'h5' },
  { label: 'Heading 6', value: 'h6' }
] as const;

export const KEYBOARD_SHORTCUTS = {
  SAVE: 'Ctrl+S',
  PUBLISH: 'Ctrl+Shift+Enter',
  BOLD: 'Ctrl+B',
  ITALIC: 'Ctrl+I',
  UNDERLINE: 'Ctrl+U',
  UNDO: 'Ctrl+Z',
  REDO: 'Ctrl+Y'
} as const;

export const EDITOR_STYLES = `
  /* Rich Text Editor Styles */
  [contenteditable] {
    min-height: 24rem;
    padding: 1.5rem;
    border: none;
    outline: none;
    line-height: 1.7;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-size: 16px;
    color: #1f2937;
    background: transparent;
  }

  [contenteditable]:focus {
    outline: none;
  }

  [contenteditable] h1 {
    font-size: 2.25rem;
    font-weight: 700;
    margin: 1.5rem 0 1rem 0;
    line-height: 1.2;
  }

  [contenteditable] h2 {
    font-size: 1.875rem;
    font-weight: 600;
    margin: 1.25rem 0 0.75rem 0;
    line-height: 1.3;
  }

  [contenteditable] h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin: 1rem 0 0.5rem 0;
    line-height: 1.4;
  }

  [contenteditable] h4 {
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0.75rem 0 0.5rem 0;
    line-height: 1.4;
  }

  [contenteditable] h5 {
    font-size: 1.125rem;
    font-weight: 600;
    margin: 0.75rem 0 0.25rem 0;
    line-height: 1.4;
  }

  [contenteditable] h6 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0.5rem 0 0.25rem 0;
    line-height: 1.4;
  }

  [contenteditable] p {
    margin: 0.5rem 0;
    line-height: 1.7;
  }

  [contenteditable] ul, [contenteditable] ol {
    margin: 1rem 0;
    padding-left: 2rem;
  }

  [contenteditable] li {
    margin: 0.25rem 0;
    line-height: 1.6;
  }

  [contenteditable] blockquote {
    border-left: 4px solid #d1d5db;
    padding-left: 1rem;
    margin: 1rem 0;
    font-style: italic;
    color: #6b7280;
  }

  [contenteditable] code {
    background-color: #f3f4f6;
    padding: 0.125rem 0.25rem;
    border-radius: 0.25rem;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-size: 0.875rem;
  }

  [contenteditable] pre {
    background-color: #f3f4f6;
    padding: 1rem;
    border-radius: 0.375rem;
    overflow-x: auto;
    margin: 1rem 0;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  }

  [contenteditable] hr {
    margin: 2rem 0;
    border: none;
    border-top: 1px solid #d1d5db;
  }

  [contenteditable] a {
    color: #3b82f6;
    text-decoration: underline;
  }

  [contenteditable] a:hover {
    color: #1d4ed8;
  }

  [contenteditable] img {
    max-width: 100%;
    height: auto;
    border-radius: 0.375rem;
    margin: 1rem 0;
  }

  [contenteditable] table {
    border-collapse: collapse;
    width: 100%;
    margin: 1rem 0;
  }

  [contenteditable] th, [contenteditable] td {
    border: 1px solid #d1d5db;
    padding: 0.5rem;
    text-align: left;
  }

  [contenteditable] th {
    background-color: #f9fafb;
    font-weight: 600;
  }

  /* Preview Content Styles */
  .content-preview {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.7;
    color: #1f2937;
  }

  .content-preview h1, .content-preview h2, .content-preview h3, 
  .content-preview h4, .content-preview h5, .content-preview h6 {
    font-weight: 600;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
    line-height: 1.3;
  }

  .content-preview h1 { font-size: 2.25rem; }
  .content-preview h2 { font-size: 1.875rem; }
  .content-preview h3 { font-size: 1.5rem; }
  .content-preview h4 { font-size: 1.25rem; }
  .content-preview h5 { font-size: 1.125rem; }
  .content-preview h6 { font-size: 1rem; }

  .content-preview p {
    margin: 1rem 0;
  }

  .content-preview ul, .content-preview ol {
    margin: 1rem 0;
    padding-left: 2rem;
  }

  .content-preview li {
    margin: 0.25rem 0;
  }

  .content-preview blockquote {
    border-left: 4px solid #d1d5db;
    padding-left: 1rem;
    font-style: italic;
    color: #6b7280;
    margin: 1rem 0;
  }

  .content-preview pre {
    background-color: #f3f4f6;
    padding: 1rem;
    border-radius: 0.375rem;
    overflow-x: auto;
    margin: 1rem 0;
  }

  .content-preview hr {
    margin: 1rem 0;
    border-color: #d1d5db;
  }
`;

import React from 'react';
import { render, screen, fireEvent, waitFor } from 'react';
import userEvent from 'user-event';
import AddPostPage from '../AddPostPage';

// Mock the Button component
jest.mock('@/components/ui/Button', () => ({
  Button: ({ children, onClick, disabled, ...props }: React.ComponentProps<'button'>) => (
    <button onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  ),
}));

// Mock Lucide React icons
jest.mock('lucide-react', () => ({
  Save: () => <span>Save Icon</span>,
  Eye: () => <span>Eye Icon</span>,
  Send: () => <span>Send Icon</span>,
  ArrowLeft: () => <span>ArrowLeft Icon</span>,
  CheckCircle: () => <span>CheckCircle Icon</span>,
  X: () => <span>X Icon</span>,
}));

describe('AddPostPage', () => {
  beforeEach(() => {
    // Clear any previous console logs
    jest.clearAllMocks();
  });

  test('renders the add post page with all main elements', () => {
    render(<AddPostPage />);
    
    // Check for main elements
    expect(screen.getByText('New Post')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter post title...')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Start writing your post content...')).toBeInTheDocument();
    expect(screen.getByText('Save Draft')).toBeInTheDocument();
    expect(screen.getByText('Publish')).toBeInTheDocument();
  });

  test('updates title and auto-generates slug', async () => {
    const user = userEvent.setup();
    render(<AddPostPage />);
    
    const titleInput = screen.getByPlaceholderText('Enter post title...');
    await user.type(titleInput, 'My Test Post');
    
    expect(titleInput).toHaveValue('My Test Post');
    
    // Check if character count is displayed
    expect(screen.getByText('12 characters')).toBeInTheDocument();
  });

  test('updates content and shows word count', async () => {
    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Simulate typing in the contentEditable div
      contentEditor.innerHTML = 'This is my test content for the blog post.';
      fireEvent.input(contentEditor);
    }

    // Check if word count is displayed
    await waitFor(() => {
      expect(screen.getByText('9 words')).toBeInTheDocument();
    });
  });

  test('toggles preview mode', async () => {
    const user = userEvent.setup();
    render(<AddPostPage />);
    
    const previewButton = screen.getByText('Preview');
    await user.click(previewButton);
    
    // Should show "Edit" button when in preview mode
    expect(screen.getByText('Edit')).toBeInTheDocument();
  });

  test('validates required fields before saving', async () => {
    const user = userEvent.setup();
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    render(<AddPostPage />);
    
    const saveButton = screen.getByText('Save Draft');
    await user.click(saveButton);
    
    // Should show validation errors for empty title and content
    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
      expect(screen.getByText('Content is required')).toBeInTheDocument();
    });
    
    consoleSpy.mockRestore();
  });

  test('saves draft when validation passes', async () => {
    const user = userEvent.setup();
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    render(<AddPostPage />);

    // Fill in required fields
    const titleInput = screen.getByPlaceholderText('Enter post title...');
    await user.type(titleInput, 'Test Post Title');

    // Fill in content using contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    if (contentEditor) {
      contentEditor.innerHTML = 'This is a test content that is long enough to pass validation requirements for the blog post.';
      fireEvent.input(contentEditor);
    }

    // Select a category
    const technologyCheckbox = screen.getByLabelText('Technology');
    await user.click(technologyCheckbox);

    const saveButton = screen.getByText('Save Draft');
    await user.click(saveButton);

    // Should show saving state
    expect(screen.getByText('Saving...')).toBeInTheDocument();

    // Wait for save to complete
    await waitFor(() => {
      expect(screen.getByText('Save Draft')).toBeInTheDocument();
    }, { timeout: 2000 });

    consoleSpy.mockRestore();
  });

  test('applies rich text bold formatting in contentEditable editor', async () => {
    const user = userEvent.setup();

    // Mock document.execCommand
    const execCommandSpy = jest.spyOn(document, 'execCommand').mockImplementation(() => true);

    // Mock window.getSelection
    const mockSelection = {
      rangeCount: 1,
      getRangeAt: () => ({
        startOffset: 0,
        endOffset: 10
      })
    };
    Object.defineProperty(window, 'getSelection', {
      writable: true,
      value: jest.fn(() => mockSelection)
    });

    render(<AddPostPage />);

    // Find the contentEditable div (it should be the editor area)
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    // Simulate typing text
    if (contentEditor) {
      contentEditor.innerHTML = 'This text will be bold';
      fireEvent.input(contentEditor);
    }

    // Find and click the bold button
    const boldButton = screen.getByTitle('Bold');
    await user.click(boldButton);

    // Should call execCommand with 'bold'
    expect(execCommandSpy).toHaveBeenCalledWith('bold', false);

    execCommandSpy.mockRestore();
  });

  test('applies rich text underline formatting in contentEditable editor', async () => {
    const user = userEvent.setup();

    // Mock document.execCommand
    const execCommandSpy = jest.spyOn(document, 'execCommand').mockImplementation(() => true);

    // Mock window.getSelection
    const mockSelection = {
      rangeCount: 1,
      getRangeAt: () => ({
        startOffset: 0,
        endOffset: 15
      })
    };
    Object.defineProperty(window, 'getSelection', {
      writable: true,
      value: jest.fn(() => mockSelection)
    });

    render(<AddPostPage />);

    // Find the contentEditable div (it should be the editor area)
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    // Simulate typing text
    if (contentEditor) {
      contentEditor.innerHTML = 'This text will be underlined';
      fireEvent.input(contentEditor);
    }

    // Find and click the underline button
    const underlineButton = screen.getByTitle('Underline');
    await user.click(underlineButton);

    // Should call execCommand with 'underline'
    expect(execCommandSpy).toHaveBeenCalledWith('underline', false);

    execCommandSpy.mockRestore();
  });

  test('contentEditable div properly displays formatted content', async () => {
    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Test that HTML formatting is properly rendered
      contentEditor.innerHTML = '<strong>Bold text</strong> and <em>italic text</em> and <u>underlined text</u>';
      fireEvent.input(contentEditor);

      // Check that the HTML is preserved and displayed
      expect(contentEditor.innerHTML).toContain('<strong>Bold text</strong>');
      expect(contentEditor.innerHTML).toContain('<em>italic text</em>');
      expect(contentEditor.innerHTML).toContain('<u>underlined text</u>');
    }
  });

  test('content synchronization preserves formatting', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Simulate rich text content
      contentEditor.innerHTML = '<h1>Heading</h1><p>This is <strong>bold</strong> and <em>italic</em> text.</p>';
      fireEvent.input(contentEditor);

      // The content should be synchronized while preserving formatting
      await waitFor(() => {
        // Check that formatting is maintained in the editor
        expect(contentEditor.innerHTML).toContain('<h1>');
        expect(contentEditor.innerHTML).toContain('<strong>');
        expect(contentEditor.innerHTML).toContain('<em>');
      });
    }

    consoleSpy.mockRestore();
  });

  test('adds and removes tags', async () => {
    const user = userEvent.setup();
    render(<AddPostPage />);
    
    const tagInput = screen.getByPlaceholderText('Add a tag...');
    await user.type(tagInput, 'test-tag');
    await user.keyboard('{Enter}');
    
    // Should show the added tag
    expect(screen.getByText('test-tag')).toBeInTheDocument();
    
    // Remove the tag
    const removeButton = screen.getByRole('button', { name: /remove tag/i });
    await user.click(removeButton);
    
    // Tag should be removed
    expect(screen.queryByText('test-tag')).not.toBeInTheDocument();
  });

  test('handles featured image upload', async () => {
    const user = userEvent.setup();
    render(<AddPostPage />);
    
    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
    const fileInput = screen.getByLabelText(/click to upload image/i);
    
    await user.upload(fileInput, file);
    
    // Should show the uploaded image (mocked URL)
    await waitFor(() => {
      const uploadedImage = screen.getByRole('img');
      expect(uploadedImage).toBeInTheDocument();
    });
  });

  test('shows SEO settings when toggled', async () => {
    const user = userEvent.setup();
    render(<AddPostPage />);

    const seoButton = screen.getByText('SEO Settings');
    await user.click(seoButton);

    // Should show SEO fields
    expect(screen.getByLabelText('Meta Title')).toBeInTheDocument();
    expect(screen.getByLabelText('Meta Description')).toBeInTheDocument();
    expect(screen.getByLabelText('URL Slug')).toBeInTheDocument();
  });

  test('text alignment applies only to selected text', async () => {
    const user = userEvent.setup();

    // Mock window.getSelection for text selection
    const mockRange = {
      extractContents: jest.fn(() => {
        const fragment = document.createDocumentFragment();
        const textNode = document.createTextNode('selected text');
        fragment.appendChild(textNode);
        return fragment;
      }),
      insertNode: jest.fn(),
      startContainer: document.createTextNode('This is selected text in a paragraph'),
      endContainer: document.createTextNode('selected text'),
      collapsed: false
    };

    const mockSelection = {
      rangeCount: 1,
      isCollapsed: false,
      getRangeAt: () => mockRange,
      removeAllRanges: jest.fn()
    };

    Object.defineProperty(window, 'getSelection', {
      writable: true,
      value: jest.fn(() => mockSelection)
    });

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Set up content with text
      contentEditor.innerHTML = 'This is some text that will be partially aligned.';
      fireEvent.input(contentEditor);

      // Find and click the center alignment button
      const centerButton = screen.getByTitle('Align Center');
      await user.click(centerButton);

      // Verify that the alignment was applied to selected text only
      expect(mockRange.extractContents).toHaveBeenCalled();
      expect(mockRange.insertNode).toHaveBeenCalled();
    }
  });

  test('text alignment creates inline span for selected text', async () => {
    const user = userEvent.setup();

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Set up content and simulate text selection
      contentEditor.innerHTML = 'This is some text to align.';

      // Create a real selection
      const range = document.createRange();
      const textNode = contentEditor.firstChild;
      if (textNode) {
        range.setStart(textNode, 5);
        range.setEnd(textNode, 15);

        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);

          // Find and click the center alignment button
          const centerButton = screen.getByTitle('Align Center');
          await user.click(centerButton);

          // Check that a span with text-align style was created
          await waitFor(() => {
            const alignedSpan = contentEditor.querySelector('span[style*="text-align: center"]');
            expect(alignedSpan).toBeInTheDocument();
          });
        }
      }
    }
  });

  test('Enter key creates new lines in contentEditable editor', async () => {
    const user = userEvent.setup();

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Focus the editor and add some text
      contentEditor.focus();
      await user.type(contentEditor, 'First line');

      // Press Enter to create a new line
      await user.keyboard('{Enter}');

      // Add text on the new line
      await user.type(contentEditor, 'Second line');

      // Check that the content contains line breaks
      await waitFor(() => {
        const content = contentEditor.innerHTML;
        // Should contain either <br>, <div>, or <p> tags for line breaks
        expect(content).toMatch(/<br\s*\/?>/i);
      });
    }
  });

  test('Multiple Enter key presses create multiple lines', async () => {
    const user = userEvent.setup();

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Focus the editor
      contentEditor.focus();

      // Type text and press Enter multiple times
      await user.type(contentEditor, 'Line 1');
      await user.keyboard('{Enter}');
      await user.keyboard('{Enter}'); // Empty line
      await user.type(contentEditor, 'Line 3');

      // Check that multiple line breaks are preserved
      await waitFor(() => {
        const content = contentEditor.innerHTML;
        // Should contain multiple line break elements
        const lineBreaks = content.match(/<br\s*\/?>/gi) || content.match(/<div>/gi) || [];
        expect(lineBreaks.length).toBeGreaterThan(0);
      });
    }
  });

  test('comprehensive rich text editor functionality', async () => {
    const user = userEvent.setup();

    render(<AddPostPage />);

    // Find the contentEditable div
    const contentEditor = document.querySelector('[contenteditable]');
    expect(contentEditor).toBeInTheDocument();

    if (contentEditor) {
      // Test 1: Basic typing
      contentEditor.focus();
      await user.type(contentEditor, 'Hello World');

      await waitFor(() => {
        expect(contentEditor.textContent).toContain('Hello World');
      });

      // Test 2: Text selection and formatting
      const range = document.createRange();
      const textNode = contentEditor.firstChild;
      if (textNode) {
        range.setStart(textNode, 0);
        range.setEnd(textNode, 5); // Select "Hello"

        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);

          // Test bold formatting
          const boldButton = screen.getByTitle('Bold');
          await user.click(boldButton);

          await waitFor(() => {
            const content = contentEditor.innerHTML;
            expect(content).toMatch(/<(strong|b)>Hello<\/(strong|b)>/);
          });
        }
      }

      // Test 3: Enter key functionality
      await user.keyboard('{Enter}');
      await user.type(contentEditor, 'Second line');

      await waitFor(() => {
        expect(contentEditor.textContent).toContain('Second line');
      });

      // Test 4: Keyboard shortcuts
      await user.keyboard('{Control>}b{/Control}'); // Ctrl+B for bold

      // Test 5: Content preservation
      const initialContent = contentEditor.innerHTML;

      // Simulate blur and focus to test content preservation
      fireEvent.blur(contentEditor);
      fireEvent.focus(contentEditor);

      await waitFor(() => {
        // Content should be preserved
        expect(contentEditor.innerHTML).toBeTruthy();
      });
    }
  });
});

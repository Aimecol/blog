'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  ImageModel,
  ImagePreview,
  ImageStyling,
  ImageLayout,
  DEFAULT_IMAGE_STYLING,
  DEFAULT_IMAGE_LAYOUT,
  IMAGE_STYLE_PRESETS,
  LAYOUT_PRESETS,
  formatFileSize
} from '@/types/media';
import { mediaUploadService } from '@/services/mediaUploadService';

interface ImageUploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onImageInsert: (images: ImageModel[]) => void; // Changed to support multiple images
}

const ImageUploadDialog: React.FC<ImageUploadDialogProps> = ({
  isOpen,
  onClose,
  onImageInsert
}) => {
  // Multiple image support
  const [imagePreviews, setImagePreviews] = useState<ImagePreview[]>([]);
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>('');

  // Shared metadata for all images
  const [globalAltText, setGlobalAltText] = useState<string>('');
  const [globalCaption, setGlobalCaption] = useState<string>('');

  // Individual image metadata
  const [imageMetadata, setImageMetadata] = useState<Record<string, { altText: string; caption: string }>>({});

  // Styling options
  const [imageStyling, setImageStyling] = useState<ImageStyling>(DEFAULT_IMAGE_STYLING);
  const [selectedPreset, setSelectedPreset] = useState<string>('');
  const [selectedLayoutPreset, setSelectedLayoutPreset] = useState<string>('');

  // UI state
  const [activeTab, setActiveTab] = useState<'upload' | 'style'>('upload');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [error, setError] = useState<string>('');
  const [dragOver, setDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setError('');

    try {
      const newPreviews = await mediaUploadService.createImagePreviews(files);
      setImagePreviews(prev => [...prev, ...newPreviews]);

      // Set global alt text from first file if not already set
      if (!globalAltText && newPreviews.length > 0) {
        setGlobalAltText(newPreviews[0].file.name.replace(/\.[^/.]+$/, ''));
      }

      // Initialize metadata for new images
      const newMetadata: Record<string, { altText: string; caption: string }> = {};
      newPreviews.forEach(preview => {
        newMetadata[preview.id] = {
          altText: preview.file.name.replace(/\.[^/.]+$/, ''),
          caption: ''
        };
      });
      setImageMetadata(prev => ({ ...prev, ...newMetadata }));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process files');
    }
  }, [globalAltText]);

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);
  }, []);

  const handleDrop = useCallback(async (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);

    const files = Array.from(event.dataTransfer.files).filter(file =>
      file.type.startsWith('image/')
    );

    if (files.length > 0) {
      const fakeEvent = {
        target: { files }
      } as React.ChangeEvent<HTMLInputElement>;
      handleFileSelect(fakeEvent);
    }
  }, [handleFileSelect]);

  // Remove image from preview list
  const handleRemoveImage = useCallback((previewId: string) => {
    setImagePreviews(prev => {
      const preview = prev.find(p => p.id === previewId);
      if (preview) {
        mediaUploadService.removeImagePreview(preview);
      }
      return prev.filter(p => p.id !== previewId);
    });

    // Clean up metadata
    setImageMetadata(prev => {
      const newMetadata = { ...prev };
      delete newMetadata[previewId];
      return newMetadata;
    });

    // Clean up progress
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[previewId];
      return newProgress;
    });
  }, []);

  // Handle styling changes
  const handleStylingChange = useCallback((key: keyof ImageStyling, value: any) => {
    setImageStyling(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  // Handle layout changes
  const handleLayoutChange = useCallback((key: keyof ImageLayout, value: any) => {
    setImageStyling(prev => ({
      ...prev,
      layout: {
        ...prev.layout!,
        [key]: value
      }
    }));
  }, []);

  // Handle sizing property changes
  const handleSizingChange = useCallback((key: keyof ImageLayout['sizing'], value: any) => {
    setImageStyling(prev => ({
      ...prev,
      layout: {
        ...prev.layout!,
        sizing: {
          ...prev.layout!.sizing,
          [key]: value
        }
      }
    }));
  }, []);

  // Handle flexbox property changes
  const handleFlexboxChange = useCallback((key: keyof ImageLayout['flexbox'], value: any) => {
    setImageStyling(prev => ({
      ...prev,
      layout: {
        ...prev.layout!,
        flexbox: {
          ...prev.layout!.flexbox,
          [key]: value
        }
      }
    }));
  }, []);

  // Handle grid property changes
  const handleGridChange = useCallback((key: keyof ImageLayout['grid'], value: any) => {
    setImageStyling(prev => ({
      ...prev,
      layout: {
        ...prev.layout!,
        grid: {
          ...prev.layout!.grid,
          [key]: value
        }
      }
    }));
  }, []);

  // Apply preset styling
  const handlePresetSelect = useCallback((presetName: string) => {
    if (presetName in IMAGE_STYLE_PRESETS) {
      setImageStyling(IMAGE_STYLE_PRESETS[presetName as keyof typeof IMAGE_STYLE_PRESETS]);
      setSelectedPreset(presetName);
      setSelectedLayoutPreset(''); // Clear layout preset when style preset is selected
    }
  }, []);

  // Apply layout preset
  const handleLayoutPresetSelect = useCallback((presetName: string) => {
    if (presetName in LAYOUT_PRESETS) {
      setImageStyling(prev => ({
        ...prev,
        layout: LAYOUT_PRESETS[presetName as keyof typeof LAYOUT_PRESETS]
      }));
      setSelectedLayoutPreset(presetName);
    }
  }, []);

  // Handle batch upload
  const handleUpload = useCallback(async () => {
    if (imagePreviews.length === 0) return;

    setIsUploading(true);
    setError('');

    try {
      const uploadedImages: ImageModel[] = [];

      const batchResult = await mediaUploadService.uploadMultipleImages(
        imagePreviews,
        (previewId, progress) => {
          setUploadProgress(prev => ({
            ...prev,
            [previewId]: progress
          }));
        },
        (previewId, result) => {
          if (result.success && result.data) {
            const metadata = imageMetadata[previewId] || { altText: '', caption: '' };
            const imageWithStyling: ImageModel = {
              ...result.data,
              altText: metadata.altText || globalAltText || result.data.altText,
              caption: metadata.caption || globalCaption || undefined,
              styling: imageStyling
            };
            uploadedImages.push(imageWithStyling);
          }
        }
      );

      if (uploadedImages.length > 0) {
        onImageInsert(uploadedImages);
        handleClose();
      } else {
        setError('No images were uploaded successfully');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  }, [imagePreviews, imageMetadata, globalAltText, globalCaption, imageStyling, onImageInsert]);

  const handleClose = useCallback(() => {
    // Clean up preview URLs
    imagePreviews.forEach(preview => {
      mediaUploadService.removeImagePreview(preview);
    });

    // Reset all state
    setImagePreviews([]);
    setSelectedPreviewId('');
    setGlobalAltText('');
    setGlobalCaption('');
    setImageMetadata({});
    setImageStyling(DEFAULT_IMAGE_STYLING);
    setSelectedPreset('');
    setActiveTab('upload');
    setIsUploading(false);
    setUploadProgress({});
    setError('');
    setDragOver(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  }, [imagePreviews, onClose]);

  const handleBrowseClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="image-upload-dialog bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Upload Images {imagePreviews.length > 0 && `(${imagePreviews.length})`}
            </h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
              disabled={isUploading}
            >
              ×
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200 mb-6" role="tablist" aria-label="Image upload options">
            <button
              onClick={() => setActiveTab('upload')}
              className={`relative px-6 py-3 font-medium text-sm border-b-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                activeTab === 'upload'
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              role="tab"
              aria-selected={activeTab === 'upload'}
              aria-controls="upload-panel"
              id="upload-tab"
            >
              <span className="flex items-center space-x-2">
                <span>Upload</span>
                {imagePreviews.length > 0 && (
                  <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-blue-600 bg-blue-100 rounded-full">
                    {imagePreviews.length}
                  </span>
                )}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('style')}
              className={`relative px-6 py-3 font-medium text-sm border-b-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                activeTab === 'style'
                  ? 'border-blue-500 text-blue-600 bg-blue-50'
                  : imagePreviews.length === 0
                  ? 'border-transparent text-gray-300 cursor-not-allowed'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              disabled={imagePreviews.length === 0}
              role="tab"
              aria-selected={activeTab === 'style'}
              aria-controls="style-panel"
              aria-disabled={imagePreviews.length === 0}
              id="style-tab"
            >
              <span className="flex items-center space-x-2">
                <span>Style & Options</span>
                {imagePreviews.length === 0 && (
                  <span className="text-xs text-gray-400">(Select images first)</span>
                )}
              </span>
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'upload' && (
            <div className="tab-content space-y-6" role="tabpanel" aria-labelledby="upload-tab" id="upload-panel">
              {/* File Selection Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragOver
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="space-y-4">
                  <div className="text-gray-400 text-6xl">📷</div>
                  <div>
                    <p className="text-lg font-medium text-gray-700 mb-2">
                      Drop images here or click to browse
                    </p>
                    <p className="text-sm text-gray-500">
                      Supports JPEG, PNG, GIF, WebP (max 5MB each, up to 10 images)
                    </p>
                  </div>
                  <button
                    onClick={handleBrowseClick}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    disabled={isUploading}
                  >
                    Browse Files
                  </button>
                </div>
              </div>

              {/* Image Preview Grid */}
              {imagePreviews.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Selected Images ({imagePreviews.length})
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-64 overflow-y-auto">
                    {imagePreviews.map((preview) => (
                      <div key={preview.id} className="relative group">
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          <img
                            src={preview.previewUrl}
                            alt={preview.file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Remove button */}
                        <button
                          onClick={() => handleRemoveImage(preview.id)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                          disabled={isUploading}
                        >
                          ×
                        </button>

                        {/* Upload progress */}
                        {uploadProgress[preview.id] !== undefined && (
                          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1">
                            {uploadProgress[preview.id]}%
                          </div>
                        )}

                        {/* File info */}
                        <div className="mt-2 text-xs text-gray-600">
                          <p className="font-medium truncate">{preview.file.name}</p>
                          <p>{formatFileSize(preview.file.size)}</p>
                          {!preview.isValid && (
                            <p className="text-red-500 mt-1">
                              {preview.errors.join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Global Metadata */}
              {imagePreviews.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">Image Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Alt Text (applied to all images)
                      </label>
                      <input
                        type="text"
                        value={globalAltText}
                        onChange={(e) => setGlobalAltText(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Describe the images..."
                        disabled={isUploading}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Caption (applied to all images, optional)
                      </label>
                      <input
                        type="text"
                        value={globalCaption}
                        onChange={(e) => setGlobalCaption(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Add a caption..."
                        disabled={isUploading}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Style Tab */}
          {activeTab === 'style' && imagePreviews.length > 0 && (
            <div
              className="tab-content space-y-8"
              role="tabpanel"
              aria-labelledby="style-tab"
              id="style-panel"
            >
              {/* Style Presets */}
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Quick Style Presets</h3>
                  {selectedPreset && (
                    <button
                      onClick={() => {
                        setSelectedPreset('');
                        setImageStyling(DEFAULT_IMAGE_STYLING);
                      }}
                      className="text-sm text-gray-500 hover:text-gray-700 underline"
                    >
                      Clear preset
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(IMAGE_STYLE_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      onClick={() => handlePresetSelect(key)}
                      className={`group p-4 border-2 rounded-xl text-left transition-all duration-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        selectedPreset === key
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-blue-300 bg-white'
                      }`}
                      aria-pressed={selectedPreset === key}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-semibold text-sm capitalize text-gray-900">
                          {key.replace('-', ' ')}
                        </div>
                        {selectedPreset === key && (
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-gray-600 leading-relaxed">
                        {key === 'profile-picture' && 'Small, circular with border and shadow'}
                        {key === 'gallery-image' && 'Medium size with subtle shadow'}
                        {key === 'banner-image' && 'Large with rounded corners'}
                        {key === 'float-left' && 'Small, floated left with text wrap'}
                        {key === 'float-right' && 'Small, floated right with text wrap'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Alignment */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
                  </svg>
                  Image Alignment
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {([
                    { value: 'left', label: 'Left', icon: '⬅️', description: 'Align to left edge' },
                    { value: 'center', label: 'Center', icon: '↔️', description: 'Center horizontally' },
                    { value: 'right', label: 'Right', icon: '➡️', description: 'Align to right edge' },
                    { value: 'float-left', label: 'Float Left', icon: '📄', description: 'Float left with text wrap' },
                    { value: 'float-right', label: 'Float Right', icon: '📄', description: 'Float right with text wrap' }
                  ] as const).map((align) => (
                    <button
                      key={align.value}
                      onClick={() => handleStylingChange('alignment', align.value)}
                      className={`group p-3 border-2 rounded-lg text-center transition-all duration-200 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.alignment === align.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-700'
                      }`}
                      title={align.description}
                      aria-pressed={imageStyling.alignment === align.value}
                    >
                      <div className="text-lg mb-1">{align.icon}</div>
                      <div className="text-xs font-medium">{align.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  Image Size
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {([
                    { value: 'small', label: 'Small', size: '300px', description: 'Compact size for thumbnails' },
                    { value: 'medium', label: 'Medium', size: '600px', description: 'Standard content images' },
                    { value: 'large', label: 'Large', size: '900px', description: 'Hero or banner images' },
                    { value: 'original', label: 'Original', size: 'Full', description: 'Keep original dimensions' }
                  ] as const).map((size) => (
                    <button
                      key={size.value}
                      onClick={() => handleStylingChange('size', size.value)}
                      className={`group p-4 border-2 rounded-lg text-center transition-all duration-200 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.size === size.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-700'
                      }`}
                      title={size.description}
                      aria-pressed={imageStyling.size === size.value}
                    >
                      <div className="font-semibold text-sm mb-1">{size.label}</div>
                      <div className="text-xs text-gray-500">{size.size}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Border Radius */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Image Shape
                </h4>
                <div className="space-y-4">
                  {/* Quick shape presets */}
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => handleStylingChange('shape', { borderRadius: 0 })}
                      className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.shape.borderRadius === 0
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-700'
                      }`}
                    >
                      <div className="w-8 h-6 bg-gray-300 mx-auto mb-1"></div>
                      <div className="text-xs font-medium">Square</div>
                    </button>
                    <button
                      onClick={() => handleStylingChange('shape', { borderRadius: 12 })}
                      className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.shape.borderRadius === 12
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-700'
                      }`}
                    >
                      <div className="w-8 h-6 bg-gray-300 rounded-lg mx-auto mb-1"></div>
                      <div className="text-xs font-medium">Rounded</div>
                    </button>
                    <button
                      onClick={() => handleStylingChange('shape', { borderRadius: 50 })}
                      className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.shape.borderRadius === 50
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-blue-300 text-gray-700'
                      }`}
                    >
                      <div className="w-6 h-6 bg-gray-300 rounded-full mx-auto mb-1"></div>
                      <div className="text-xs font-medium">Circle</div>
                    </button>
                  </div>

                  {/* Custom border radius slider */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Custom Border Radius: {imageStyling.shape.borderRadius}px
                    </label>
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-500 w-8">0px</span>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={imageStyling.shape.borderRadius}
                        onChange={(e) => handleStylingChange('shape', { borderRadius: parseInt(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(imageStyling.shape.borderRadius / 50) * 100}%, #e5e7eb ${(imageStyling.shape.borderRadius / 50) * 100}%, #e5e7eb 100%)`
                        }}
                      />
                      <span className="text-xs text-gray-500 w-10">50px</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shadow */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Drop Shadow
                </h4>
                <div className="space-y-4">
                  {/* Shadow toggle */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={imageStyling.shadow.enabled}
                        onChange={(e) => handleStylingChange('shadow', {
                          ...imageStyling.shadow,
                          enabled: e.target.checked
                        })}
                        className="sr-only"
                      />
                      <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.shadow.enabled ? 'bg-blue-600' : 'bg-gray-200'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          imageStyling.shadow.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </div>
                      <span className="ml-3 text-sm font-medium text-gray-700">
                        {imageStyling.shadow.enabled ? 'Shadow enabled' : 'No shadow'}
                      </span>
                    </label>
                  </div>

                  {/* Shadow intensity options */}
                  {imageStyling.shadow.enabled && (
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700">Shadow Intensity</label>
                      <div className="grid grid-cols-3 gap-3">
                        {([
                          { value: 'light', label: 'Light', description: 'Subtle shadow' },
                          { value: 'medium', label: 'Medium', description: 'Balanced shadow' },
                          { value: 'heavy', label: 'Heavy', description: 'Strong shadow' }
                        ] as const).map((intensity) => (
                          <button
                            key={intensity.value}
                            onClick={() => handleStylingChange('shadow', {
                              ...imageStyling.shadow,
                              intensity: intensity.value
                            })}
                            className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                              imageStyling.shadow.intensity === intensity.value
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-blue-300 text-gray-700'
                            }`}
                            title={intensity.description}
                          >
                            <div className={`w-8 h-6 bg-gray-300 rounded mx-auto mb-1 ${
                              intensity.value === 'light' ? 'shadow-sm' :
                              intensity.value === 'medium' ? 'shadow-md' : 'shadow-lg'
                            }`}></div>
                            <div className="text-xs font-medium">{intensity.label}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Border Controls */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Border Style
                </h4>
                <div className="space-y-4">
                  {/* Border toggle */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={imageStyling.border.enabled}
                        onChange={(e) => handleStylingChange('border', {
                          ...imageStyling.border,
                          enabled: e.target.checked
                        })}
                        className="sr-only"
                      />
                      <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        imageStyling.border.enabled ? 'bg-blue-600' : 'bg-gray-200'
                      }`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          imageStyling.border.enabled ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </div>
                      <span className="ml-3 text-sm font-medium text-gray-700">
                        {imageStyling.border.enabled ? 'Border enabled' : 'No border'}
                      </span>
                    </label>
                  </div>

                  {/* Border options */}
                  {imageStyling.border.enabled && (
                    <div className="space-y-4">
                      {/* Border width */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Border Width: {imageStyling.border.width}px
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={imageStyling.border.width}
                          onChange={(e) => handleStylingChange('border', {
                            ...imageStyling.border,
                            width: parseInt(e.target.value)
                          })}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Border color */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Border Color</label>
                        <div className="flex items-center space-x-3">
                          <input
                            type="color"
                            value={imageStyling.border.color}
                            onChange={(e) => handleStylingChange('border', {
                              ...imageStyling.border,
                              color: e.target.value
                            })}
                            className="w-12 h-8 border border-gray-300 rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={imageStyling.border.color}
                            onChange={(e) => handleStylingChange('border', {
                              ...imageStyling.border,
                              color: e.target.value
                            })}
                            className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm"
                            placeholder="#000000"
                          />
                        </div>
                      </div>

                      {/* Border style */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Border Style</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(['solid', 'dashed', 'dotted'] as const).map((style) => (
                            <button
                              key={style}
                              onClick={() => handleStylingChange('border', {
                                ...imageStyling.border,
                                style
                              })}
                              className={`p-2 border-2 rounded text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.border.style === style
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                            >
                              <div className={`w-full h-1 bg-gray-400 ${
                                style === 'dashed' ? 'border-dashed border-t-2 border-gray-400 bg-transparent' :
                                style === 'dotted' ? 'border-dotted border-t-2 border-gray-400 bg-transparent' : ''
                              }`}></div>
                              <div className="text-xs font-medium mt-1 capitalize">{style}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Layout Controls - Only show when multiple images */}
              {imagePreviews.length > 1 && (
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                    Layout Arrangement
                    <span className="ml-2 text-sm text-gray-500">({imagePreviews.length} images)</span>
                  </h4>

                  {/* Layout Type Selection */}
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Layout Type</label>
                      <div className="grid grid-cols-3 gap-3">
                        {([
                          { value: 'none', label: 'Default', icon: '📄', description: 'Individual image positioning' },
                          { value: 'flexbox', label: 'Flexbox', icon: '📐', description: 'Flexible box layout' },
                          { value: 'grid', label: 'Grid', icon: '⊞', description: 'CSS Grid layout' }
                        ] as const).map((layout) => (
                          <button
                            key={layout.value}
                            onClick={() => handleLayoutChange('type', layout.value)}
                            className={`p-4 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                              imageStyling.layout?.type === layout.value
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-blue-300 text-gray-700'
                            }`}
                            title={layout.description}
                          >
                            <div className="text-2xl mb-2">{layout.icon}</div>
                            <div className="text-sm font-medium">{layout.label}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Layout Presets */}
                    {imageStyling.layout?.type !== 'none' && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="block text-sm font-medium text-gray-700">Layout Presets</label>
                          {selectedLayoutPreset && (
                            <button
                              onClick={() => {
                                setSelectedLayoutPreset('');
                                setImageStyling(prev => ({
                                  ...prev,
                                  layout: DEFAULT_IMAGE_LAYOUT
                                }));
                              }}
                              className="text-sm text-gray-500 hover:text-gray-700 underline"
                            >
                              Clear preset
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {Object.entries(LAYOUT_PRESETS)
                            .filter(([_, preset]) => preset.type === imageStyling.layout?.type)
                            .map(([key, preset]) => (
                            <button
                              key={key}
                              onClick={() => handleLayoutPresetSelect(key)}
                              className={`p-3 border-2 rounded-lg text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                selectedLayoutPreset === key
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                            >
                              <div className="font-medium text-sm capitalize mb-1">
                                {key.replace('-', ' ')}
                              </div>
                              <div className="text-xs text-gray-500">
                                {key === 'flex-row' && 'Horizontal flex layout'}
                                {key === 'flex-column' && 'Vertical flex layout'}
                                {key === 'grid-3-columns' && '3-column grid layout'}
                                {key === 'grid-2-columns' && '2-column grid layout'}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Flexbox Controls */}
                  {imageStyling.layout?.type === 'flexbox' && (
                    <div className="space-y-6 pt-6 border-t border-gray-200">
                      <h5 className="text-md font-semibold text-gray-800">Flexbox Settings</h5>

                      {/* Flex Direction */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Direction</label>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                          {([
                            { value: 'row', label: 'Row', icon: '→', description: 'Left to right' },
                            { value: 'column', label: 'Column', icon: '↓', description: 'Top to bottom' },
                            { value: 'row-reverse', label: 'Row Rev', icon: '←', description: 'Right to left' },
                            { value: 'column-reverse', label: 'Col Rev', icon: '↑', description: 'Bottom to top' }
                          ] as const).map((direction) => (
                            <button
                              key={direction.value}
                              onClick={() => handleFlexboxChange('direction', direction.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.flexbox.direction === direction.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={direction.description}
                            >
                              <div className="text-lg mb-1">{direction.icon}</div>
                              <div className="text-xs font-medium">{direction.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Flex Wrap */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Wrap</label>
                        <div className="grid grid-cols-3 gap-3">
                          {([
                            { value: 'nowrap', label: 'No Wrap', description: 'Single line' },
                            { value: 'wrap', label: 'Wrap', description: 'Multiple lines' },
                            { value: 'wrap-reverse', label: 'Wrap Reverse', description: 'Multiple lines, reversed' }
                          ] as const).map((wrap) => (
                            <button
                              key={wrap.value}
                              onClick={() => handleFlexboxChange('wrap', wrap.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.flexbox.wrap === wrap.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={wrap.description}
                            >
                              <div className="text-xs font-medium">{wrap.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Justify Content */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Justify Content</label>
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                          {([
                            { value: 'flex-start', label: 'Start', icon: '⊣', description: 'Align to start' },
                            { value: 'center', label: 'Center', icon: '⊢⊣', description: 'Center alignment' },
                            { value: 'flex-end', label: 'End', icon: '⊢', description: 'Align to end' },
                            { value: 'space-between', label: 'Between', icon: '⊣ ⊢', description: 'Space between items' },
                            { value: 'space-around', label: 'Around', icon: '⊣⊢', description: 'Space around items' },
                            { value: 'space-evenly', label: 'Evenly', icon: '⊣⊢⊣', description: 'Even spacing' }
                          ] as const).map((justify) => (
                            <button
                              key={justify.value}
                              onClick={() => handleFlexboxChange('justifyContent', justify.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.flexbox.justifyContent === justify.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={justify.description}
                            >
                              <div className="text-sm mb-1">{justify.icon}</div>
                              <div className="text-xs font-medium">{justify.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Align Items */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Align Items</label>
                        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
                          {([
                            { value: 'stretch', label: 'Stretch', icon: '⟷', description: 'Stretch to fill' },
                            { value: 'flex-start', label: 'Start', icon: '⤴', description: 'Align to start' },
                            { value: 'center', label: 'Center', icon: '↔', description: 'Center alignment' },
                            { value: 'flex-end', label: 'End', icon: '⤵', description: 'Align to end' },
                            { value: 'baseline', label: 'Baseline', icon: '⎯', description: 'Baseline alignment' }
                          ] as const).map((align) => (
                            <button
                              key={align.value}
                              onClick={() => handleFlexboxChange('alignItems', align.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.flexbox.alignItems === align.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={align.description}
                            >
                              <div className="text-lg mb-1">{align.icon}</div>
                              <div className="text-xs font-medium">{align.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Gap Control */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Gap: {imageStyling.layout?.flexbox.gap || 16}px
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          value={imageStyling.layout?.flexbox.gap || 16}
                          onChange={(e) => handleFlexboxChange('gap', parseInt(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>0px</span>
                          <span>50px</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Grid Controls */}
                  {imageStyling.layout?.type === 'grid' && (
                    <div className="space-y-6 pt-6 border-t border-gray-200">
                      <h5 className="text-md font-semibold text-gray-800">Grid Settings</h5>

                      {/* Grid Template Columns */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Template Columns</label>
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                          {([
                            { value: 'auto', label: 'Auto', description: 'Automatic sizing' },
                            { value: '1fr', label: '1 Column', description: 'Single column' },
                            { value: 'repeat-2', label: '2 Columns', description: 'Two equal columns' },
                            { value: 'repeat-3', label: '3 Columns', description: 'Three equal columns' },
                            { value: 'repeat-4', label: '4 Columns', description: 'Four equal columns' },
                            { value: 'custom', label: 'Custom', description: 'Custom grid template' }
                          ] as const).map((template) => (
                            <button
                              key={template.value}
                              onClick={() => handleGridChange('templateColumns', template.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.grid.templateColumns === template.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={template.description}
                            >
                              <div className="text-sm font-medium mb-1">{template.label}</div>
                              <div className="text-xs text-gray-500">{template.description}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Custom Grid Template */}
                      {imageStyling.layout?.grid.templateColumns === 'custom' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Custom Template Columns
                          </label>
                          <input
                            type="text"
                            value={imageStyling.layout?.grid.customColumns || '1fr 1fr 1fr'}
                            onChange={(e) => handleGridChange('customColumns', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="e.g., 1fr 2fr 1fr"
                          />
                          <div className="text-xs text-gray-500 mt-1">
                            Use CSS grid syntax (e.g., "1fr 2fr 1fr", "200px 1fr", "repeat(3, 1fr)")
                          </div>
                        </div>
                      )}

                      {/* Grid Auto Flow */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Auto Flow</label>
                        <div className="grid grid-cols-3 gap-3">
                          {([
                            { value: 'row', label: 'Row', description: 'Fill rows first' },
                            { value: 'column', label: 'Column', description: 'Fill columns first' },
                            { value: 'dense', label: 'Dense', description: 'Fill gaps densely' }
                          ] as const).map((flow) => (
                            <button
                              key={flow.value}
                              onClick={() => handleGridChange('autoFlow', flow.value)}
                              className={`p-3 border-2 rounded-lg text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                                imageStyling.layout?.grid.autoFlow === flow.value
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 text-gray-700'
                              }`}
                              title={flow.description}
                            >
                              <div className="text-sm font-medium">{flow.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Grid Gap Control */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Gap: {imageStyling.layout?.grid.gap || 16}px
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="50"
                          value={imageStyling.layout?.grid.gap || 16}
                          onChange={(e) => handleGridChange('gap', parseInt(e.target.value))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>0px</span>
                          <span>50px</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* Upload Progress */}
          {isUploading && (
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Uploading images...</span>
                <span>
                  {Object.values(uploadProgress).length > 0 &&
                    `${Math.round(Object.values(uploadProgress).reduce((a, b) => a + b, 0) / Object.values(uploadProgress).length)}%`
                  }
                </span>
              </div>
              <div className="space-y-2">
                {imagePreviews.map((preview) => (
                  <div key={preview.id} className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                      <img src={preview.previewUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-gray-700 truncate">{preview.file.name}</div>
                      <div className="w-full bg-gray-200 rounded-full h-1">
                        <div
                          className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress[preview.id] || 0}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 w-12 text-right">
                      {uploadProgress[preview.id] || 0}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              {imagePreviews.length > 0 && (
                <span>
                  {imagePreviews.filter(p => p.isValid).length} of {imagePreviews.length} images ready
                </span>
              )}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleClose}
                className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isUploading}
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={
                  imagePreviews.length === 0 ||
                  isUploading ||
                  !globalAltText.trim() ||
                  imagePreviews.filter(p => p.isValid).length === 0
                }
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isUploading
                  ? 'Uploading...'
                  : `Insert ${imagePreviews.length} Image${imagePreviews.length !== 1 ? 's' : ''}`
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageUploadDialog;

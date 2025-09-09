// Media content models for ContentEditor

export interface ImageLayout {
  type: 'none' | 'flexbox' | 'grid';
  display: 'block' | 'inline'; // New: inline vs block layout
  flexbox: {
    direction: 'row' | 'column' | 'row-reverse' | 'column-reverse';
    wrap: 'nowrap' | 'wrap' | 'wrap-reverse';
    justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
    alignItems: 'stretch' | 'flex-start' | 'center' | 'flex-end' | 'baseline';
    gap: number; // in pixels
  };
  grid: {
    templateColumns: 'auto' | '1fr' | '2fr' | 'repeat-2' | 'repeat-3' | 'repeat-4' | 'custom';
    customColumns?: string;
    gap: number; // in pixels
    autoFlow: 'row' | 'column' | 'dense';
  };
  sizing: {
    width: 'auto' | 'fit-content' | 'full-width' | 'custom';
    customWidth?: string; // CSS width value
    maxWidth?: string; // CSS max-width value
  };
}

export interface ImageStyling {
  alignment: 'left' | 'center' | 'right' | 'float-left' | 'float-right';
  size: 'small' | 'medium' | 'large' | 'original' | 'custom';
  customWidth?: number;
  customHeight?: number;
  border: {
    enabled: boolean;
    width: number;
    color: string;
    style: 'solid' | 'dashed' | 'dotted';
  };
  shadow: {
    enabled: boolean;
    intensity: 'light' | 'medium' | 'heavy';
  };
  shape: {
    borderRadius: number; // 0-50 for rounded corners, 50 for circle
  };
  spacing: {
    marginTop: number;
    marginBottom: number;
    marginLeft: number;
    marginRight: number;
  };
  filters: {
    brightness: number; // 0-200, 100 is normal
    contrast: number; // 0-200, 100 is normal
    saturation: number; // 0-200, 100 is normal
    grayscale: number; // 0-100, 0 is normal
  };
  layout?: ImageLayout;
}

export interface ImageModel {
  id: string;
  url: string;
  altText: string;
  caption?: string;
  width?: number;
  height?: number;
  fileSize: number; // in bytes
  fileName: string;
  mimeType: string;
  uploadDate: Date;
  thumbnailUrl?: string;
  isUploaded: boolean;
  uploadProgress?: number; // 0-100 for upload progress
  styling?: ImageStyling;
}

export interface VideoModel {
  id: string;
  url: string;
  title: string;
  description?: string;
  duration?: number; // in seconds
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  fileSize?: number; // in bytes
  fileName?: string;
  mimeType?: string;
  format?: string; // mp4, webm, etc.
  uploadDate: Date;
  isUploaded: boolean;
  uploadProgress?: number;
  // For embedded videos (YouTube, Vimeo, etc.)
  embedId?: string;
  platform?: 'youtube' | 'vimeo' | 'direct';
}

export interface LinkModel {
  id: string;
  url: string;
  title: string;
  description?: string;
  faviconUrl?: string;
  previewImageUrl?: string;
  domain: string;
  isExternal: boolean;
  openInNewTab: boolean;
  createdDate: Date;
  lastChecked?: Date;
  isValid: boolean;
}

// Upload-related types
export interface UploadConfig {
  maxFileSize: number; // in bytes
  allowedTypes: string[]; // MIME types
  maxWidth?: number;
  maxHeight?: number;
  quality?: number; // for image compression (0-1)
  maxFiles?: number; // maximum number of files for batch upload
}

export interface UploadResult {
  success: boolean;
  data?: ImageModel | VideoModel;
  error?: string;
  progress?: number;
}

export interface BatchUploadResult {
  results: UploadResult[];
  totalSuccess: number;
  totalFailed: number;
  overallProgress: number;
}

export interface ImagePreview {
  id: string;
  file: File;
  previewUrl: string;
  isValid: boolean;
  errors: string[];
  uploadProgress: number;
  isUploading: boolean;
}

export interface MediaInsertOptions {
  type: 'image' | 'video' | 'link';
  position?: 'cursor' | 'end';
  wrapInParagraph?: boolean;
}

// File validation result
export interface FileValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// Default configurations
export const DEFAULT_IMAGE_CONFIG: UploadConfig = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  maxWidth: 2048,
  maxHeight: 2048,
  quality: 0.8,
  maxFiles: 10
};

export const DEFAULT_IMAGE_LAYOUT: ImageLayout = {
  type: 'none',
  display: 'block',
  flexbox: {
    direction: 'row',
    wrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16
  },
  grid: {
    templateColumns: 'repeat-3',
    gap: 16,
    autoFlow: 'row'
  },
  sizing: {
    width: 'auto',
    maxWidth: '100%'
  }
};

export const DEFAULT_IMAGE_STYLING: ImageStyling = {
  alignment: 'center',
  size: 'medium',
  border: {
    enabled: false,
    width: 1,
    color: '#e5e7eb',
    style: 'solid'
  },
  shadow: {
    enabled: false,
    intensity: 'light'
  },
  shape: {
    borderRadius: 8
  },
  spacing: {
    marginTop: 16,
    marginBottom: 16,
    marginLeft: 0,
    marginRight: 0
  },
  filters: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    grayscale: 0
  },
  layout: DEFAULT_IMAGE_LAYOUT
};

// Layout preset configurations
export const LAYOUT_PRESETS = {
  'flex-row': {
    type: 'flexbox',
    display: 'block',
    flexbox: {
      direction: 'row',
      wrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 16
    },
    grid: DEFAULT_IMAGE_LAYOUT.grid,
    sizing: {
      width: 'auto',
      maxWidth: '100%'
    }
  } as ImageLayout,

  'flex-column': {
    type: 'flexbox',
    display: 'block',
    flexbox: {
      direction: 'column',
      wrap: 'nowrap',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: 20
    },
    grid: DEFAULT_IMAGE_LAYOUT.grid,
    sizing: {
      width: 'auto',
      maxWidth: '100%'
    }
  } as ImageLayout,

  'flex-inline': {
    type: 'flexbox',
    display: 'inline',
    flexbox: {
      direction: 'row',
      wrap: 'nowrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8
    },
    grid: DEFAULT_IMAGE_LAYOUT.grid,
    sizing: {
      width: 'fit-content',
      maxWidth: '50%'
    }
  } as ImageLayout,

  'grid-3-columns': {
    type: 'grid',
    display: 'block',
    flexbox: DEFAULT_IMAGE_LAYOUT.flexbox,
    grid: {
      templateColumns: 'repeat-3',
      gap: 16,
      autoFlow: 'row'
    },
    sizing: {
      width: 'auto',
      maxWidth: '100%'
    }
  } as ImageLayout,

  'grid-2-columns': {
    type: 'grid',
    display: 'block',
    flexbox: DEFAULT_IMAGE_LAYOUT.flexbox,
    grid: {
      templateColumns: 'repeat-2',
      gap: 20,
      autoFlow: 'row'
    },
    sizing: {
      width: 'auto',
      maxWidth: '100%'
    }
  } as ImageLayout,

  'grid-inline': {
    type: 'grid',
    display: 'inline',
    flexbox: DEFAULT_IMAGE_LAYOUT.flexbox,
    grid: {
      templateColumns: 'repeat-2',
      gap: 12,
      autoFlow: 'row'
    },
    sizing: {
      width: 'fit-content',
      maxWidth: '60%'
    }
  } as ImageLayout
};

// Preset styling configurations
export const IMAGE_STYLE_PRESETS = {
  'profile-picture': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'center',
    size: 'small',
    shape: { borderRadius: 50 },
    border: { enabled: true, width: 2, color: '#3b82f6', style: 'solid' },
    shadow: { enabled: true, intensity: 'medium' }
  } as ImageStyling,

  'gallery-image': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'center',
    size: 'medium',
    shape: { borderRadius: 12 },
    shadow: { enabled: true, intensity: 'light' },
    layout: LAYOUT_PRESETS['grid-3-columns']
  } as ImageStyling,

  'banner-image': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'center',
    size: 'large',
    shape: { borderRadius: 16 },
    spacing: { marginTop: 24, marginBottom: 24, marginLeft: 0, marginRight: 0 }
  } as ImageStyling,

  'float-left': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'float-left',
    size: 'small',
    spacing: { marginTop: 8, marginBottom: 8, marginLeft: 0, marginRight: 16 }
  } as ImageStyling,

  'float-right': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'float-right',
    size: 'small',
    spacing: { marginTop: 8, marginBottom: 8, marginLeft: 16, marginRight: 0 }
  } as ImageStyling,

  'flex-gallery': {
    ...DEFAULT_IMAGE_STYLING,
    alignment: 'center',
    size: 'medium',
    shape: { borderRadius: 8 },
    shadow: { enabled: true, intensity: 'light' },
    layout: LAYOUT_PRESETS['flex-row']
  } as ImageStyling
};

export const DEFAULT_VIDEO_CONFIG: UploadConfig = {
  maxFileSize: 50 * 1024 * 1024, // 50MB
  allowedTypes: ['video/mp4', 'video/webm', 'video/ogg']
};

// Utility functions
export const generateMediaId = (): string => {
  return `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const getImageDimensions = (file: File): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};

export const validateImageFile = (file: File, config: UploadConfig = DEFAULT_IMAGE_CONFIG): FileValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check file type
  if (!config.allowedTypes.includes(file.type)) {
    errors.push(`File type ${file.type} is not allowed. Allowed types: ${config.allowedTypes.join(', ')}`);
  }

  // Check file size
  if (file.size > config.maxFileSize) {
    errors.push(`File size ${formatFileSize(file.size)} exceeds maximum allowed size of ${formatFileSize(config.maxFileSize)}`);
  }

  // Warnings for large files
  if (file.size > config.maxFileSize * 0.8) {
    warnings.push('File size is quite large and may take longer to upload');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

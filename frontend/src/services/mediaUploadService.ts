import {
  ImageModel,
  UploadResult,
  BatchUploadResult,
  ImagePreview,
  UploadConfig,
  DEFAULT_IMAGE_CONFIG,
  generateMediaId,
  getImageDimensions,
  validateImageFile
} from '@/types/media';

export class MediaUploadService {
  private config: UploadConfig;

  constructor(config: UploadConfig = DEFAULT_IMAGE_CONFIG) {
    this.config = config;
  }

  /**
   * Upload an image file and return the result
   */
  async uploadImage(
    file: File, 
    onProgress?: (progress: number) => void
  ): Promise<UploadResult> {
    try {
      // Validate file
      const validation = validateImageFile(file, this.config);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors.join(', ')
        };
      }

      // Get image dimensions
      const dimensions = await getImageDimensions(file);

      // Check dimensions if limits are set
      if (this.config.maxWidth && dimensions.width > this.config.maxWidth) {
        return {
          success: false,
          error: `Image width ${dimensions.width}px exceeds maximum allowed width of ${this.config.maxWidth}px`
        };
      }

      if (this.config.maxHeight && dimensions.height > this.config.maxHeight) {
        return {
          success: false,
          error: `Image height ${dimensions.height}px exceeds maximum allowed height of ${this.config.maxHeight}px`
        };
      }

      // For now, we'll use local storage/blob URLs
      // In a real application, this would upload to a server
      const imageUrl = await this.processImageFile(file, onProgress);
      
      const imageModel: ImageModel = {
        id: generateMediaId(),
        url: imageUrl,
        altText: file.name.replace(/\.[^/.]+$/, ''), // Remove extension for alt text
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        width: dimensions.width,
        height: dimensions.height,
        uploadDate: new Date(),
        isUploaded: true,
        uploadProgress: 100
      };

      return {
        success: true,
        data: imageModel
      };

    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown upload error'
      };
    }
  }

  /**
   * Process image file (compress, resize if needed)
   */
  private async processImageFile(
    file: File, 
    onProgress?: (progress: number) => void
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        if (event.target?.result) {
          // Simulate upload progress
          if (onProgress) {
            let progress = 0;
            const interval = setInterval(() => {
              progress += 10;
              onProgress(progress);
              if (progress >= 100) {
                clearInterval(interval);
              }
            }, 100);
          }

          // For demo purposes, we'll use the data URL
          // In production, this would be uploaded to a server
          resolve(event.target.result as string);
        } else {
          reject(new Error('Failed to read file'));
        }
      };

      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };

      reader.readAsDataURL(file);
    });
  }

  /**
   * Compress image if needed
   */
  private async compressImage(file: File, quality: number = 0.8): Promise<File> {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Set canvas dimensions
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // Draw and compress
        ctx?.drawImage(img, 0, 0);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: file.type,
                lastModified: Date.now()
              });
              resolve(compressedFile);
            } else {
              resolve(file); // Return original if compression fails
            }
          },
          file.type,
          quality
        );
      };

      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Create thumbnail for image
   */
  async createThumbnail(file: File, maxSize: number = 200): Promise<string> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calculate thumbnail dimensions
        const { width, height } = this.calculateThumbnailSize(
          img.naturalWidth, 
          img.naturalHeight, 
          maxSize
        );

        canvas.width = width;
        canvas.height = height;

        // Draw thumbnail
        ctx?.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(URL.createObjectURL(blob));
            } else {
              reject(new Error('Failed to create thumbnail'));
            }
          },
          'image/jpeg',
          0.7
        );
      };

      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Calculate thumbnail dimensions maintaining aspect ratio
   */
  private calculateThumbnailSize(
    originalWidth: number, 
    originalHeight: number, 
    maxSize: number
  ): { width: number; height: number } {
    const aspectRatio = originalWidth / originalHeight;
    
    if (originalWidth > originalHeight) {
      return {
        width: Math.min(maxSize, originalWidth),
        height: Math.min(maxSize, originalWidth) / aspectRatio
      };
    } else {
      return {
        width: Math.min(maxSize, originalHeight) * aspectRatio,
        height: Math.min(maxSize, originalHeight)
      };
    }
  }

  /**
   * Create image previews from files for batch upload
   */
  async createImagePreviews(files: FileList | File[]): Promise<ImagePreview[]> {
    const fileArray = Array.from(files);
    const previews: ImagePreview[] = [];

    for (const file of fileArray) {
      const validation = validateImageFile(file, this.config);
      const previewUrl = URL.createObjectURL(file);

      previews.push({
        id: generateMediaId(),
        file,
        previewUrl,
        isValid: validation.isValid,
        errors: validation.errors,
        uploadProgress: 0,
        isUploading: false
      });
    }

    return previews;
  }

  /**
   * Upload multiple images with individual progress tracking
   */
  async uploadMultipleImages(
    previews: ImagePreview[],
    onProgress?: (previewId: string, progress: number) => void,
    onComplete?: (previewId: string, result: UploadResult) => void
  ): Promise<BatchUploadResult> {
    const results: UploadResult[] = [];
    let totalSuccess = 0;
    let totalFailed = 0;

    // Upload images in parallel with concurrency limit
    const concurrencyLimit = 3;
    const chunks = this.chunkArray(previews, concurrencyLimit);

    for (const chunk of chunks) {
      const chunkPromises = chunk.map(async (preview) => {
        if (!preview.isValid) {
          const result: UploadResult = {
            success: false,
            error: preview.errors.join(', ')
          };
          results.push(result);
          totalFailed++;
          onComplete?.(preview.id, result);
          return result;
        }

        try {
          const result = await this.uploadImage(
            preview.file,
            (progress) => onProgress?.(preview.id, progress)
          );

          results.push(result);
          if (result.success) {
            totalSuccess++;
          } else {
            totalFailed++;
          }

          onComplete?.(preview.id, result);
          return result;
        } catch (error) {
          const result: UploadResult = {
            success: false,
            error: error instanceof Error ? error.message : 'Upload failed'
          };
          results.push(result);
          totalFailed++;
          onComplete?.(preview.id, result);
          return result;
        }
      });

      await Promise.all(chunkPromises);
    }

    const overallProgress = (totalSuccess + totalFailed) / previews.length * 100;

    return {
      results,
      totalSuccess,
      totalFailed,
      overallProgress
    };
  }

  /**
   * Remove image preview and cleanup URL
   */
  removeImagePreview(preview: ImagePreview): void {
    URL.revokeObjectURL(preview.previewUrl);
  }

  /**
   * Utility function to chunk array for batch processing
   */
  private chunkArray<T>(array: T[], chunkSize: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  }

  /**
   * Update configuration
   */
  updateConfig(newConfig: Partial<UploadConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }
}

// Export singleton instance
export const mediaUploadService = new MediaUploadService();

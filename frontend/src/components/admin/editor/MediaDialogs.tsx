'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

// TypeScript interfaces
interface LinkData {
  url: string;
  text: string;
}

interface VideoData {
  url: string;
  platform: string;
}

interface TableData {
  rows: number;
  cols: number;
}

interface MediaDialogsProps {
  // Link Dialog
  showLinkDialog: boolean;
  linkData: LinkData;
  onLinkDataChange: (data: LinkData) => void;
  onInsertLink: () => void;
  onCloseLinkDialog: () => void;

  // Video Dialog
  showVideoDialog: boolean;
  videoData: VideoData;
  onVideoDataChange: (data: VideoData) => void;
  onInsertVideo: () => void;
  onCloseVideoDialog: () => void;

  // Table Dialog
  showTableDialog: boolean;
  tableData: TableData;
  onTableDataChange: (data: TableData) => void;
  onInsertTable: () => void;
  onCloseTableDialog: () => void;
}

const MediaDialogs: React.FC<MediaDialogsProps> = ({
  showLinkDialog,
  linkData,
  onLinkDataChange,
  onInsertLink,
  onCloseLinkDialog,
  showVideoDialog,
  videoData,
  onVideoDataChange,
  onInsertVideo,
  onCloseVideoDialog,
  showTableDialog,
  tableData,
  onTableDataChange,
  onInsertTable,
  onCloseTableDialog
}) => {
  return (
    <>
      {/* Link Dialog */}
      {showLinkDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-sm p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Insert Link</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL
                </label>
                <input
                  type="url"
                  value={linkData.url}
                  onChange={(e) => onLinkDataChange({ ...linkData, url: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Text
                </label>
                <input
                  type="text"
                  value={linkData.text}
                  onChange={(e) => onLinkDataChange({ ...linkData, text: e.target.value })}
                  placeholder="Link text"
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={onCloseLinkDialog}>
                Cancel
              </Button>
              <Button
                onClick={onInsertLink}
                disabled={!linkData.url}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Insert Link
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Video Dialog */}
      {showVideoDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-sm p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Insert Video</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform
                </label>
                <select
                  value={videoData.platform}
                  onChange={(e) => onVideoDataChange({ ...videoData, platform: e.target.value })}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="youtube">YouTube</option>
                  <option value="vimeo">Vimeo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Video URL
                </label>
                <input
                  type="url"
                  value={videoData.url}
                  onChange={(e) => onVideoDataChange({ ...videoData, url: e.target.value })}
                  placeholder={videoData.platform === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 'https://vimeo.com/...'}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={onCloseVideoDialog}>
                Cancel
              </Button>
              <Button
                onClick={onInsertVideo}
                disabled={!videoData.url}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Insert Video
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Table Dialog */}
      {showTableDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-sm p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Insert Table</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rows
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={tableData.rows}
                  onChange={(e) => onTableDataChange({ ...tableData, rows: parseInt(e.target.value) || 1 })}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Columns
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={tableData.cols}
                  onChange={(e) => onTableDataChange({ ...tableData, cols: parseInt(e.target.value) || 1 })}
                  className="w-full border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={onCloseTableDialog}>
                Cancel
              </Button>
              <Button
                onClick={onInsertTable}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Insert Table
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MediaDialogs;


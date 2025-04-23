import React from 'react';
import { FileRow } from './FileRow';
import { File, SortOption } from '../../types/file';

interface FileListProps {
  files: File[];
  sortOption: SortOption;
  sortDirection: 'asc' | 'desc';
  onFileClick: (file: File) => void;
}

export const FileList: React.FC<FileListProps> = ({ 
  files,
  sortOption,
  sortDirection,
  onFileClick,
}) => {
  const sortFiles = (a: File, b: File) => {
    // Always sort folders first
    if (a.type === 'folder' && b.type !== 'folder') return -1;
    if (a.type !== 'folder' && b.type === 'folder') return 1;

    let result = 0;
    
    switch (sortOption) {
      case 'name':
        result = a.name.localeCompare(b.name);
        break;
      case 'lastChange':
        result = new Date(a.lastChange).getTime() - new Date(b.lastChange).getTime();
        break;
      case 'commits':
        // Assuming commits might be a string or number
        const aCommits = typeof a.commits === 'string' ? a.commits : a.commits?.toString() || '';
        const bCommits = typeof b.commits === 'string' ? b.commits : b.commits?.toString() || '';
        result = aCommits.localeCompare(bCommits);
        break;
      default:
        result = 0;
    }

    return sortDirection === 'asc' ? result : -result;
  };

  const sortedFiles = [...files].sort(sortFiles);

  return (
    <div className="divide-y divide-[#3E3E42]">
      {sortedFiles.length > 0 ? (
        sortedFiles.map((file, index) => (
          <FileRow 
            key={`${file.name}-${index}`} 
            file={file} 
            onClick={() => onFileClick(file)} 
          />
        ))
      ) : (
        <div className="py-8 text-center text-[#CCCCCC]">
          No files found
        </div>
      )}
    </div>
  );
};
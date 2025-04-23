import React, { useState } from 'react';
import { FileHeader } from './FileHeader';
import { FileList } from './FileList';
import { SearchBar } from './SearchBar';
import { Breadcrumb } from './Breadcrumb';
import { File, SortOption } from '../../types/file';

interface FileExplorerProps {
  initialFiles?: File[];
  onFileSelect?: (file: File) => void;
  className?: string;
}

const FileExplorer: React.FC<FileExplorerProps> = ({ 
  initialFiles = [], 
  onFileSelect,
  className = ''
}) => {
  const [files, setFiles] = useState<File[]>(initialFiles);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSort = (option: SortOption) => {
    if (option === sortOption) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortOption(option);
      setSortDirection('asc');
    }
  };

  const handlePathChange = (path: string[]) => {
    setCurrentPath(path);
  };

  const handleFileClick = (file: File) => {
    if (file.type === 'folder') {
      setCurrentPath([...currentPath, file.name]);
    } else if (onFileSelect) {
      onFileSelect(file);
    }
  };

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`bg-[#252526] overflow-hidden border border-[#3E3E42] shadow-lg flex flex-col ${className}`}>
      <div className="p-4 border-b border-[#3E3E42]">
        <SearchBar 
          value={searchQuery} 
          onChange={handleSearch} 
          placeholder="Type to find a file or folder..." 
        />
      </div>
      <div className="px-4 py-2 border-b border-[#3E3E42]">
        <Breadcrumb path={currentPath} onNavigate={handlePathChange} />
      </div>
      <FileHeader 
        sortOption={sortOption} 
        sortDirection={sortDirection} 
        onSort={handleSort} 
      />
      <div className="overflow-y-auto flex-1">
        <FileList 
          files={filteredFiles} 
          sortOption={sortOption}
          sortDirection={sortDirection}
          onFileClick={handleFileClick} 
        />
      </div>
    </div>
  );
};

export default FileExplorer;
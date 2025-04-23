import React, { useState, useRef } from 'react';
import { X } from 'lucide-react';

interface CommitDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCommit: (file: File, message: string) => void;
}

export const CommitDialog: React.FC<CommitDialogProps> = ({ isOpen, onClose, onCommit }) => {
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const files = fileInputRef.current?.files;
    if (files && files[0] && message.trim()) {
      onCommit(files[0], message);
      setMessage('');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#252526] rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-[#3E3E42]">
          <h2 className="text-lg font-semibold text-white">Commit Changes</h2>
          <button 
            onClick={onClose}
            className="text-[#CCCCCC] hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#CCCCCC] mb-2">
              Select File
            </label>
            <input
              type="file"
              ref={fileInputRef}
              className="block w-full text-sm text-[#CCCCCC]
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-[#2D2D2D] file:text-white
                hover:file:bg-[#3D3D3D]
                cursor-pointer"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#CCCCCC] mb-2">
              Commit Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 bg-[#1E1E1E] text-white rounded-md border border-[#3E3E42]
                focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent
                placeholder-[#6B6B6B]"
              rows={4}
              placeholder="Enter your commit message..."
            />
          </div>
          
          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              className="mr-3 px-4 py-2 text-[#CCCCCC] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!message.trim()}
              className="px-4 py-2 bg-[#0078D4] text-white rounded-md
                hover:bg-[#006CBD] transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Commit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
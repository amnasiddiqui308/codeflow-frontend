import React from 'react';
import { Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-64 bg-[#252526] border-r border-[#333]">
      <div className="p-4 bg-[#2D2D2D] border-b border-[#333] flex items-center gap-2">
        <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
          D
        </div>
        <span className="text-sm">daniyalfaraz2003</span>
      </div>
      
      <div className="p-4">
        <button className="text-blue-400 hover:underline text-sm">
          New organization
        </button>
      </div>

      <div className="mt-auto p-4 border-t border-[#333]">
        <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
          <Settings size={16} />
          Organization settings
        </button>
      </div>
    </div>
  );
}
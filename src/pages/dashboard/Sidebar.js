import React from 'react';
import { Grid2X2 } from 'lucide-react';

export function Sidebar() {
  return (
    <div className="w-64 bg-[#252526] border-r border-[#333]">
      <div className="p-3 bg-[#2D2D2D] border-b border-[#333] flex items-center gap-2">
        <div className="w-8 h-8 bg-green-800 rounded-full flex items-center justify-center">
          D
        </div>
        <span className="text-sm">daniyalfaraz2003</span>
      </div>
   
      <div className="mt-auto p-4 border-t border-[#333]">
        <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
          <Grid2X2 size={16} />
          Dashboard
        </button>
      </div>
    </div>
  );
}
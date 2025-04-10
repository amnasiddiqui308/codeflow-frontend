import React from 'react';
import { Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react';


export function KanbanColumn({ title, count }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium">{title}</h3>
          {count > 0 && (
            <span className="text-xs text-gray-400">{count}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1 hover:bg-[#3D3D3D] rounded">
            <ChevronLeft size={16} className="text-gray-400" />
          </button>
          <button className="p-1 hover:bg-[#3D3D3D] rounded">
            <ChevronRight size={16} className="text-gray-400" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        {title === 'To Do' && (
          <>
            <button className="flex items-center gap-1 text-sm text-white bg-[#3D3D3D] hover:bg-[#4D4D4D] px-3 py-1.5 rounded">
              <Plus size={16} />
              New item
            </button>
            <div className="relative flex-1">
              <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                className="w-full bg-[#3C3C3C] border border-[#444] rounded pl-8 pr-2 py-1 text-sm focus:outline-none focus:border-[#0078D4]"
                placeholder="Search"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex-1 bg-[#2D2D2D] rounded-lg min-h-[200px]">
        {/* Kanban items will be rendered here */}
      </div>
    </div>
  );
}
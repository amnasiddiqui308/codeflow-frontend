import React from 'react';
import { Layout } from '../../components/layouts/ProjectLayout';
import { Star, Users, Settings, ChevronDown, Maximize2, Filter } from 'lucide-react';
import { KanbanBoard } from './KanbanBoard';

export function Board() {
  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold">PakEVS Team</span>
            <ChevronDown size={20} className="text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <Star size={16} className="text-gray-400" />
            <Users size={16} className="text-gray-400" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-blue-400 hover:underline">View as backlog</button>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-[#3D3D3D] rounded">
              <Filter size={16} className="text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-[#3D3D3D] rounded">
              <Settings size={16} className="text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-[#3D3D3D] rounded">
              <Maximize2 size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        <button className="px-3 py-1 text-sm border-b-2 border-blue-500 text-blue-400">Board</button>
        <button className="px-3 py-1 text-sm text-gray-400 hover:text-white">Analytics</button>
      </div>

      <KanbanBoard />
    </Layout>
  );
}
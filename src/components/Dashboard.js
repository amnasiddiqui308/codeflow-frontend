import React, { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Layout } from './layout/Layout';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">daniyalfaraz2003</h1>
        <button className="bg-[#0078D4] hover:bg-[#106EBE] px-4 py-2 rounded flex items-center gap-2">
          <Plus size={16} />
          New project
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#333] mb-6">
        <div className="flex gap-6">
          <button
            className={`pb-2 px-1 text-sm ${
              activeTab === 'projects'
                ? 'text-white border-b-2 border-[#0078D4]'
                : 'text-gray-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('projects')}
          >
            Projects
          </button>
          <button
            className={`pb-2 px-1 text-sm ${
              activeTab === 'work'
                ? 'text-white border-b-2 border-[#0078D4]'
                : 'text-gray-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('work')}
          >
            My work items
          </button>
          <button
            className={`pb-2 px-1 text-sm ${
              activeTab === 'pull'
                ? 'text-white border-b-2 border-[#0078D4]'
                : 'text-gray-400 hover:text-white'
            }`}
            onClick={() => setActiveTab('pull')}
          >
            My pull requests
          </button>
        </div>
      </div>

      {/* Project Cards */}
      <div className="flex justify-between items-center mb-4">
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Filter projects"
            className="bg-[#3C3C3C] border border-[#444] rounded px-9 py-1 text-sm focus:outline-none focus:border-[#0078D4] w-64"
          />
        </div>
      </div>

      <div className="bg-[#2D2D2D] rounded-lg p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-purple-700 rounded flex items-center justify-center text-xl">
            P
          </div>
          <div>
            <h3 className="text-lg font-semibold">PakEVS</h3>
            <p className="text-sm text-gray-400">Private Project</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
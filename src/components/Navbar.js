import React from 'react';
import { Search, Bell, HelpCircle, Menu } from 'lucide-react';

export function Navbar() {
  return (
    <header className="h-12 bg-[#2D2D2D] border-b border-[#333] flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Menu size={20} className="text-gray-400" />
        <div className="flex items-center gap-2">
          <img src="https://dev.azure.com/favicon.ico" alt="Azure DevOps" className="w-6 h-6" />
          <span>Azure DevOps</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="bg-[#3C3C3C] border border-[#444] rounded px-9 py-1 text-sm focus:outline-none focus:border-[#0078D4] w-64"
          />
        </div>
        <Bell size={20} className="text-gray-400" />
        <HelpCircle size={20} className="text-gray-400" />
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          U
        </div>
      </div>
    </header>
  );
}
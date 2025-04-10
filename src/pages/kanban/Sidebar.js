import React from 'react';
import { Home, LayoutDashboard, GitBranch, Grid2X2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Sidebar() {
    return (
        <div className="w-64 bg-[#252526] border-r border-[#333]">
            <div className="p-3 bg-[#2D2D2D] border-b border-[#333] flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-900 rounded flex items-center justify-center text-xl">
                    P
                </div>
                <span className="text-sm">PakEVS</span>
            </div>

            <nav className="flex-1 p-2">
                <ul className="space-y-1">
                    <li>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white rounded flex items-center gap-2">
                            <Grid2X2 size={16} />
                            <Link to="/">Dashboard</Link>
                        </button>
                    </li>
                    <li>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white rounded flex items-center gap-2">
                            <Home size={16} />
                            Overview
                        </button>
                    </li>
                    <li>
                        <button className="w-full text-left px-3 py-2 text-sm text-white bg-[#37373D] rounded flex items-center gap-2">

                            <LayoutDashboard size={16} />
                            Boards
                        </button>
                    </li>
                    <li>
                        <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white rounded flex items-center gap-2">
                            <GitBranch size={16} />
                            Repos
                        </button>
                    </li>

                </ul>
            </nav>
        </div>
    );
}
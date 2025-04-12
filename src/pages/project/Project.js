import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layouts/ProjectLayout';
import { Star, Users, GitBranch, Plus } from 'lucide-react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { Avatar } from '../../components/Avatar';

export function Project() {
  const { projectid } = useParams(); // Get the project ID from the URL

  const [data, setData] = useState({
    project: null,
    board: null,
    repoId: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const r1 = await api.get(`/projects/${projectid}`);
        const r2 = await api.get(`/boards/${projectid}`);
        setData({
          project: r1.data.project,
          board: r2.data.kanban,
          repoId: null,
        })
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [])

  
  if (loading) return (
    <div className="min-h-screen bg-[#1E1E1E] text-white flex">
      <div className="flex-1 flex items-center justify-center">
        <div className="loader">Loading...</div>
      </div>
    </div>
  );
  return (
    <Layout project={data.project} board={data.board}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Avatar name={data.project.name} size={12} />
          <div>
            <h1 className="text-2xl font-semibold">{data.project.name}</h1>

          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-[#2D2D2D] hover:bg-[#3D3D3D] px-3 py-1.5 rounded flex items-center gap-2">
            <Star size={16} />
          </button>
          <button className="bg-[#0078D4] hover:bg-[#106EBE] px-4 py-1.5 rounded">
            Invite
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-[#2D2D2D] rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">About this project</h2>
          <p className="text-gray-400">{data.project.description ? data.project.description : "Describe your project and make it easier for other people to understand it."}</p>

        </div>

        <div className="bg-[#2D2D2D] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Project stats</h2>
            <select className="bg-[#3C3C3C] border border-[#444] rounded px-2 py-1 text-sm">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm text-gray-400 mb-2">Repos</h3>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <GitBranch size={16} className="text-gray-400" />
                  <span>Pull requests opened</span>
                </div>
                <span>0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
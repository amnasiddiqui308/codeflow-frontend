import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layouts/ProjectLayout';
import { Star, Users, GitBranch, Plus } from 'lucide-react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';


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

  console.log(data);
  
  if (loading) return <p>Loading...</p>;
  return (
    <Layout projectId={data.project._id} boardId={data.board._id}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-900 rounded flex items-center justify-center text-2xl">
            P
          </div>
          <div>
            <h1 className="text-2xl font-semibold">PakEVS</h1>
            <div className="flex items-center gap-2 text-gray-400">
              <span className="flex items-center gap-1">
                <Users size={14} />
                Private
              </span>
            </div>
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
          <p className="text-gray-400 mb-4">Help others get on board!</p>
          <p className="text-gray-400">Describe your project and make it easier for other people to understand it.</p>
          <button className="mt-4 text-white bg-[#3D3D3D] hover:bg-[#4D4D4D] px-4 py-2 rounded flex items-center gap-2">
            <Plus size={14} /> Add Project Description
          </button>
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
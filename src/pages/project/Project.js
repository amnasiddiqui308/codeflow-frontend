import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layouts/ProjectLayout';
import { Star, Users, GitBranch, Plus, X, Search } from 'lucide-react';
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
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [inviteLoading, setInviteLoading] = useState(false);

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
  }, [projectid]);

  const handleInviteUser = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    setInviteLoading(true);
    setError('');

    try {
      // This is a placeholder for the actual API call
      // Replace with your actual API call to invite users
      await inviteUserToProject(username, projectid);
      
      // If successful:
      setShowInviteModal(false);
      setUsername('');
      // Maybe add a success toast notification here
    } catch (error) {
      // Handle different error types
      if (error.response && error.response.status === 404) {
        setError('User not found. Please check the username and try again.');
      } else if (error.response && error.response.status === 409) {
        setError('User is already a member of this project.');
      } else {
        setError('Failed to invite user. Please try again later.');
      }
      console.error('Error inviting user:', error);
    } finally {
      setInviteLoading(false);
    }
  };

  // Placeholder function for the API call
  const inviteUserToProject = async (username, projectId) => {
    // This is where you would make your actual API call
    // Example:
    // return api.post(`/projects/${projectId}/invite`, { username });
    
    // For demonstration, we'll simulate an API call with a promise
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate success most of the time
        if (Math.random() > 0.9) {
          resolve({ status: 200, data: { message: 'User invited successfully' } });
        } else {
          // Simulate a user not found error
          reject({
            response: {
              status: 404,
              data: { message: 'User not found' }
            }
          });
        }
      }, 1000);
    });
  };
  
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
          <button 
            className="bg-[#0078D4] hover:bg-[#106EBE] px-4 py-1.5 rounded"
            onClick={() => setShowInviteModal(true)}
          >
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

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#2D2D2D] rounded-lg w-full max-w-md p-6 relative">
            <button 
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
              onClick={() => {
                setShowInviteModal(false);
                setUsername('');
                setError('');
              }}
            >
              <X size={20} />
            </button>
            
            <h2 className="text-xl font-semibold mb-6">Invite to project</h2>
            
            <form onSubmit={handleInviteUser}>
              <div className="mb-4">
                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    id="username"
                    className="bg-[#1E1E1E] border border-[#444] text-white rounded-md block w-full pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0078D4] focus:border-transparent"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                {error && (
                  <p className="mt-2 text-red-400 text-sm">{error}</p>
                )}
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="bg-[#3C3C3C] hover:bg-[#4C4C4C] px-4 py-2 rounded"
                  onClick={() => {
                    setShowInviteModal(false);
                    setUsername('');
                    setError('');
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0078D4] hover:bg-[#106EBE] px-4 py-2 rounded flex items-center justify-center min-w-[80px]"
                  disabled={inviteLoading}
                >
                  {inviteLoading ? (
                    <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                  ) : (
                    'Invite'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
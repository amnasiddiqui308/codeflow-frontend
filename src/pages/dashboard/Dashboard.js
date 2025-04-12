import React, { useState, useEffect } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Layout } from '../../components/layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import Project from './Project';
import api from '../../services/api';

function Dashboard() {
	const [activeTab, setActiveTab] = useState('projects');
	const [projects, setProjects] = useState([]);
	const [loading, setLoading] = useState(false);

	const { currentUser, logout } = useAuth();

	// if (!currentUser) return null;

	useEffect(() => {
		const fetchProjects = async () => {
			setLoading(true);
			try {
				const response = await api.get('/projects');
				setProjects(response.data.projects);
				console.log('Projects:', response.data.projects);
			} catch (error) {
				console.error('Error fetching projects:', error);
			} finally {
				setLoading(false);
			}
		};

		fetchProjects();
	}, []);

	// Function to handle project deletion
	const handleDeleteProject = async (projectId) => {
		try {
			await api.delete(`/projects/${projectId}`);
			
			// Update the projects state by filtering out the deleted project
			setProjects(projects.filter(project => project._id !== projectId));
			
			// Optional: Show success notification
			console.log('Project deleted successfully');
		} catch (error) {
			console.error('Error deleting project:', error);
			// Optional: Show error notification
		}
	};

	return (
		<Layout>
			<div className="flex items-center justify-between mb-6">
				<h1 className="text-2xl">Welcome Back <span className='font-bold'>{currentUser?.name || 'User'}!</span></h1>
				<button className="bg-[#0078D4] hover:bg-[#106EBE] px-4 py-2 rounded flex items-center gap-2">
					<Plus size={16} />
					New project
				</button>
			</div>

			{/* Tabs */}
			<div className="border-b border-[#333] mb-6">
				<div className="flex gap-6">
					<button
						className={`pb-2 px-1 text-sm ${activeTab === 'projects'
							? 'text-white border-b-2 border-[#0078D4]'
							: 'text-gray-400 hover:text-white'
							}`}
						onClick={() => setActiveTab('projects')}
					>
						Projects
					</button>
					<button
						className={`pb-2 px-1 text-sm ${activeTab === 'work'
							? 'text-white border-b-2 border-[#0078D4]'
							: 'text-gray-400 hover:text-white'
							}`}
						onClick={() => setActiveTab('work')}
					>
						My work items
					</button>
					<button
						className={`pb-2 px-1 text-sm ${activeTab === 'pull'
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

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
				{loading ? (
					<div className="flex mt-5 h-32 w-full text-gray-400 text-xl">
						Loading...
					</div>
				) : projects.length > 0 ? (
					projects.map((project) => (
						<Project 
							key={project._id} 
							id={project._id} 
							name={project.name} 
							description={project.description}
							onDelete={handleDeleteProject}
						/>
					))
				) : (
					<div className="flex mt-5 h-32 w-full text-gray-400 text-xl">
						Get Started By Creating a New Project!
					</div>
				)}
			</div>
		</Layout>
	);
}

export default Dashboard;
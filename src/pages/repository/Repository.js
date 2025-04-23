import React, { useState, useEffect } from 'react';
import { FileExplorer } from './FileExplorer';
import { CodeEditor } from './Editor/CodeEditor';
import { CommitDialog } from './CommitDialog';
import { GitBranch } from 'lucide-react';
import { Layout } from '../../components/layouts/ProjectLayout';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

// Sample data with file contents
const demoFiles = [
  {
    name: 'example.ts',
    type: 'file',
    lastChange: 'Jul 24, 2024',
    commitHash: '2e4f27c8',
    commitMessage: 'Add TypeScript example',
    commits: 24,
    content: `interface User {
  id: number;
  name: string;
  email: string;
}

function getUser(id: number): Promise<User> {
  return fetch(\`/api/users/\${id}\`)
    .then(response => response.json());
}`
  },
  {
    name: 'styles.css',
    type: 'file',
    lastChange: 'Jul 24, 2024',
    commitHash: '2e4f27c8',
    commitMessage: 'Update styles',
    commits: 18,
    content: `.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.button {
  background: #0078D4;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
}`
  },
  {
    name: 'app.jsx',
    type: 'file',
    lastChange: 'Jul 29, 2024',
    commitHash: '884ec357',
    commitMessage: 'Add React component',
    commits: 32,
    content: `import React from 'react';

function App() {
  return (
    <div className="container">
      <h1>Welcome to My App</h1>
      <button className="button">
        Click me
      </button>
    </div>
  );
}`
  }
];

function Repository() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isCommitDialogOpen, setIsCommitDialogOpen] = useState(false);
  const { projectid, repoid } = useParams(); // Get the project ID and board ID from the URL
  const [data, setData] = useState({
    project: null,
    board: null,
    repository: null,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const r1 = await api.get(`/projects/${projectid}`);
        const r2 = await api.get(`/boards/${projectid}`);
        const r3 = await api.get(`/repositories/${projectid}`);
        setData({
          project: r1.data.project,
          board: r2.data.kanban,
          repository: r3.data.repository,
        })
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [])


  const handleFileSelect = (file) => {
    if (file.type === 'file') {
      setSelectedFile(file);
    }
  };

  const handleCommit = (file, message) => {
    console.log('Committing file:', file);
    console.log('Commit message:', message);
    // Here you would typically handle the actual commit process
  };

  if (loading) return (
    <div className="min-h-screen bg-[#1E1E1E] text-white flex">
      <div className="flex-1 flex items-center justify-center">
        <div className="loader">Loading...</div>
      </div>
    </div>
  );

  return (
    <Layout project={data.project} board={data.board} repository={data.repository}>
      <div className="min-h-screen bg-[#1E1E1E] text-white flex flex-col">
        <div className="flex-1 flex">
          <div className="w-[400px] border-r border-[#3E3E42]">
            <FileExplorer
              initialFiles={demoFiles}
              onFileSelect={handleFileSelect}
              className="h-full rounded-none border-0"
            />
          </div>
          <div className="flex-1 flex flex-col">
            {selectedFile ? (
              <>
                <div className="flex items-center justify-between px-6 py-3 border-b border-[#3E3E42]">
                  <span className="text-[#CCCCCC]">{selectedFile.name}</span>
                  <button
                    onClick={() => setIsCommitDialogOpen(true)}
                    className="flex items-center px-3 py-1.5 bg-[#2D2D2D] hover:bg-[#3D3D3D] 
                    rounded-md text-sm text-[#CCCCCC] transition-colors"
                  >
                    <GitBranch className="h-4 w-4 mr-2" />
                    Commit Changes
                  </button>
                </div>
                <div className="flex-1">
                  <CodeEditor
                    key={selectedFile.name}
                    content={selectedFile.content || ''}
                    language={selectedFile.name.split('.').pop()}
                  />
                </div>
              </>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-[#6B6B6B]">
                Select a file to view its contents
              </div>
            )}
          </div>
        </div>
        <CommitDialog
          isOpen={isCommitDialogOpen}
          onClose={() => setIsCommitDialogOpen(false)}
          onCommit={handleCommit}
        />
      </div>
    </Layout>
  );
}

export default Repository;
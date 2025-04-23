import React, { useState } from 'react';
import { FileExplorer } from './components/FileExplorer';
import { CodeEditor } from './components/Editor/CodeEditor';
import { CommitDialog } from './components/CommitDialog';
import { File } from './types/file';
import { GitBranch } from 'lucide-react';

// Sample data with file contents
const demoFiles: File[] = [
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

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isCommitDialogOpen, setIsCommitDialogOpen] = useState(false);

  const handleFileSelect = (file: File) => {
    if (file.type === 'file') {
      setSelectedFile(file);
    }
  };

  const handleCommit = (file: File, message: string) => {
    console.log('Committing file:', file);
    console.log('Commit message:', message);
    // Here you would typically handle the actual commit process
  };

  return (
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
  );
}

export default App;
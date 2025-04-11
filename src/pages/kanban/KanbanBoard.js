import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';



export function KanbanBoard() {
  const [tasks, setTasks] = useState([]);

  const addTask = (title, status) => {
    const newTask = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      status,
    };
    setTasks([...tasks, newTask]);
  };

  const columns = [
    { title: 'To Do', tasks: tasks.filter(t => t.status === 'To Do') },
    { title: 'Doing', tasks: tasks.filter(t => t.status === 'Doing') },
    { title: 'Done', tasks: tasks.filter(t => t.status === 'Done') },
  ];

  return (
    <div className="flex-1">
      <div className="grid grid-cols-3 gap-4">
        {columns.map((column) => (
          <KanbanColumn 
            key={column.title} 
            title={column.title} 
            tasks={column.tasks}
            onAddTask={addTask}
          />
        ))}
      </div>
    </div>
  );
}
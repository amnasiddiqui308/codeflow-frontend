import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { DndContext, DragOverlay, pointerWithin } from '@dnd-kit/core';
import Task from './Task';

export function KanbanBoard() {
  const [tasks, setTasks] = useState([]);
  const [activeTask, setActiveTask] = useState(null);

  const addTask = (title, description, status) => {
    const newTask = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      status,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const columns = [
    { title: 'To Do', tasks: tasks.filter(t => t.status === 'To Do') },
    { title: 'Doing', tasks: tasks.filter(t => t.status === 'Doing') },
    { title: 'Done', tasks: tasks.filter(t => t.status === 'Done') },
  ];

  const handleDragStart = (event) => {
    const { active } = event;
    const draggedTask = tasks.find(task => task.id === active.id);
    setActiveTask(draggedTask);
  };

  const handleDragEnd = (event) => {
    setActiveTask(null);
    const { active, over } = event;
    
    if (!over) return;
    
    const activeTaskId = active.id;
    const newStatus = over.id;
    
    // Don't do anything if dropped in the same column
    const task = tasks.find(t => t.id === activeTaskId);
    if (task.status === newStatus) return;
    
    // Update the task status
    setTasks(tasks.map(task => 
      task.id === activeTaskId ? { ...task, status: newStatus } : task
    ));
  };

  return (
    <DndContext 
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      collisionDetection={pointerWithin}
    >
      <div className="flex-1">
        <div className="grid grid-cols-3 gap-4">
          {columns.map((column) => (
            <KanbanColumn
              key={column.title}
              title={column.title}
              tasks={column.tasks}
              onAddTask={addTask}
              onDeleteTask={deleteTask}
            />
          ))}
        </div>
      </div>
      
      <DragOverlay>
        {activeTask ? 
          <Task 
            id={activeTask.id}
            title={activeTask.title}
            description={activeTask.description}
            status={activeTask.status}
            onDeleteTask={deleteTask}
            isDragging={true}
          /> : null}
      </DragOverlay>
    </DndContext>
  );
}
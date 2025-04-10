import React from 'react';
import { KanbanColumn } from './KanbanColumn';

export function KanbanBoard() {
  const columns = [
    { title: 'To Do', count: 0 },
    { title: 'Doing', count: 0 },
    { title: 'Done', count: 0 },
  ];

  return (
    <div className="flex-1">
      <div className="grid grid-cols-3 gap-4">
        {columns.map((column) => (
          <KanbanColumn key={column.title} {...column} />
        ))}
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { KanbanColumn } from './KanbanColumn';
import { DragDropContext } from 'react-beautiful-dnd';

export function KanbanBoard() {
	const [tasks, setTasks] = useState([]);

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

	return (
		<DragDropContext onDragEnd={handleDragEnd}>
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
		</DragDropContext>
	);
}
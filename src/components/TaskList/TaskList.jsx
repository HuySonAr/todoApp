import React from 'react'
import { useState } from 'react'
import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

const TaskList = ({tasks, onEdit, onDelete, onToggle, onReorder}) => {
    if(tasks.length === 0) return <EmptyState />;
    return(
        <>
            <div className="task-list-container">
                <ul id="taskList" className="task-list">
                    {tasks.map(task =>(
                        <TaskItem 
                            key={task.id}
                            task={task}
                            onEdit={() => onEdit(task)}
                            onDelete={() => onDelete(task.id)}
                            onToggle={() => onToggle(task.id)}
                            onReorder={onReorder}
                        />
                    ))}
                </ul>
            </div>
        </>
    )
}

export default TaskList

import React from 'react'
import { useRef } from 'react'
import { formatDate } from '../../utils/formatDate';

const TaskItem = ({task, onEdit, onDelete, onToggle, onReorder}) => {
    const elRef = useRef(null);
    const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

    function handleDragStart(e){
        e.dataTransfer.setData("text/plain", String(task.id));
        e.dataTransfer.effectAllowed = "moved";
        elRef.current.classList.add("dragging");
    }

    function handleDragOver(e){
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    }

    function handleDrop(e){
        e.preventDefault();
        const dragId = Number(e.dataTransfer.getData("text/plain"));
        const dropId = task.id;
        if(dragId && dropId && dragId !== dropId) onReorder(dragId, dropId);
    }

    function handleDragEnd(){
        elRef.current.classList.remove("dragging");
    }
    return(
        <>
            <li 
                ref={elRef}
                className='task-item'
                draggable
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onDragEnd={handleDragEnd}
                data-id={task.id}
            >
                <input type="checkbox" className='task-checkbox' checked={task.completed} onChange={onToggle} />
                <span className={`task-text ${task.completed ? "completed" : ""}`}>{task.text}</span>
                {task.priority && <span className={`task-priority priority-${task.priority}`}>{task.priority}</span>}

                {task.dueDate && (
                    <span className={`task-due-date ${isOverdue ? "overdue" : ""}`}>
                        <i className="far fa-calendar-alt" />
                        {formatDate(task.dueDate)}
                    </span>
                )}

                {task.categories?.length > 0 && <span className='task-category'>{task.categories[0]}</span>}

                <div className="task-actions">
                    <button className="btn-icon edit-btn" onClick={onEdit}>
                        <i className="fas fa-edit" />
                    </button>
                    <button className="btn-icon delete-btn" onClick={onDelete}>
                        <i className="fas fa-trash-alt" onClick={onDelete} />
                    </button>
                </div>
            </li>
        </>
    )
}

export default TaskItem

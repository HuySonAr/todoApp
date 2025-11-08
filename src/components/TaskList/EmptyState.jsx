import React from 'react'

const EmptyState = () => {
    return(
        <>
            <div className="empty-state">
                <i className="fas fa-tasks"></i>
                <p>No tasks found</p>
                <small>Try changing your filters or add a new task</small>
            </div>
        </>
    )
}

export default EmptyState

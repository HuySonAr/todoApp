import React from 'react'
import { useState } from 'react'

const ControlsSection = ({
    onAddTask, 
    categories, 
    filterStatus,
    setFilterStatus,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    searchValue,
    setSearchValue

}) => {
    const [text, setText] = useState("");
    const submit = () =>{
        if(text.trim()){
            onAddTask(text);
            setText("");
        }
    }
    return(
        <>
            <div className="controls-section">
                <div className="task-input-container">
                    <input 
                        type="text" 
                        id='taskInput'
                        placeholder='Add a new task...'
                        autoComplete='off'
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && submit()}
                    />
                    <button id='addTaskBtn' className='btn-primary' onClick={submit}>
                        <i className="fas fa-plus"></i> Add
                    </button>
                </div>

                <div className="task-options">
                    <div className="task-filters">
                        <select className="filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="all">All Tasks</option>
                            <option value="completed">Completed</option>
                            <option value="pending">Pending</option>
                        </select>

                        <select className="filter-select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                            <option value="all">All Priorities</option>
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>

                        <select className="filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                            <option value="all">All Categories</option>
                            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="search-container">
                        <input 
                            type="text"
                            id='searchInput'
                            placeholder='Search Task...'
                            autoComplete='off'
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default ControlsSection

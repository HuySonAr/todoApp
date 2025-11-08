import React, { useEffect, useState } from "react";

export default function TaskModal({ task, onClose, onSave, globalCategories = [], addGlobalCategory }) {
    const [text, setText] = useState(task?.text || "");
    const [priority, setPriority] = useState(task?.priority || "medium");
    const [dueDate, setDueDate] = useState(task?.dueDate || "");
    const [localCategories, setLocalCategories] = useState(task?.categories ? [...task.categories] : []);
    const [newCat, setNewCat] = useState("");

    useEffect(() => {
        setText(task?.text || "");
        setPriority(task?.priority || "medium");
        setDueDate(task?.dueDate || "");
        setLocalCategories(task?.categories ? [...task.categories] : []);
    }, [task]);

    const save = () => {
        const updated = { ...task, text: text.trim(), priority, dueDate, categories: [...localCategories] };
        onSave(updated);
    };

    const addCategory = () => {
        const c = newCat.trim();
        if (!c) return;
        if (!localCategories.includes(c)) setLocalCategories(prev => [...prev, c]);
        addGlobalCategory && addGlobalCategory(c);
        setNewCat("");
    };

    const removeCategory = (c) => setLocalCategories(prev => prev.filter(x => x !== c));

    return (
        <div className="task-details-modal" style={{ display: "flex" }}>
        <div className="modal-content">
            <span className="close-modal" onClick={onClose}>&times;</span>
            <h2>Task Details</h2>
            <div className="modal-body">
            <div className="form-group">
                <label>Task</label>
                <input className="form-control" value={text} onChange={(e) => setText(e.target.value)} />
            </div>

            <div className="form-group">
                <label>Priority</label>
                <select className="form-control" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                </select>
            </div>

            <div className="form-group">
                <label>Due Date</label>
                <input type="date" className="form-control" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>

            <div className="form-group">
                <label>Category</label>
                <div className="category-input-container">
                <input className="form-control" placeholder="Add category..." value={newCat} onChange={(e) => setNewCat(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCategory()} />
                <button className="btn-icon" onClick={addCategory}><i className="fas fa-plus" /></button>
                </div>
                <div className="category-tags">
                {localCategories.map(c => (
                    <span className="category-tag" key={c}>
                    {c}
                    <button onClick={() => removeCategory(c)}><i className="fas fa-times" /></button>
                    </span>
                ))}
                </div>
                {/* show suggestions */}
                <div style={{ marginTop: 8 }}>
                {globalCategories.filter(g => !localCategories.includes(g)).slice(0, 8).map(g => (
                    <button key={g} className="btn-icon" style={{ marginRight: 8 }} onClick={() => setLocalCategories(prev => [...prev, g])}>{g}</button>
                ))}
                </div>
            </div>

            <div className="modal-actions">
                <button className="btn-primary" onClick={save}>Save Changes</button>
                <button className="btn-secondary" onClick={onClose}>Cancel</button>
            </div>
            </div>
        </div>
        </div>
    );
}

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import Header from './components/Header/Header';
import ControlsSection from './components/Controls/ControlsSection';
import TaskList from './components/TaskList/TaskList';
import TaskModal from './components/Modal/TaskModal';

function App() {
  const [tasks, setTasks] = useState(() =>{
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [categories, setCategories] = useState(() =>{
    const savedCategories = localStorage.getItem("categories");
    return savedCategories ? JSON.parse(savedCategories) : ["Work", "Personal", "Shopping"];
  });
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  const [filterStatus, setFilterStatus] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchValue, setSearchValue] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() =>{
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() =>{
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() =>{
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(pre => (pre === 'dark' ? 'light' : 'dark'));

  const filteredTasks = tasks.filter(task =>{
    if(filterStatus === "completed" && !task.completed) return false;
    if(filterStatus === "pending" && task.completed) return false;
    if(priorityFilter !== "all" && task.priority !== priorityFilter) return false;
    if(categoryFilter !== "all"){
      if(!task.categories || !task.categories.includes(categoryFilter)) return false;
    }
    if(searchValue && !task.text.toLowerCase().includes(searchValue.toLowerCase())) return false;
    return true;
  });

  const addTask = (text) =>{
    const trimed = text.trim();
    if(!trimed) return;
    const newTask = {
      id: Date.now(),
      text: trimed,
      completed: false,
      priority: "medium",
      dueDate: "",
      categories: [],
      createdAt: new Date().toISOString()
    }
    setTasks(prev => [newTask, ...prev]);
  }

  const updateTask = (updated) => {
    setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));
    // Update global categories list if modal added a new category
    updated.categories?.forEach(cat => {
      if (cat && !categories.includes(cat)) setCategories(prev => [...prev, cat]);
    });
  };

  const deleteTask = (id) =>{
    if(!confirm("Are you sure you want to delete this task>")) return;
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  const toggleComplete = (id) =>{
    setTasks(prev => prev.map(t => (t.id === id ? {...t, completed: !t.completed} : t)));
  }

  const reorderTasks = (dragId, dropId) =>{
    setTasks(prev => {
      const arr = [...prev];
      const startIdx = arr.findIndex(t => t.id === dragId);
      const endIdx = arr.findIndex(t => t.id === dropId);
      if(startIdx === -1 || endIdx === -1) return arr;
      const [removed] = arr.slice(startIdx, 1);
      arr.splice(endIdx, 0, removed);
      return arr;
    });
  }

  const openEdit = (task) => setEditingTask(task);
  const closeEdit = () => setEditingTask(null);
  return(
    <>
      <div className="app-container">
        <Header 
          total={tasks.length}
          completed={tasks.filter(t => t.completed).length}
          pending={tasks.filter(t => !t.completed).length}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main className="app-main">
          <ControlsSection 
            onAddTask={addTask}
            categories={categories}
            setCategories={setCategories}

            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />
          <TaskList 
            tasks={filteredTasks}
            onEdit={openEdit}
            onDelete={deleteTask}
            onToggle={toggleComplete}
            onReorder={reorderTasks}
          />
        </main>

        {editingTask && (
          <TaskModal 
            task={editingTask}
            onClose={closeEdit}
            onSave={(t) => {updateTask(t); closeEdit();}}
            globalCategories={categories}
            addGlobalCategory={(cat) => {
              if(!categories.includes(cat)) setCategories(prev => [...prev, cat]);
            }}
          />
        )}
      </div>
    </>
  )
}

export default App

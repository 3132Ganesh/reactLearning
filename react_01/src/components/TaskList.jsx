import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Check, AlertCircle, Loader2 } from 'lucide-react';

const INITIAL_LAB_TASKS = [
  { id: 1, text: 'Analyze existing project cards codebase', completed: true },
  { id: 2, text: 'Implement interactive learning roadmap UI', completed: true },
  { id: 3, text: 'Review design-taste guidelines for alignment', completed: false },
  { id: 4, text: 'Develop state & lifecycle visual labs', completed: false }
];

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inputVal, setInputVal] = useState('');
  const [error, setError] = useState('');

  // Simulate an async API call on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('react_lab_tasks');
      if (saved) {
        setTasks(JSON.parse(saved));
      } else {
        setTasks(INITIAL_LAB_TASKS);
      }
      setLoading(false);
    }, 1500); // 1.5 seconds mock delay

    return () => clearTimeout(timer);
  }, []);

  // Save to local storage on task changes (excluding initial load mount empty state)
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('react_lab_tasks', JSON.stringify(tasks));
    }
  }, [tasks, loading]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) {
      setError('Task description cannot be empty.');
      return;
    }
    if (inputVal.length > 50) {
      setError('Task is too long (maximum 50 characters).');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputVal.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputVal('');
    setError('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id, e) => {
    e.stopPropagation(); // Avoid triggering toggleTask
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="task-list-card">
      <div className="widget-header">
        <span className="eyebrow-mono">State & Effects Lab</span>
        <h3>React Lab Log</h3>
      </div>

      {/* Task Input Form */}
      <form onSubmit={addTask} className="task-input-form">
        <div className="input-row">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => {
              setInputVal(e.target.value);
              if (error) setError('');
            }}
            placeholder="Type a React concept task..."
            disabled={loading}
          />
          <button type="submit" disabled={loading} className="task-add-btn">
            <Plus size={16} />
          </button>
        </div>
        {error && (
          <p className="form-error-msg">
            <AlertCircle size={12} className="inline-icon" /> {error}
          </p>
        )}
      </form>

      {/* Tasks Content Area */}
      <div className="tasks-container">
        {loading ? (
          /* Skeletal Loading Animation */
          <div className="skeleton-loader">
            <div className="skeleton-item animate-pulse"></div>
            <div className="skeleton-item animate-pulse"></div>
            <div className="skeleton-item animate-pulse"></div>
          </div>
        ) : tasks.length === 0 ? (
          /* Empty State */
          <div className="tasks-empty-state">
            <p>No tasks logged in this lab.</p>
            <span>Log standard React milestones above.</span>
          </div>
        ) : (
          /* Tasks List */
          <div className="task-items-list">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`task-row-card ${task.completed ? 'task-done' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                <div className="task-row-left">
                  <div className={`checkbox-indicator ${task.completed ? 'filled' : ''}`}>
                    {task.completed && <Check size={12} />}
                  </div>
                  <span className="task-text">{task.text}</span>
                </div>
                <button 
                  onClick={(e) => deleteTask(task.id, e)} 
                  className="task-delete-btn"
                  title="Delete task"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Task Stats Footer */}
      {!loading && tasks.length > 0 && (
        <div className="task-stats-footer">
          <span>{tasks.filter(t => t.completed).length} of {tasks.length} completed</span>
          <button 
            className="clear-completed-btn" 
            onClick={() => setTasks(tasks.filter(t => !t.completed))}
          >
            Clear Done
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskList;

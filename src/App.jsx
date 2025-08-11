import React, { useState } from 'react';

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTask = () => {
    if (inputValue.trim() !== '') {
      const newTask = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      };
      setTasks([...tasks, newTask]);
      setInputValue('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div style={styles.container}>
      <div style={styles.todoApp}>
        <h1 style={styles.title}>To-Do List</h1>
        
        <div style={styles.inputContainer}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a new task..."
            style={styles.input}
          />
          <button onClick={addTask} style={styles.addButton}>
            Add
          </button>
        </div>

        <div style={styles.filterContainer}>
          <button
            onClick={() => setFilter('all')}
            style={{
              ...styles.filterButton,
              ...(filter === 'all' ? styles.activeFilter : {})
            }}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            style={{
              ...styles.filterButton,
              ...(filter === 'active' ? styles.activeFilter : {})
            }}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            style={{
              ...styles.filterButton,
              ...(filter === 'completed' ? styles.activeFilter : {})
            }}
          >
            Completed ({completedCount})
          </button>
        </div>

        <ul style={styles.taskList}>
          {filteredTasks.map(task => (
            <li key={task.id} style={styles.taskItem}>
              <div style={styles.taskContent}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  style={styles.checkbox}
                />
                <span
                  style={{
                    ...styles.taskText,
                    ...(task.completed ? styles.completedTask : {})
                  }}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                style={styles.deleteButton}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {filteredTasks.length === 0 && (
          <div style={styles.emptyState}>
            {filter === 'all' && tasks.length === 0 && "No tasks yet. Add one above!"}
            {filter === 'active' && activeCount === 0 && "No active tasks!"}
            {filter === 'completed' && completedCount === 0 && "No completed tasks yet!"}
          </div>
        )}

        {completedCount > 0 && (
          <button onClick={clearCompleted} style={styles.clearButton}>
            Clear Completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#000000',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  todoApp: {
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: '0 4px 20px rgba(255, 255, 255, 0.1)',
    border: '2px solid #333'
  },
  title: {
    textAlign: 'center',
    color: '#000000',
    marginBottom: '30px',
    fontSize: '2.5em',
    fontWeight: '700',
    margin: '0 0 30px 0',
    textTransform: 'uppercase',
    letterSpacing: '2px'
  },
  inputContainer: {
    display: 'flex',
    marginBottom: '20px',
    gap: '10px'
  },
  input: {
    flex: '1',
    padding: '12px 15px',
    fontSize: '16px',
    border: '2px solid #333',
    borderRadius: '6px',
    outline: 'none',
    backgroundColor: '#ffffff',
    color: '#000000',
    transition: 'border-color 0.3s ease'
  },
  addButton: {
    padding: '12px 20px',
    backgroundColor: '#000000',
    color: '#ffffff',
    border: '2px solid #000000',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    justifyContent: 'center'
  },
  filterButton: {
    padding: '8px 16px',
    backgroundColor: '#ffffff',
    border: '2px solid #333',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#000000',
    transition: 'all 0.3s ease'
  },
  activeFilter: {
    backgroundColor: '#000000',
    color: '#ffffff',
    borderColor: '#000000'
  },
  taskList: {
    listStyle: 'none',
    padding: '0',
    margin: '0'
  },
  taskItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px',
    borderBottom: '2px solid #333',
    transition: 'background-color 0.3s ease'
  },
  taskContent: {
    display: 'flex',
    alignItems: 'center',
    flex: '1'
  },
  checkbox: {
    marginRight: '15px',
    width: '18px',
    height: '18px',
    cursor: 'pointer',
    accentColor: '#000000'
  },
  taskText: {
    fontSize: '16px',
    color: '#000000',
    transition: 'color 0.3s ease'
  },
  completedTask: {
    textDecoration: 'line-through',
    color: '#666666'
  },
  deleteButton: {
    backgroundColor: '#000000',
    color: '#ffffff',
    border: '2px solid #000000',
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  },
  emptyState: {
    textAlign: 'center',
    color: '#666666',
    fontSize: '16px',
    padding: '30px',
    fontStyle: 'italic'
  },
  clearButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#000000',
    color: '#ffffff',
    border: '2px solid #000000',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '20px',
    transition: 'all 0.3s ease'
  }
};

export default TodoList;
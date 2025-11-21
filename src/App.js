import React, { useEffect, useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('todos');
      if (saved) setTodos(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to load todos', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos', e);
    }
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const val = text.trim();
    if (!val) return;
    setTodos((t) => [...t, { id: Date.now(), text: val, done: false }]);
    setText('');
  };

  const toggleTodo = (id) => {
    setTodos((t) => t.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const removeTodo = (id) => {
    setTodos((t) => t.filter((item) => item.id !== id));
  };

  const startEdit = (id, currentText) => {
    setEditingId(id);
    setEditingText(currentText);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const saveEdit = (id) => {
    const val = editingText.trim();
    if (!val) return;
    setTodos((t) => t.map((item) => (item.id === id ? { ...item, text: val } : item)));
    setEditingId(null);
    setEditingText('');
  };

  const handleEditKey = (e, id) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        
        <h1>TO DO LIST</h1>

        <div className="todo-card">
          <form className="todo-form" onSubmit={addTodo}>
          <input
            className="todo-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a todo and press Enter"
            aria-label="New todo"
          />
          <button type="submit" className="add-btn">Add</button>
          </form>

          <ul className="todo-list">
          {todos.length === 0 && <li className="empty">No todos yet</li>}
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.done ? 'done' : ''}`}>
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={!!todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                {editingId === todo.id ? (
                  <input
                    className="edit-input"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => handleEditKey(e, todo.id)}
                    autoFocus
                    aria-label={`Edit ${todo.text}`}
                  />
                ) : (
                  <span className="todo-text">{todo.text}</span>
                )}
              </label>

              {editingId === todo.id ? (
                <div className="edit-actions">
                  <button className="edit-btn" onClick={() => saveEdit(todo.id)} aria-label={`Save ${todo.text}`}>
                    Save
                  </button>
                  <button className="edit-btn cancel" onClick={cancelEdit} aria-label={`Cancel edit ${todo.text}`}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="item-actions">
                  <button className="edit-btn" onClick={() => startEdit(todo.id, todo.text)} aria-label={`Edit ${todo.text}`}>
                    Edit
                  </button>
                  <button className="remove" onClick={() => removeTodo(todo.id)} aria-label={`Remove ${todo.text}`}>
                    ×
                  </button>
                </div>
              )}
            </li>
          ))}
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;

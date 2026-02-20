import React, { useState } from 'react';
import '../styles/TodoDashboard.css';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function TodoDashboard({ todos, onAddTodo, onDeleteTodo, onToggleTodo, onUpdateTodo, loading }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const completedCount = todos.filter((todo) => todo.status === 'completed').length;
  const ongoingCount = todos.filter((todo) => todo.status === 'ongoing').length;

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="dashboard-title">
              <span className="title-icon">✓</span>
              My Todo List
            </h1>
            <p className="dashboard-subtitle">Stay productive and organized</p>
          </div>
          <button
            className="add-todo-btn-header"
            onClick={() => setShowForm(!showForm)}
            title="Add a new todo"
          >
            <span className="btn-icon">+</span>
            <span className="btn-text">New Todo</span>
          </button>
        </div>

        {/* Stats Card */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-number">{todos.length}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card active">
            <div className="stat-number">{ongoingCount}</div>
            <div className="stat-label">Ongoing</div>
          </div>
          <div className="stat-card completed">
            <div className="stat-number">{completedCount}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <TodoForm
            onAddTodo={async (description, status) => {
              try {
                await onAddTodo(description, status);
                setShowForm(false);
              } catch (error) {
                console.error('Error adding todo:', error);
              }
            }}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* Todo List */}
        <div className="todo-list-container">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading todos...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No Todos Yet</h3>
              <p>Click the "New Todo" button to get started!</p>
            </div>
          ) : (
            <div className="todo-list">
              {todos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  onToggle={() => onToggleTodo(todo._id)}
                  onDelete={() => onDeleteTodo(todo._id)}
                  onUpdate={(description, status) =>
                    onUpdateTodo(todo._id, description, status)
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoDashboard;

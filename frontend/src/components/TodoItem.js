import React, { useState } from 'react';
import '../styles/TodoItem.css';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editStatus, setEditStatus] = useState(todo.status);
  const [loading, setLoading] = useState(false);

  const handleSaveEdit = async () => {
    setLoading(true);
    try {
      await onUpdate(editDescription, editStatus);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating todo:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditDescription(todo.description);
    setEditStatus(todo.status);
    setIsEditing(false);
  };

  const handleToggle = async () => {
    setLoading(true);
    try {
      await onToggle();
    } catch (error) {
      console.error('Error toggling todo:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      try {
        await onDelete();
      } catch (error) {
        console.error('Error deleting todo:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={`todo-item ${todo.status === 'completed' ? 'completed' : ''}`}>
      <div className="todo-content">
        {!isEditing ? (
          <>
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={todo.status === 'completed'}
              onChange={handleToggle}
              disabled={loading}
              title="Mark as completed"
            />
            <div className="todo-text-wrapper">
              <p className={`todo-description ${todo.status === 'completed' ? 'strikethrough' : ''}`}>
                {todo.description}
              </p>
              <span className={`todo-status-badge ${todo.status}`}>
                {todo.status === 'ongoing' ? '⏱ Ongoing' : '✓ Completed'}
              </span>
            </div>
          </>
        ) : (
          <div className="edit-form">
            <input
              type="text"
              className="edit-input"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              disabled={loading}
            />
            <select
              className="edit-select"
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              disabled={loading}
            >
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        )}
      </div>

      <div className="todo-actions">
        {!isEditing ? (
          <>
            <button
              className="btn-edit"
              onClick={() => setIsEditing(true)}
              disabled={loading}
              title="Edit task"
            >
              ✎
            </button>
            <button
              className="btn-delete"
              onClick={handleDelete}
              disabled={loading}
              title="Delete task"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="btn-save"
              onClick={handleSaveEdit}
              disabled={loading}
            >
              Save
            </button>
            <button
              className="btn-cancel-edit"
              onClick={handleCancelEdit}
              disabled={loading}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;

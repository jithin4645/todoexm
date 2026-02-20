import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './styles/App.css';
import TodoDashboard from './components/TodoDashboard';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all todos
  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/todos');
      setTodos(response.data.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  // Add a new todo
  const addTodo = async (description, status) => {
    try {
      const response = await axios.post('/api/todos', {
        description,
        status,
      });
      setTodos([response.data.data, ...todos]);
      return response.data.data;
    } catch (error) {
      console.error('Error adding todo:', error);
      throw error;
    }
  };

  // Delete a todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/api/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  };

  // Toggle todo status
  const toggleTodoStatus = async (id) => {
    try {
      const response = await axios.patch(`/api/todos/${id}/toggle`);
      setTodos(todos.map((todo) => (todo._id === id ? response.data.data : todo)));
    } catch (error) {
      console.error('Error toggling todo status:', error);
      throw error;
    }
  };

  // Update a todo
  const updateTodo = async (id, description, status) => {
    try {
      const response = await axios.put(`/api/todos/${id}`, {
        description,
        status,
      });
      setTodos(todos.map((todo) => (todo._id === id ? response.data.data : todo)));
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app-container">
      <TodoDashboard
        todos={todos}
        onAddTodo={addTodo}
        onDeleteTodo={deleteTodo}
        onToggleTodo={toggleTodoStatus}
        onUpdateTodo={updateTodo}
        loading={loading}
      />
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  const API_URL = process.env.REACT_APP_API_URL || '/api';

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [tasks]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
    } catch (err) {
      setError('Error al cargar las tareas. Verifica que el backend esté corriendo.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    setStats({ total, completed, pending });
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      setError(null);
      const response = await axios.post(`${API_URL}/tasks`, {
        title: newTask,
        completed: false
      });
      setTasks([...tasks, response.data]);
      setNewTask('');
    } catch (err) {
      setError('Error al agregar la tarea');
      console.error('Error adding task:', err);
    }
  };

  const toggleTask = async (id) => {
    try {
      setError(null);
      const task = tasks.find(t => t.id === id);
      const response = await axios.put(`${API_URL}/tasks/${id}`, {
        ...task,
        completed: !task.completed
      });
      setTasks(tasks.map(t => t.id === id ? response.data : t));
    } catch (err) {
      setError('Error al actualizar la tarea');
      console.error('Error toggling task:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      setError(null);
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      setError('Error al eliminar la tarea');
      console.error('Error deleting task:', err);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>🚀 Task Manager</h1>
          <p className="subtitle">Aplicación Full Stack con Docker</p>
        </header>

        <div className="stats">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Completadas</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.pending}</span>
            <span className="stat-label">Pendientes</span>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={addTask} className="task-form">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Escribe una nueva tarea..."
            className="task-input"
          />
          <button type="submit" className="add-button">
            Agregar
          </button>
        </form>

        {loading ? (
          <div className="loading">Cargando tareas...</div>
        ) : (
          <div className="tasks-list">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>No hay tareas aún. ¡Agrega tu primera tarea!</p>
              </div>
            ) : (
              tasks.map(task => (
                <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <div className="task-content">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="task-checkbox"
                    />
                    <span className="task-title">{task.title}</span>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-button"
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        <footer className="app-footer">
          <p>Backend: Node.js + Express + PostgreSQL + Redis</p>
          <p>Frontend: React</p>
          <p>Infraestructura: Docker + Docker Compose</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

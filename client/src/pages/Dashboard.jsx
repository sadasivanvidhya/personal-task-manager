import React, { useEffect, useState } from 'react';
import API from '../api';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = task => setTasks(prev => [task, ...prev]);
  const updateTaskInList = updated => setTasks(prev => prev.map(t => t._id === updated._id ? updated : t));
  const removeTaskFromList = id => setTasks(prev => prev.filter(t => t._id !== id));

  return (
    <div>
      <h2>Your Tasks</h2>
      <TaskForm onAdd={addTask} />
      {loading ? <p>Loading...</p> : (
        <div className="task-list">
          {tasks.length === 0 ? <p>No tasks yet — add one!</p> : tasks.map(t =>
            <TaskItem key={t._id} task={t} onUpdate={updateTaskInList} onDelete={removeTaskFromList} />
          )}
        </div>
      )}
    </div>
  );
}

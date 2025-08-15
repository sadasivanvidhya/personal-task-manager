import React, { useState } from 'react';
import API from '../api';

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [saving, setSaving] = useState(false);

  const toggleComplete = async () => {
    try {
      const res = await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      onUpdate(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const saveEdit = async () => {
    setSaving(true);
    try {
      const res = await API.put(`/tasks/${task._id}`, { title, description });
      onUpdate(res.data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    if (!confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${task._id}`);
      onDelete(task._id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-main">
        <input type="checkbox" checked={task.completed} onChange={toggleComplete} />
        {editing ? (
          <div className="task-edit">
            <input value={title} onChange={e => setTitle(e.target.value)} />
            <input value={description} onChange={e => setDescription(e.target.value)} />
          </div>
        ) : (
          <div className="task-info">
            <h4>{task.title}</h4>
            {task.description && <small>{task.description}</small>}
            <div className="task-meta">{new Date(task.createdAt).toLocaleString()}</div>
          </div>
        )}
      </div>

      <div className="task-actions">
        {editing ? (
          <>
            <button className="btn" onClick={saveEdit} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            <button className="btn muted" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn danger" onClick={doDelete}>Delete</button>
          </>
        )}
      </div>
    </div>
  );
}

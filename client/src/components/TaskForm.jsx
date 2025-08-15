import React, { useState } from 'react';
import API from '../api';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Title required'); return; }
    setSaving(true); setError('');
    try {
      const res = await API.post('/tasks', { title, description });
      onAdd(res.data);
      setTitle(''); setDescription('');
    } catch (err) {
      setError('Failed to create task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={submit}>
      {error && <div className="error">{error}</div>}
      <input placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Short description (optional)" value={description} onChange={e => setDescription(e.target.value)} />
      <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Add Task'}</button>
    </form>
  );
}

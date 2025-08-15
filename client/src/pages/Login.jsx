import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={onSubmit}>
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" type="email" required />
        <input name="password" value={form.password} onChange={onChange} placeholder="Password" type="password" required />
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

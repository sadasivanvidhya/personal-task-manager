import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../api';
import jwt_decode from 'jwt-decode';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwt_decode(token);
        // token payload contains user id; fetch user info if you want name/email
        // For simplicity we'll store minimal user fields in localStorage optionally
        const savedUser = JSON.parse(localStorage.getItem('user'));
        if (savedUser) setUser(savedUser);
      } catch (e) {
        console.warn('Invalid token');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const register = async ({ name, email, password }) => {
    const res = await API.post('/auth/register', { name, email, password });
    localStorage.setItem('token', res.data.token);
    // optional: fetch user profile or save basic profile
    const decoded = jwt_decode(res.data.token);
    const profile = { name, email, id: decoded.user.id };
    localStorage.setItem('user', JSON.stringify(profile));
    setUser(profile);
  };

  const login = async ({ email, password }) => {
    const res = await API.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    const decoded = jwt_decode(res.data.token);
    // fetch profile or infer
    const profile = { email, id: decoded.user.id };
    localStorage.setItem('user', JSON.stringify(profile));
    setUser(profile);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useState } from 'react';
import api from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const access = localStorage.getItem('access_token');
    if (!access) return null;
    return {
      access,
      refresh: localStorage.getItem('refresh_token'),
      user_id: Number(localStorage.getItem('user_id')),
      username: localStorage.getItem('username'),
      user_type: Number(localStorage.getItem('user_type')),
      is_superuser: localStorage.getItem('is_superuser') === 'true',
    };
  });

  const login = async (username, password) => {
    const res = await api.post('/users/loginuser', { username, password });
    const data = res.data;
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user_id', String(data.user_id));
    localStorage.setItem('username', data.username);
    localStorage.setItem('user_type', String(data.user_type));
    localStorage.setItem('is_superuser', String(data.is_superuser));
    setAuth({
      access: data.access,
      refresh: data.refresh,
      user_id: data.user_id,
      username: data.username,
      user_type: data.user_type,
      is_superuser: data.is_superuser,
    });
    return data;
  };

  const logout = async () => {
    try {
      await api.post('/users/logoutuser');
    } catch {
    }
    localStorage.clear();
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
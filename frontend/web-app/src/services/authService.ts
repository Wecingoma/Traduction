import api from './api';

export const login = (payload: { email: string; password: string }) =>
  api.post('/auth/login', payload);

export const register = (payload: { name: string; email: string; password: string; password_confirmation: string }) =>
  api.post('/auth/register', payload);

export const fetchUser = () => api.get('/auth/user');

export const logout = () => api.post('/auth/logout');

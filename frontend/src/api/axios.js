import axios from 'axios';

// Single axios instance used everywhere. The interceptor automatically
// attaches the JWT (if present) to every outgoing request, so individual
// components never have to think about auth headers.
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

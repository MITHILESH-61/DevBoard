import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

export const getProjects = () => API.get('/projects');
export const createProject = (data) => API.post('/projects', data);
export const deleteProject = (id) => API.delete(`/projects/${id}`);

export const getTasks = (projectId) => API.get(`/projects/${projectId}/tasks`);
export const createTask = (projectId, data) => API.post(`/projects/${projectId}/tasks`, data);
export const updateTaskStatus = (id, data) => API.put(`/projects/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/projects/tasks/${id}`);
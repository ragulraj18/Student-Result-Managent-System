import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const register = (data) => API.post('/auth/register', data);
export const loginStudent = (data) => API.post('/auth/login/student', data);
export const loginAdmin = (data) => API.post('/auth/login/admin', data);
export const getResult = (rollNumber) => API.get(`/results/${rollNumber}`);
export const publishResult = (data) => API.post('/admin/publish-result', data);
export const getAllStudents = () => API.get('/admin/students');
export const getAllResults = () => API.get('/admin/results');

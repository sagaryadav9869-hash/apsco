// ─────────────────────────────────────────────────────────────────────────────
//  APSCO Industries — API Service Layer
// ─────────────────────────────────────────────────────────────────────────────
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('apsco_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally (token expired / invalid)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('apsco_token')) {
      localStorage.removeItem('apsco_token');
      localStorage.removeItem('apsco_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login   : (data) => api.post('/auth/login',    data),
  getMe   : ()     => api.get('/auth/me'),
};

// ── Users ─────────────────────────────────────────────────────────────────────
export const usersApi = {
  getAll   : ()         => api.get('/users'),
  getById  : (id)       => api.get(`/users/${id}`),
  update   : (id, data) => api.put(`/users/${id}`, data),
};

// ── Attendance ────────────────────────────────────────────────────────────────
export const attendanceApi = {
  checkIn    : ()       => api.post('/attendance/checkin'),
  checkOut   : ()       => api.post('/attendance/checkout'),
  getToday   : ()       => api.get('/attendance/today'),
  getAll     : (params) => api.get('/attendance', { params }),
};

// ── Tasks ─────────────────────────────────────────────────────────────────────
export const tasksApi = {
  create   : (data)     => api.post('/tasks', data),
  getAll   : (params)   => api.get('/tasks', { params }),
  getById  : (id)       => api.get(`/tasks/${id}`),
  update   : (id, data) => api.put(`/tasks/${id}`, data),
  delete   : (id)       => api.delete(`/tasks/${id}`),
};

// ── Contact ───────────────────────────────────────────────────────────────────
export const contactApi = {
  submit   : (data) => api.post('/contact', data),
  getAll   : ()     => api.get('/contact'),
};

export default api;

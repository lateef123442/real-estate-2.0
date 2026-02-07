import axios from 'axios';

const API_URL = '/api';

// Property APIs
export const propertyAPI = {
  getAll: (params) => axios.get(`${API_URL}/properties`, { params }),
  getOne: (id) => axios.get(`${API_URL}/properties/${id}`),
  getFeatured: () => axios.get(`${API_URL}/properties/featured`),
  create: (formData) => axios.post(`${API_URL}/properties`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => axios.put(`${API_URL}/properties/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => axios.delete(`${API_URL}/properties/${id}`)
};

// Agent APIs
export const agentAPI = {
  getAll: (params) => axios.get(`${API_URL}/agents`, { params }),
  getOne: (id) => axios.get(`${API_URL}/agents/${id}`),
  getStats: (id) => axios.get(`${API_URL}/agents/${id}/stats`),
  create: (formData) => axios.post(`${API_URL}/agents`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => axios.put(`${API_URL}/agents/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => axios.delete(`${API_URL}/agents/${id}`)
};

// Lead APIs
export const leadAPI = {
  getAll: (params) => axios.get(`${API_URL}/leads`, { params }),
  getOne: (id) => axios.get(`${API_URL}/leads/${id}`),
  getStats: () => axios.get(`${API_URL}/leads/stats`),
  create: (data) => axios.post(`${API_URL}/leads`, data),
  update: (id, data) => axios.put(`${API_URL}/leads/${id}`, data),
  delete: (id) => axios.delete(`${API_URL}/leads/${id}`),
  addNote: (id, content) => axios.post(`${API_URL}/leads/${id}/notes`, { content })
};

// Auth APIs
export const authAPI = {
  login: (email, password) => axios.post(`${API_URL}/auth/login`, { email, password }),
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  getMe: () => axios.get(`${API_URL}/auth/me`),
  updatePassword: (currentPassword, newPassword) => 
    axios.put(`${API_URL}/auth/updatepassword`, { currentPassword, newPassword })
};

export default {
  propertyAPI,
  agentAPI,
  leadAPI,
  authAPI
};

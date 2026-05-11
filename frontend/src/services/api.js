const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = {
  // Health check
  health: () =>
    fetch(`${API_BASE.replace('/api', '')}/api/health`)
      .then(r => r.json())
      .catch(err => ({ error: err.message })),

  // Auth
  register: (email, password) =>
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  login: (email, password) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(r => r.json()),

  // Jobs
  getJobs: (search = '', filters = {}) => {
    const params = new URLSearchParams({ search, ...filters });
    return fetch(`${API_BASE}/jobs?${params}`, {
      headers: { 
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
    }).then(r => r.json());
  },

  getJob: (id) =>
    fetch(`${API_BASE}/jobs/${id}`, {
      headers: { 
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
    }).then(r => r.json()),

  getRecommendedJobs: () =>
    fetch(`${API_BASE}/jobs/recommended`, {
      headers: { 
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
    }).then(r => r.json()),

  // Applications
  applyJob: (jobId) =>
    fetch(`${API_BASE}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ job_id: jobId }),
    }).then(r => r.json()),

  getApplications: () =>
    fetch(`${API_BASE}/applications`, {
      headers: { 
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
    }).then(r => r.json()),
};

export default api;

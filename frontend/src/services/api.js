// API Client for SignBridge FastAPI Backend

const API_BASE = '/api';

function getAuthHeaders() {
  const token = localStorage.getItem('signbridge_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const authService = {
  async register(data) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Registration failed');
    }
    return res.json();
  },

  async login(email, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Invalid login credentials');
    }
    const data = await res.json();
    localStorage.setItem('signbridge_token', data.access_token);
    localStorage.setItem('signbridge_user', JSON.stringify({
      id: data.user_id,
      name: data.name,
      role: data.role
    }));
    return data;
  },

  async getMe() {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) {
      localStorage.removeItem('signbridge_token');
      localStorage.removeItem('signbridge_user');
      throw new Error('Session expired');
    }
    return res.json();
  },

  logout() {
    localStorage.removeItem('signbridge_token');
    localStorage.removeItem('signbridge_user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('signbridge_user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }
};

export const interviewService = {
  async listInterviews(status) {
    const url = status ? `${API_BASE}/interviews?status=${status}` : `${API_BASE}/interviews`;
    const res = await fetch(url, { headers: getAuthHeaders() });
    if (!res.ok) throw new Error('Failed to load interviews');
    return res.json();
  },

  async getInterview(id) {
    const res = await fetch(`${API_BASE}/interviews/${id}`, { headers: getAuthHeaders() });
    if (!res.ok) throw new Error('Failed to load interview');
    return res.json();
  },

  async createInterview(data) {
    const res = await fetch(`${API_BASE}/interviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Failed to create interview');
    }
    return res.json();
  },

  async updateStatus(id, status) {
    const res = await fetch(`${API_BASE}/interviews/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Failed to update status');
    return res.json();
  },

  async addQuestion(interviewId, questionText, category = 'General') {
    const res = await fetch(`${API_BASE}/interviews/${interviewId}/questions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ question_text: questionText, category })
    });
    if (!res.ok) throw new Error('Failed to add question');
    return res.json();
  },

  async submitResponse(interviewId, questionId, responseText) {
    const res = await fetch(`${API_BASE}/interviews/${interviewId}/responses`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ question_id: questionId, response_text: responseText })
    });
    if (!res.ok) throw new Error('Failed to submit response');
    return res.json();
  }
};

export const transcriptService = {
  async getTranscripts(interviewId) {
    const res = await fetch(`${API_BASE}/interviews/${interviewId}/transcripts`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch transcripts');
    return res.json();
  },

  async appendTranscript(interviewId, speaker, text, prediction = null) {
    const res = await fetch(`${API_BASE}/interviews/${interviewId}/transcripts`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ speaker, text, prediction })
    });
    if (!res.ok) throw new Error('Failed to append transcript');
    return res.json();
  }
};

export const userService = {
  async getCandidates() {
    const res = await fetch(`${API_BASE}/users?role=candidate`, { headers: getAuthHeaders() });
    if (!res.ok) throw new Error('Failed to fetch candidates');
    return res.json();
  },

  async updateCandidateProfile(userId, data) {
    const res = await fetch(`${API_BASE}/users/${userId}/candidate-profile`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to update profile');
    return res.json();
  }
};

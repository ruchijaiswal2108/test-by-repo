import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Store token in localStorage
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    api.defaults.headers.common['x-auth-token'] = token;
  } else {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['x-auth-token'];
  }
};

// Get stored token
export const getToken = () => {
  return localStorage.getItem('token');
};

// Check if user is logged in
export const isAuthenticated = () => {
  return !!getToken();
};

// Register new user
export const register = async (userData) => {
  try {
    const response = await api.post('/register', userData);
    if (response.data.token) {
      setAuthToken(response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error);
    throw error.response?.data || { message: 'Registration failed' };
  }
};

// Login user
export const login = async (credentials) => {
  try {
    const response = await api.post('/login', credentials);
    if (response.data.token) {
      setAuthToken(response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error.response?.data || { message: 'Login failed' };
  }
};

// Logout user
export const logout = () => {
  setAuthToken(null);
  localStorage.removeItem('user');
};

// Get current user
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/me');
    return response.data.user;
  } catch (error) {
    console.error('Error getting current user:', error);
    throw error.response?.data || { message: 'Failed to get user' };
  }
};

// Store user in localStorage
export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Get stored user
export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Initialize auth token on app load
const initializeAuth = () => {
  const token = getToken();
  if (token) {
    api.defaults.headers.common['x-auth-token'] = token;
  }
};

initializeAuth();

export default api;

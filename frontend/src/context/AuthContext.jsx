import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user and token from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      // Token will be automatically added by the API interceptor
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await api.post('/api/users/login', {
        email,
        password,
      });

      const { token: newToken, ...userData } = response.data;

      // Save to state
      setUser(userData);
      setToken(newToken);

      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', newToken);

      // Token will be automatically added by the API interceptor

      return { success: true, data: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message || 'Login failed. Please try again.';
      return { success: false, message };
    }
  };

  // Signup function
  const signup = async (name, email, password) => {
    try {
      const response = await api.post('/api/users/register', {
        name,
        email,
        password,
      });

      const { token: newToken, ...userData } = response.data;

      // Save to state
      setUser(userData);
      setToken(newToken);

      // Save to localStorage
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', newToken);

      // Token will be automatically added by the API interceptor

      return { success: true, data: response.data };
    } catch (error) {
      const message =
        error.response?.data?.message || 'Signup failed. Please try again.';
      return { success: false, message };
    }
  };

  // Logout function
  const logout = () => {
    // Clear state
    setUser(null);
    setToken(null);

    // Clear localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    // Token removal will be handled by the API interceptor
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;

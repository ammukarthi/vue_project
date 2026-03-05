import { defineStore } from 'pinia';
import api from '../services/Api';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    getUser: (state) => state.user
  },

  actions: {
    async register(userData) {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await api.post('http://127.0.0.1:8000/api/register', userData);
        if (response.token) {
          this.token = response.token;
          this.user = response.admin;
          api.setAuthToken(response.token);
        }
        return response;
      } catch (error) {
        this.error = error.message || 'Registration failed';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async login(credentials) {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await api.post('http://127.0.0.1:8000/api/login', credentials);
        if (response.token) {
          this.token = response.token;
          this.user = response.admin;
          api.setAuthToken(response.token);
        }
        return response;
      } catch (error) {
        this.error = error.message || 'Login failed';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchProfile() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await api.get('http://127.0.0.1:8000/api/admin/profile');
        this.user = response.admin;
        return response;
      } catch (error) {
        this.error = error.message || 'Failed to fetch profile';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateProfile(userData) {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await api.put('/auth/profile', userData);
        this.user = response.user;
        return response;
      } catch (error) {
        this.error = error.message || 'Failed to update profile';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      api.setAuthToken(null);
    }
  }
});
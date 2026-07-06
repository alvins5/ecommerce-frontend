import { defineStore } from 'pinia'
import { api } from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any,
    token: localStorage.getItem('access_token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async login(credentials: any) {
      try {
        const response = await api.post('/login', credentials);
        this.token = response.data.access_token;
        this.user = response.data.user;
        localStorage.setItem('access_token', this.token as string);
        return response.data;
      } catch (error: any) {
        throw error.response?.data || error.message;
      }
    },
    async register(data: any) {
      try {
        const response = await api.post('/register', data);
        this.token = response.data.access_token;
        this.user = response.data.user;
        localStorage.setItem('access_token', this.token as string);
        return response.data;
      } catch (error: any) {
        throw error.response?.data || error.message;
      }
    },
    async logout() {
      try {
        await api.post('/logout');
      } catch (error) {
        console.error('Logout failed:', error);
      } finally {
        this.token = null;
        this.user = null;
        localStorage.removeItem('access_token');
      }
    },
    async fetchProfile() {
      if (!this.token) return null;
      try {
        const response = await api.get('/profile');
        this.user = response.data.user;
        return this.user;
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        return null;
      }
    },
    async updateProfile(data: any) {
      if (!this.token) return null;
      try {
        const response = await api.put('/profile', data);
        this.user = response.data.user;
        return response.data;
      } catch (error: any) {
        throw error.response?.data || error.message;
      }
    }
  }
})

import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    error: null,
    isLoading: false,

    register: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await axios.post(`${API_URL}/register`, { email, password });
            const { token, email: userEmail } = res.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ email: userEmail }));
            set({ token, user: { email: userEmail }, isLoading: false });
            return true;
        } catch (err) {
            set({ error: err.response?.data?.message || 'Registration failed', isLoading: false });
            return false;
        }
    },

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const res = await axios.post(`${API_URL}/login`, { email, password });
            const { token, email: userEmail } = res.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ email: userEmail }));
            set({ token, user: { email: userEmail }, isLoading: false });
            return true;
        } catch (err) {
            set({ error: err.response?.data?.message || 'Login failed', isLoading: false });
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ token: null, user: null });
    }
}));

export default useAuthStore;

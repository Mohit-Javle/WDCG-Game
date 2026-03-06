import axios from 'axios';

const getBaseUrl = () => {
    // Force the correct backend URL for production, bypassing any env/cache issues
    return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5000/api'
        : 'https://wdcg-game.onrender.com/api';
};

const api = axios.create();

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['x-auth-token'] = token;
    }

    // Explicitly construct the full URL to avoid any Axios baseURL resolution bugs
    const baseUrl = getBaseUrl();
    if (config.url && !config.url.startsWith('http')) {
        const cleanPath = config.url.replace(/^\//, ''); // Remove leading slash if present
        config.url = `${baseUrl}/${cleanPath}`;
    }

    return config;
});

export default api;

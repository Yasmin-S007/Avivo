import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const fetchUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

export default api;

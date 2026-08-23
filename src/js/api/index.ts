import axios from 'axios';

const api = axios.create({
    baseURL: 'https://nomadmatch-java.onrender.com/api',
    // baseURL: 'http://localhost:8080/api',
});

api.interceptors.request.use((config) => {
    let token = localStorage.getItem('token');

    if (token && token !== 'null' && token !== 'undefined') {
        // Remove aspas caso o token tenha sido guardado com JSON.stringify
        token = token.replace(/^"(.*)"$/, '$1').trim();

        // Forma recomendada e segura no Axios para injetar headers:
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;
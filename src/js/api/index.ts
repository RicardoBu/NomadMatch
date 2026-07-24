import axios from 'axios';

// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    // baseURL: 'https://nomadmatch-java.onrender.com/api',
});

// ─── Laravel (comentado — descomentar para voltar ao Laravel) ─────────────────
// const api = axios.create({
//     baseURL: '/api',
//     headers: { 'X-Requested-With': 'XMLHttpRequest' },
// });

// Injeta o token JWT em todos os pedidos automaticamente.
// Com Laravel não era necessário — a autenticação era feita por session cookie.
api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;

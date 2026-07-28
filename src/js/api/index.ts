import axios from 'axios';

// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
const api = axios.create({
    // baseURL: 'http://localhost:8080/api',
    baseURL: 'https://nomadmatch-java.onrender.com/api',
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
    
    // Garante que o token é uma string real e não vazia ou "null"
    if (token && token !== 'null' && token !== 'undefined') {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete config.headers.Authorization; // Limpa o header caso não exista token
    }
    
    return config;
});

export default api;

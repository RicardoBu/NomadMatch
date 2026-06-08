import axios from 'axios';
window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// ─── Laravel Echo + Reverb (comentado — descomentar para voltar ao Laravel) ───
// Echo é a biblioteca que ouve eventos em tempo real via WebSocket (Reverb)
//
// import Echo from 'laravel-echo';
// import Pusher from 'pusher-js';
//
// window.Pusher = Pusher;
//
// window.Echo = new Echo({
//     broadcaster: 'reverb',
//     key: import.meta.env.VITE_REVERB_APP_KEY,
//     wsHost: import.meta.env.VITE_REVERB_HOST,
//     wsPort: import.meta.env.VITE_REVERB_PORT ?? 80,
//     wssPort: import.meta.env.VITE_REVERB_PORT ?? 443,
//     forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
//     enabledTransports: ['ws', 'wss'],
// });

// ─── Spring Boot WebSocket STOMP (por implementar) ───────────────────────────
// Quando o backend Java estiver pronto, instalar: npm install @stomp/stompjs
// e configurar aqui a ligação global, ou dentro de cada componente que precise.
//
// import { Client } from '@stomp/stompjs';
// export const stompClient = new Client({ brokerURL: 'ws://localhost:8080/ws' });
// stompClient.activate();

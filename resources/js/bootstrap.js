import axios from 'axios';
window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// ─── Laravel Echo + Reverb ────────────────────────────────────────────────────
// Echo é a biblioteca que ouve eventos em tempo real via WebSocket (Reverb)

import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Reverb usa o protocolo do Pusher, por isso precisa desta dependência
window.Pusher = Pusher;

window.Echo = new Echo({
    broadcaster: 'reverb',                                          // usa Reverb como servidor
    key: import.meta.env.VITE_REVERB_APP_KEY,                      // chave do .env
    wsHost: import.meta.env.VITE_REVERB_HOST,                      // host do Reverb (localhost)
    wsPort: import.meta.env.VITE_REVERB_PORT ?? 80,                // porta WebSocket
    wssPort: import.meta.env.VITE_REVERB_PORT ?? 443,
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],                              // protocolos permitidos
});

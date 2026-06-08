import './bootstrap';
import { createRoot } from 'react-dom/client';

// ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ────────
// import { createInertiaApp } from '@inertiajs/react';
// import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
//
// createInertiaApp({
//     resolve: (name) =>
//         resolvePageComponent(
//             `./Pages/${name}.tsx`,
//             import.meta.glob('./Pages/**/*.tsx'),
//         ),
//     setup({ el, App, props }) {
//         createRoot(el).render(<App {...props} />);
//     },
// });

// ─── React Router + Spring Boot (ativo) ──────────────────────────────────────
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login           from './Pages/login';
import Register        from './Pages/register';
import MainPage        from './Pages/discover/mainpage';
import MatchesEvents   from './Pages/messages/matchesevents';
import JustEvents      from './Pages/messages/justevents';
import Chat            from './Pages/messages/chat';
import TravelerProfile from './Pages/profile/travelerprofile';

createRoot(document.getElementById('app')).render(
    <BrowserRouter>
        <Routes>
            <Route path="/login"         element={<Login />} />
            <Route path="/register"      element={<Register />} />
            <Route path="/"              element={<MainPage />} />
            <Route path="/matches"       element={<MatchesEvents />} />
            <Route path="/events"        element={<JustEvents />} />
            <Route path="/profile"       element={<TravelerProfile />} />
            <Route path="/chat/:matchId" element={<Chat />} />
        </Routes>
    </BrowserRouter>
);

import './bootstrap';
import { createRoot } from 'react-dom/client';

// 🎨 ADICIONA AQUI O IMPORT DO TEU CSS GLOBAL (Ajusta o caminho de acordo com a tua estrutura):
 import '../css/app.css';



// ─── React Router + Spring Boot (ativo) ──────────────────────────────────────
import { BrowserRouter, Routes, Route, Navigate,Outlet } from 'react-router-dom';
import Login           from './Pages/login';
import Register        from './Pages/register';
import MainPage        from './Pages/discover/mainpage';
import MatchesEvents   from './Pages/messages/matchesevents';
import JustEvents      from './Pages/messages/justevents';
import Chat            from './Pages/messages/chat';
import TravelerProfile from './Pages/profile/travelerprofile';
import EditProfile     from './Pages/profile/editprofile';
import OtherProfile   from './Pages/profile/otherprofile';
import LandingPage     from './Pages/landingpage';

function ProtectedRoute() {
    const token = localStorage.getItem('token');

    if(!token) {
        return <Navigate to="/login" replace/>
    }

    return <Outlet />;
}

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/landing" replace />} />
            <Route path="/login"         element={<Login />} />
            <Route path="/register"      element={<Register />} />
            <Route path="/landing"          element={<LandingPage />} />

            <Route element={<ProtectedRoute />}>

            <Route path="/main"          element={<MainPage />} />
            <Route path="/matches"       element={<MatchesEvents />} />
            <Route path="/events"        element={<JustEvents />} />
            <Route path="/profile"       element={<TravelerProfile />} />
            <Route path="/chat/:matchId" element={<Chat />} />
            <Route path="/editprofile"   element={<EditProfile />} />
            <Route path="/profile/:id"   element={<OtherProfile />} />
            
            </Route>

            {/* 🟡 ROTA DE FALLBACK (Se o utilizador inventar um URL que não existe) */}
            <Route path="*" element={<Navigate to="/login" replace />} />

            
        </Routes>
    </BrowserRouter>
);

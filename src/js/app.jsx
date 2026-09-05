import './bootstrap';
import { createRoot } from 'react-dom/client';

// 🎨 ADICIONA AQUI O IMPORT DO TEU CSS GLOBAL (Ajusta o caminho de acordo com a tua estrutura):
 import '../css/app.css';



// ─── React Router + Spring Boot (ativo) ──────────────────────────────────────
import { BrowserRouter, Routes, Route, Navigate,Outlet } from 'react-router-dom';
import Login           from './Pages/login';

import MainPage        from './Pages/discover/mainpage';
import MatchesEvents   from './Pages/messages/matchesevents';
import JustEvents      from './Pages/messages/justevents';
import Chat            from './Pages/messages/chat';
import TravelerProfile from './Pages/profile/travelerprofile';
import EditProfile     from './Pages/profile/editprofile';
import OtherProfile   from './Pages/profile/otherprofile';
import LandingPage     from './Pages/landingpage';
import Step1Traveler from './Pages/register/step1';
import Step2Gender from './Pages/register/step2';
import Step3OriginMedia from './Pages/register/step3';
import Step4EntryRecord from './Pages/register/step4';
import RegisterProvider from './Pages/register/contextprovider';
import ForgotPassword from './Pages/forgotpassword';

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
            
            {/* 🟢 O Provider fica isolado APENAS para os Steps de Registo */}
  <Route element={
    <RegisterProvider>
      <Outlet /> {/* O Outlet desenha o Step que estiver ativo no URL */}
    </RegisterProvider>
  }>
    <Route path="/register" element={<Step1Traveler />} />
    <Route path="/step2" element={<Step2Gender />} />
    <Route path="/step3" element={<Step3OriginMedia />} />
    <Route path="/step4" element={<Step4EntryRecord />} />
  </Route>
            
            <Route path="/landing"          element={<LandingPage />} />
            <Route path="/forgot"   element={<ForgotPassword />} />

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

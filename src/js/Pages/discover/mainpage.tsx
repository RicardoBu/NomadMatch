import Sidebar from "@/Pages/discover/sidebar";
import SlidePhotoComponent from "@/Pages/discover/slidephotocomponent";
import UserTrips from "@/Pages/profile/usertrips";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '@/api';

const mainpage = () => {
    const [activeTab, setActiveTab] = useState('explore'); // Mudado para 'explore' para combinar com o ecrã
     const navigate  = useNavigate(); 
     async function logout() {
        // ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel)
        // router.post('/logout');

        // ─── Spring Boot (ativo) ──────────────────────────────────────────────
        // Endpoint esperado: POST /api/auth/logout → 200 OK
        try {
            await api.post('/auth/logout');
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('nome');
            navigate('/login');
        }
    }
    return (
        <div className="min-h-screen bg-[#F7F4EE] text-stone-800 font-serif selection:bg-stone-300 flex flex-col">
      
            {/* ─── 1. NAVBAR ────────────────────────────────────────────────── */}
            <header className="border-b border-stone-300/60 w-full bg-white/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    
                    {/* Logo (Perfeitamente alinhado com o conteúdo abaixo) */}
                    <div className="flex items-center tracking-tight text-stone-800 font-medium">
                        <img 
                            src="images/nomad_match_logo_2.png" 
                            alt="NomadMatch Logo" 
                            className="h-16 w-auto object-contain" 
                        />
                    </div>

                    {/* Links de Navegação */}
                    <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest">
                        <button
                            onClick={() => setActiveTab('mission')}
                            className={`pb-1 transition-all ${
                                activeTab === 'mission'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Mission
                        </button>

                        <button
                            onClick={() => setActiveTab('explore')}
                            className={`pb-1 transition-all ${
                                activeTab === 'explore'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Explore
                        </button>

                        <button
                            onClick={() => setActiveTab('events')}
                            className={`pb-1 transition-all ${
                                activeTab === 'events'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Events
                        </button>

                        <a
                            href="/travel"
                            onClick={logout}
                            className="px-5 py-2 border border-stone-700 text-stone-800 hover:bg-stone-800 hover:text-white transition-all duration-200 font-sans"
                        >
                            Logout
                        </a>
                    </nav>
                </div>
            </header>

            {/* ─── 2. CONTEÚDO PRINCIPAL (GRELHA DE ALINHAMENTO SUPERIOR) ───── */}
            <main className="max-w-6xl w-full mx-auto px-6 py-12 flex-1 flex flex-col justify-center">
                
                {/* Textos por cima da Mesa */}
                <div className="space-y-2 mb-8 text-left">
                    <span className="text-[10px] tracking-widest uppercase font-sans text-stone-400 font-semibold block">
                        The Album
                    </span>
                    <h1 className="text-3xl md:text-4xl text-stone-800 font-light tracking-tight max-w-xl leading-tight">
                        Everyone who is going somewhere soon
                    </h1>
                </div>

                {/* CONTAINER DA MESA (RELATIVE) */}
                <div className="relative w-full h-[460px] md:h-[520px] bg-[url('images/desk_background.png')] bg-cover bg-center shadow-2xl border border-stone-300/40 rounded-sm">
                    
                    {/* Fundo decorativo ligeiramente escurecido para destacar as fotos */}
                    <div className="absolute inset-0 bg-stone-900/5 pointer-events-none" />

                    {/* POST-IT DE FILTROS (ABSOLUTE) */}
                    <div className="absolute -top-6 left-4 md:-left-6 w-48 bg-[#FDF6C7] p-4 shadow-xl -rotate-3 border border-yellow-200/60 z-10 text-stone-800 font-sans">
                        <span className="text-[9px] uppercase tracking-widest text-amber-800 font-bold block mb-1">
                            Filter Journey
                        </span>
                        <p className="text-xs italic leading-tight text-stone-700 mb-3">
                            Manual yellow filter used in books
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            <span className="text-[9px] bg-stone-800/5 px-2 py-0.5 border border-stone-400/30 text-stone-700 font-medium">
                                Europe
                            </span>
                            <span className="text-[9px] bg-stone-800/5 px-2 py-0.5 border border-stone-400/30 text-stone-700 font-medium">
                                next 30 days
                            </span>
                        </div>
                    </div>

                    {/* CONTAINER DAS POLAROIDS (Com scroll horizontal em mobile se necessário) */}
                    <div 
  className="absolute inset-0 flex items-center justify-center gap-4 px-6 overflow-x-auto md:overflow-visible select-none"
  style={{
    backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYcBvDQtrLF7maVR17av3V2lCWjPasU0w9PUnUv6Wz8Q9EHG3TeHaJJiedihOGMpDGbmG_FQYqDhfqmDbKflQliDMQeiUXho8AgJ6-DS_PIFmRljpfq0tz0eusAoDkXaEa41Z-ucfVApmqJYAo6WLv_l1BFL3rkS4h5EpiK8hF7yRuc5oqzryfMq_DtGNg3O9CIUEZP7cd174jXMzf1czgmOqhWwVNd2-EOEfmNNqCp0II2fI9xyrY')",
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
                        
                        {/* CARD 1: Mara */}
                        <div className="bg-white p-3 pb-4 w-44 shadow-2xl border border-stone-200/60 flex flex-col -rotate-2 transform hover:rotate-0 hover:scale-105 transition-all duration-300 flex-shrink-0">
                            <div className="w-full h-44 bg-stone-100 overflow-hidden border border-stone-200/60">
                                <img src="images/user1.jpg" alt="Mara" className="w-full h-full object-cover" />
                            </div>
                            <div className="pt-3 font-serif text-left">
                                <h4 className="text-xs font-bold text-stone-800">Mara, 27</h4>
                                <p className="text-[10px] text-stone-400 italic font-sans">Porto → Sevilla</p>
                            </div>
                            <div className="flex items-center justify-between pt-3 mt-2 border-t border-stone-100 font-sans">
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-red-50 hover:text-red-500 text-[10px] flex items-center justify-center transition-colors">✕</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-stone-100 text-[10px] flex items-center justify-center transition-colors">⋯</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-emerald-50 hover:text-emerald-600 text-[10px] flex items-center justify-center transition-colors">♥</button>
                            </div>
                        </div>

                        {/* CARD 2: Ilan */}
                        <div className="bg-white p-3 pb-4 w-44 shadow-2xl border border-stone-200/60 flex flex-col rotate-1 transform hover:rotate-0 hover:scale-105 transition-all duration-300 flex-shrink-0 mt-4">
                            <div className="w-full h-44 bg-stone-100 overflow-hidden border border-stone-200/60">
                                <img src="images/user2.jpg" alt="Ilan" className="w-full h-full object-cover" />
                            </div>
                            <div className="pt-3 font-serif text-left">
                                <h4 className="text-xs font-bold text-stone-800">Ilan, 31</h4>
                                <p className="text-[10px] text-stone-400 italic font-sans">Berlin → Athens</p>
                            </div>
                            <div className="flex items-center justify-between pt-3 mt-2 border-t border-stone-100 font-sans">
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-red-50 hover:text-red-500 text-[10px] flex items-center justify-center transition-colors">✕</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-stone-100 text-[10px] flex items-center justify-center transition-colors">⋯</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-emerald-50 hover:text-emerald-600 text-[10px] flex items-center justify-center transition-colors">♥</button>
                            </div>
                        </div>

                        {/* CARD 3: Sofia */}
                        <div className="bg-white p-3 pb-4 w-44 shadow-2xl border border-stone-200/60 flex flex-col -rotate-1 transform hover:rotate-0 hover:scale-105 transition-all duration-300 flex-shrink-0">
                            <div className="w-full h-44 bg-stone-100 overflow-hidden border border-stone-200/60">
                                <img src="images/user3.jpg" alt="Sofia" className="w-full h-full object-cover" />
                            </div>
                            <div className="pt-3 font-serif text-left">
                                <h4 className="text-xs font-bold text-stone-800">Sofia, 24</h4>
                                <p className="text-[10px] text-stone-400 italic font-sans">Lisbon → Rome</p>
                            </div>
                            <div className="flex items-center justify-between pt-3 mt-2 border-t border-stone-100 font-sans">
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-red-50 hover:text-red-500 text-[10px] flex items-center justify-center transition-colors">✕</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-stone-100 text-[10px] flex items-center justify-center transition-colors">⋯</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-emerald-50 hover:text-emerald-600 text-[10px] flex items-center justify-center transition-colors">♥</button>
                            </div>
                        </div>

                        {/* CARD 4: Noa */}
                        <div className="bg-white p-3 pb-4 w-44 shadow-2xl border border-stone-200/60 flex flex-col rotate-3 transform hover:rotate-0 hover:scale-105 transition-all duration-300 flex-shrink-0 mb-4">
                            <div className="w-full h-44 bg-stone-100 overflow-hidden border border-stone-200/60">
                                <img src="images/user4.jpg" alt="Noa" className="w-full h-full object-cover" />
                            </div>
                            <div className="pt-3 font-serif text-left">
                                <h4 className="text-xs font-bold text-stone-800">Noa, 29</h4>
                                <p className="text-[10px] text-stone-400 italic font-sans">Milan → Paris</p>
                            </div>
                            <div className="flex items-center justify-between pt-3 mt-2 border-t border-stone-100 font-sans">
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-red-50 hover:text-red-500 text-[10px] flex items-center justify-center transition-colors">✕</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-stone-100 text-[10px] flex items-center justify-center transition-colors">⋯</button>
                                <button className="w-6 h-6 rounded-full border border-stone-200 text-stone-400 hover:bg-emerald-50 hover:text-emerald-600 text-[10px] flex items-center justify-center transition-colors">♥</button>
                            </div>
                        </div>

                    </div>
                </div>

                {/* ─── 3. BANNER CALL TO ACTION ───────────────────────────────── */}
                <div className="w-full bg-[#F2EFE9]/60 border border-stone-300/60 p-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left space-y-1">
                        <h3 className="text-stone-800 font-medium text-sm md:text-base">
                            You want to travel with your match?
                        </h3>
                        <p className="text-xs text-stone-500 font-sans font-light">
                            Upgrade your account to premium and open every album page.
                        </p>
                    </div>
                    <button className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-sans tracking-widest uppercase font-medium transition-colors shadow-sm">
                        Premium
                    </button>
                </div>

            </main>
        </div>
    );
};

export default mainpage;
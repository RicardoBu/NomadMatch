import React, { useState } from 'react';
import { Compass } from 'lucide-react'; // Instalar lucide-react ou usar SVG nativo
import api from '@/api';
import { useNavigate } from 'react-router-dom';


export default function LandingPage() {
  const [activeTab, setActiveTab] = useState('mission');
  const navigate  = useNavigate();

  function activateAndNavigate(tab:string, path:string) {
    setActiveTab(tab);
    navigate(path);

  }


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
    <div className="min-h-screen bg-[#F7F4EE] text-stone-800 font-serif selection:bg-stone-300">
      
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
                            onClick={() => activateAndNavigate('mission', '/mission')}
                            className={`pb-1 transition-all ${
                                activeTab === 'mission'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Mission
                        </button>

                        <button
                            onClick={() => activateAndNavigate('explore', '/register')}
                            className={`pb-1 transition-all ${
                                activeTab === 'explore'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Explore
                        </button>

                        <button
                            onClick={() => activateAndNavigate('events','/events')}
                            className={`pb-1 transition-all ${
                                activeTab === 'events'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Events
                        </button>

                        <a
                            href="/login"
                            onClick={logout}
                            className="px-5 py-2 border border-stone-700 text-stone-800 hover:bg-stone-800 hover:text-white transition-all duration-200 font-sans"
                        >
                            Login
                        </a>
                    </nav>
                </div>
            </header>

      {/* ─── 2. SEÇÃO HERO (Primeiro Print) ────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Coluna Esquerda: Texto */}
        <div className="space-y-6 max-w-md">
          <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500 block">
            Since the first departure
          </span>
          
          <h1 className="text-4xl md:text-5xl font-light leading-tight text-stone-900">
            Choose your direction. <br />
            <span className="italic font-normal text-stone-700">Don't miss the chance.</span>
          </h1>

          <p className="text-sm text-stone-600 leading-relaxed font-sans font-light">
            Somewhere out there someone booked the same week off. NomadMatch finds them, and turns a solo plan into a shared one.
          </p>

          <a
            href="/register"
            className="inline-block px-6 py-3 bg-[#6E5D4F] hover:bg-[#58493E] text-white text-xs tracking-widest uppercase font-sans transition-all shadow-sm"
          >
            Create Account &rarr;
          </a>
        </div>

        {/* Coluna Direita: Card Estilo Polaroid */}
        <div className="flex justify-center md:justify-end">
          <div className="bg-white p-4 pb-8 shadow-xl border border-stone-200 w-full max-w-sm rotate-1 hover:rotate-0 transition-transform duration-300">
            {/* Foto (80% da área do card) */}
            <div className="h-64 overflow-hidden bg-stone-100">
              <img
                src="/images/landscape.png"
                alt="Tagus river"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Legenda Polaroid */}
            <p className="text-center text-xs text-stone-500 italic mt-4 font-serif">
              Tagus river, 2024
            </p>
          </div>
        </div>
      </section>

      {/* ─── 3. SEÇÃO BANNER LARGURA TOTAL (Segundo Print) ──────────────── */}
<section className="relative w-full h-80 md:h-[400px] overflow-hidden my-8">
  {/* A imagem continua a ocupar o ecrã de ponta a ponta */}
  <img
    src="images/date.png"
    alt="Momentos inesquecíveis"
    className="w-full h-full object-cover"
  />
  
  {/* Overlay Escuro */}
  <div className="absolute inset-0 bg-black/40 flex items-end pb-12 md:pb-16">
    
    {/* GRELHA ALINHADA: Esta div garante o alinhamento perfeito com o resto do site */}
    <div className="w-full max-w-6xl mx-auto px-6">
      <div className="text-white max-w-md space-y-2">
        <h2 className="text-2xl md:text-3xl font-light">
          Create unforgettable moments
        </h2>
        <p className="text-xs text-stone-200 font-sans font-light">
          Not another board. A reason to be somewhere.
        </p>
      </div>
    </div>

  </div>
</section>

      {/* ─── 4. SEÇÃO FEATURE (Terceiro Print Topo) ────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Coluna Esquerda: Texto */}
        <div className="space-y-6 max-w-md">
          <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500 block">
            Travel
          </span>

          <h2 className="text-3xl md:text-4xl font-light text-stone-900 leading-tight">
            Travel with your soulmate
          </h2>

          <p className="text-sm text-stone-600 leading-relaxed font-sans font-light">
            Once you match, the trip planner syncs same dates, same city, one booking.
          </p>

          <a
            href="/events"
            className="inline-block px-6 py-3 border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white text-xs tracking-widest uppercase font-sans transition-all"
          >
            Booking Travel
          </a>
        </div>

        {/* Coluna Direita: Card Polaroid */}
        <div className="flex justify-center md:justify-end">
          <div className="bg-white p-4 pb-8 shadow-xl border border-stone-200 w-full max-w-sm -rotate-1 hover:rotate-0 transition-transform duration-300">
            <div className="h-64 overflow-hidden bg-stone-100">
              <img
                src="/images/beach.png"
                alt="Praia ao sul"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-center text-xs text-stone-500 italic mt-4 font-serif">
              Somewhere south, day four
            </p>
          </div>
        </div>
      </section>

      {/* ─── 5. FOOTER (Terceiro Print Fundo) ───────────────────────────── */}
      <footer className="bg-[#ECE7DF] border-t border-stone-300 py-12 px-8 text-stone-700">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-xs font-sans">
          
          {/* Coluna 1: Contacto */}
          <div className="space-y-2">
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-stone-500">Contact</h4>
            <p>hello@nomadmatch.travel</p>
            <p className="text-stone-500">Lisbon · Rome · Athens</p>
          </div>

          {/* Coluna 2: Parceiros */}
          <div className="space-y-2">
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-stone-500">Partners</h4>
            <p className="text-stone-600">Hostels, ferries, local guides</p>
          </div>

          {/* Coluna 3: Branding */}
           {/* Logo (Perfeitamente alinhado com o conteúdo abaixo) */}
                    <div className="flex items-center tracking-tight text-stone-800 font-medium">
                        <img 
                            src="images/nomad_match_logo_2.png" 
                            alt="NomadMatch Logo" 
                            className="h-16 w-auto object-contain" 
                        />
                    </div>

        </div>
      </footer>

    </div>
  );
}
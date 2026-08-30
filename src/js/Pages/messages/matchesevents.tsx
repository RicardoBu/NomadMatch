import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "@/Pages/discover/sidebar";
import { Card, Badge, Button } from "@/Components/ui";
import api from "@/api";

type MatchData = {
    id: number;
    outro_id: number;
    outro_nome: string;
    outro_foto: string | null;
    outro_localizacao: string | null;
    ultima_mensagem: string | null;
};

const FOTO_PLACEHOLDER = "https://i.pravatar.cc/300?img=1";

export default function MatchesEvents() {
    const [matches, setMatches] = useState<MatchData[]>([]);
    const [userId, setUserId] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState('explore');
    const navigate = useNavigate(); 

    useEffect(() => {
        api.get("/matches")
            .then((res) => {
                setMatches(res.data.matches || []);
                setUserId(res.data.utilizador_id || null);
            })
            .catch((err) => {
                console.error("Erro ao procurar matches:", err);
                setMatches([]);
            });
    }, []);

    function activateAndNavigate(tab:string, path:string) {
    setActiveTab(tab);
    navigate(path);

  }

    async function logout() {
        try {
            await api.post('/auth/logout');
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('nome');
            navigate('/login');
        }
    }

    return (
        /* ALTERADO: Mudámos para min-h-screen e retirámos o overflow-hidden. O scroll agora é geral. */
        <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
            
            {/* ─── 1. NAVBAR ─── */}
            <header className="border-b border-stone-300/60 w-full bg-white/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center tracking-tight text-stone-800 font-medium">
                        <img 
                            src="images/nomad_match_logo_2.png" 
                            alt="NomadMatch Logo" 
                            className="h-16 w-auto object-contain" 
                        />
                    </div>

                    <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest">
                        

                        <button
                            onClick={() => activateAndNavigate('explore', '/main')}
                            className={`pb-1 transition-all ${
                                activeTab === 'explore'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Explore
                        </button>

                        <button
                            onClick={() => activateAndNavigate('events', '/events')}
                            className={`pb-1 transition-all ${
                                activeTab === 'events'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            Events
                        </button>

                        <button
                            onClick={() => activateAndNavigate('profile', '/profile')}
                            className={`pb-1 transition-all ${
                                activeTab === 'profile'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                        >
                            My Profile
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

            {/* ─── 2. CONTEÚDO CENTRAL ─── */}
           
            <div className="flex-1 p-8 flex flex-col gap-8 w-full">
                
                <section className="max-w-4xl w-full mx-auto">
                    <div className="space-y-1 mb-6 text-left">
                        <span className="text-[10px] tracking-widest uppercase font-sans text-stone-400 font-semibold block">
                            THE TABLE
                        </span>
                        <h1 className="text-3xl font-serif text-stone-800 font-light tracking-tight">
                            Every letter is a match
                        </h1>
                    </div>

                    {matches.length === 0 ? (
                        <p className="text-sm font-serif italic text-stone-500">No letters in your archive yet.</p>
                    ) : (
                        <div 
                            className="relative p-6 md:p-8 shadow-2xl border border-stone-300/40 rounded-sm bg-cover bg-center overflow-hidden"
                            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1000&auto=format&fit=crop')" }}
                        >
                            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                            
                            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {matches.map((match, idx) => (
                                    <Link
                                        key={match.id}
                                        to={`/chat/${match.id}`}
                                        className={`group bg-[#FAF8F5] p-6 shadow-xl border border-stone-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between h-64 select-none ${
                                            idx % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:rotate-0'
                                        }`}
                                    >
                                        <div className="flex items-baseline justify-between border-b border-stone-200/40 pb-3">
                                            <h3 className="font-serif text-xl font-normal text-stone-800 group-hover:text-amber-950">
                                                {match.outro_nome}
                                            </h3>
                                            <span className="text-[10px] font-sans text-stone-400 uppercase tracking-wider">
                                                Match
                                            </span>
                                        </div>

                                        <div className="my-auto py-2">
                                            <p className="font-serif italic text-stone-600 text-sm leading-relaxed line-clamp-3">
                                                “{match.ultima_mensagem ?? "Start a conversation..."}”
                                            </p>
                                        </div>

                                        <div className="pt-2 flex items-center justify-between border-t border-stone-200/30">
                                            <span className="text-xs text-stone-400 font-serif">•</span>
                                            <span className="text-[10px] font-sans uppercase tracking-widest text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                                Open Conversation →
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                {/* Secção Inferior Interativa */}
                <section className="max-w-4xl w-full mx-auto">
                    <div className="w-full bg-[#F2EFE9]/60 border border-stone-300/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-center sm:text-left space-y-1">
                            <h3 className="text-stone-800 font-serif font-medium text-sm">
                                You want to travel with your match?
                            </h3>
                            <p className="text-xs text-stone-500 font-sans font-light">
                                Upgrade your account to premium and open every album page.
                            </p>
                        </div>
                        <button className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-sans tracking-widest uppercase transition-colors shadow-sm">
                            Premium
                        </button>
                    </div>
                </section>
            </div>

            {/* ─── 3. FOOTER ─── */}
            {/* ALTERADO: Adicionado mt-auto para empurrar o footer sempre para o fim caso haja poucos matches. */}
            <footer className="bg-[#ECE7DF] border-t border-stone-300 py-12 px-8 text-stone-700 mt-auto">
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
                    <div className="flex md:justify-end items-center tracking-tight text-stone-800 font-medium">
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
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '@/api';

const events = [
    {
        date: "14 Aug",
        title: "Long table dinner",
        location: "Lisbon",
        rotation: "-2deg",
    },
    {
        date: "22 Aug",
        title: "Sunrise hike",
        location: "Seville",
        rotation: "1deg",
    },
    {
        date: "03 Sep",
        title: "Rooftop records",
        location: "Rome",
        rotation: "-1.5deg",
    },
    {
        date: "17 Sep",
        title: "Island ferry crossing",
        location: "Athens",
        rotation: "2deg",
    },
    {
        date: "29 Sep",
        title: "Night market walk",
        location: "Paris",
        rotation: "-0.5deg",
    },
];

export default function Events() {

     const [activeTab, setActiveTab] = useState('explore');
     const navigate  = useNavigate();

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
        <main className="min-h-screen bg-[#F8F7F2] text-[#403A35]">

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
                            onClick={() => activateAndNavigate('matches', '/matches')}
                            className={`pb-1 transition-all ${
                                activeTab === 'matches'
                                    ? 'font-bold border-b-2 border-stone-800 text-stone-900'
                                    : 'text-stone-600 hover:text-stone-900'
                            }`}
                            
                            
                        >
                            Matches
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


            {/* Parede dos eventos */}
            <section className="max-w-6xl mx-auto px-6">

                <div
                    className="relative min-h-[600px] overflow-hidden rounded-sm shadow-xl p-8 md:p-16"
                    style={{
                        backgroundImage:
                            "url(/images/wall_posters.png)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >

                    {/* Escurece ligeiramente a parede */}
                    <div className="absolute inset-0 bg-black/10" />


                    {/* Posters */}
                    <div className="relative flex flex-wrap justify-center gap-8 md:gap-12">

                        {events.map((event, index) => (
                            <EventPoster
                                key={event.title}
                                event={event}
                                index={index}
                            />
                        ))}

                    </div>

                </div>

            </section>


            {/* ─── 5. FOOTER (Terceiro Print Fundo) ───────────────────────────── */}
            <footer className="bg-[#ECE7DF] border-t border-stone-300 py-12 px-8 text-stone-700">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-xs font-sans">
                    {/* Coluna 1: Contacto */}
                    <div className="space-y-2">
                        <h4 className="font-bold uppercase tracking-widest text-[10px] text-stone-500">
                            Contact
                        </h4>
                        <p>hello@nomadmatch.travel</p>
                        <p className="text-stone-500">Lisbon · Rome · Athens</p>
                    </div>

                    {/* Coluna 2: Parceiros */}
                    <div className="space-y-2">
                        <h4 className="font-bold uppercase tracking-widest text-[10px] text-stone-500">
                            Partners
                        </h4>
                        <p className="text-stone-600">
                            Hostels, ferries, local guides
                        </p>
                    </div>

                    {/* Coluna 3: Branding */}
                    <div className="flex items-center tracking-tight text-stone-800 font-medium">
                        <img
                            src="images/nomad_match_logo_2.png"
                            alt="NomadMatch Logo"
                            className="h-16 w-auto object-contain"
                        />
                    </div>
                </div>
            </footer>

        </main>
    );
}


/* Poster individual */
function EventPoster({
    event,
    index,
}: {
    event: {
        date: string;
        title: string;
        location: string;
        rotation: string;
    };
    index: number;
}) {
    return (
        <article
            className="w-48 md:w-56 bg-[#F8F7F2] p-4 pb-5 shadow-xl transition hover:shadow-2xl hover:scale-105 cursor-pointer"
            style={{
                transform: `rotate(${event.rotation})`,
                marginTop: index % 2 === 0 ? "20px" : "80px",
            }}
        >

            {/* Papel do poster */}
            <div className="relative border border-[#7A685D]/30 bg-white p-5 text-center">

                {/* Pino */}
                {index < 4 && (
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#403A35]" />
                )}

                {/* Data */}
                <p className="text-[10px] uppercase tracking-widest text-[#40504E] mb-5">
                    {event.date}
                </p>

                {/* Nome do evento */}
                <h2 className="font-serif text-xl leading-tight text-[#403A35]">
                    {event.title}
                </h2>

                {/* Local */}
                <p className="mt-5 text-[10px] uppercase tracking-widest text-[#7A685D]">
                    {event.location}
                </p>

            </div>


            {/* Link */}
            <p className="text-center text-xs text-[#7A685D] mt-4">
                Tear off a spot
            </p>

        </article>
    );
}
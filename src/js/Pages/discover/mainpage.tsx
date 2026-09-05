import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api";

type CardData = {
    id: number;
    name: string;
    age: number;
    location: string;
    photo: string;
};

const mainpage = () => {
    const [activeTab, setActiveTab] = useState("explore"); // Mudado para 'explore' para combinar com o ecrã
    const navigate = useNavigate();
    const [card, setCard] = useState<CardData[]>([]);
    const [loading, setLoading] = useState(true);
    const [matchPerfil, setMatchPerfil] = useState<CardData | null>(null);
    const [idade, setIdade] = useState("18,25");
    const [distancia, setDistancia] = useState("0,10");

    navigator.geolocation.getCurrentPosition((position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
});

    async function carregarPerfis(
        filtroIdade = idade,
        filtroDistancia = distancia,
    ) {
        try {
            //  const res = await api.get("/utilizadores");
            setLoading(true);

            let idadeMin = "";
            let idadeMax = "";

            if (filtroIdade) {
                const partes = filtroIdade.split(",");
                idadeMin = partes[0] || "";
                idadeMax = partes[1] || "";
            }

            let distanciaMin = "";
            let distanciaMax = "";

            if (filtroDistancia) {
                const partes = filtroDistancia.split(",");
                distanciaMin = partes[0] || "";
                distanciaMax = partes[1] || "";
            }

            const res = await api.get(
                `/utilizadores?idadeMin=${idadeMin}&idadeMax=${idadeMax}&distanciaMin=${distanciaMin}&distanciaMax=${distanciaMax}`,
            );

            const meuId = localStorage.getItem("utilizador_id");

            const utilizadoresFiltrados = res.data.filter(
                (user: any) => user.id !== (meuId ? parseInt(meuId) : null),
            );

            const perfisMapeados: CardData[] = utilizadoresFiltrados.map(
                (user: any) => ({
                    id: user.id,
                    name: user.nome,
                    age: user.age || 25,
                    location: user.localizacao,
                    photo:
                        user.fotos?.length > 0
                            ? user.fotos[0]
                            : "https://i.pravatar.cc/400?img=32",
                }),
            );

            setCard(perfisMapeados);
        } catch (error) {
            console.error("Erro ao carregar perfis:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        carregarPerfis();
    }, []);

    function handleFilterSubmit(e: React.FormEvent) {
        e.preventDefault();
        carregarPerfis();
    }

    async function handleSwipe(direction: "left" | "right") {
        const cardAtual = card[0];
        if (!cardAtual) return;

        setCard((prev) => prev.slice(1));
        // isto serve para gerar o token com o id?
        const meuId = localStorage.getItem("utilizador_id");

        try {
            const tipoInteracao = direction === "right" ? "LIKE" : "NOPE";
            const res = await api.post("/interacao", {
                utilizador_a_id: meuId ? parseInt(meuId) : null,
                utilizador_b_id: cardAtual.id,
                tipo: tipoInteracao,
            });

            if (direction === "right" && res.data?.match) {
                setMatchPerfil(cardAtual);
            }
        } catch (error) {
            console.error("Erro ao registar a interacao:", error);
        }
    }

    async function handleMoreInfo() {
        const cardAtual = card[0];
        if (!cardAtual) return;
        navigate(`/profile/${cardAtual.id}`);
    }

    function activateAndNavigate(tab: string, path: string) {
        setActiveTab(tab);
        navigate(path);
    }

    async function logout() {
        try {
            await api.post("/auth/logout");
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("nome");
            navigate("/login");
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
                            onClick={() =>
                                activateAndNavigate("matches", "/matches")
                            }
                            className={`pb-1 transition-all ${
                                activeTab === "matches"
                                    ? "font-bold border-b-2 border-stone-800 text-stone-900"
                                    : "text-stone-600 hover:text-stone-900"
                            }`}
                        >
                            Matches
                        </button>

                        <button
                            onClick={() =>
                                activateAndNavigate("events", "/events")
                            }
                            className={`pb-1 transition-all ${
                                activeTab === "events"
                                    ? "font-bold border-b-2 border-stone-800 text-stone-900"
                                    : "text-stone-600 hover:text-stone-900"
                            }`}
                        >
                            Events
                        </button>

                        <button
                            onClick={() =>
                                activateAndNavigate("profile", "/profile")
                            }
                            className={`pb-1 transition-all ${
                                activeTab === "profile"
                                    ? "font-bold border-b-2 border-stone-800 text-stone-900"
                                    : "text-stone-600 hover:text-stone-900"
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
                            <form action="" onSubmit={handleFilterSubmit}>
                                <span className="text-[9px] bg-stone-800/5 px-2 py-0.5 border border-stone-400/30 text-stone-700 font-medium">
                                    <select
                                        id="age"
                                        value={idade}
                                        onChange={(e) =>
                                            setIdade(e.target.value)
                                        }
                                    >
                                        <option value="">All Ages</option>
                                        <option value="18,25">18-25</option>
                                        <option value="26,35">26-35</option>
                                        <option value="36,45">36-45</option>
                                        <option value="46">46+</option>
                                    </select>
                                </span>
                                <span className="text-[9px] bg-stone-800/5 px-2 py-0.5 border border-stone-400/30 text-stone-700 font-medium">
                                    <select
                                        name=""
                                        id="distance"
                                        value={distancia}
                                        onChange={(e) =>
                                            setDistancia(e.target.value)
                                        }
                                    >
                                        <option value="">Any distance</option>
                                        <option value="[0-10]">0-10km</option>
                                        <option value="[10-20]">10-20km</option>
                                        <option value="[20-30]">20-30km</option>
                                        <option value="30">30+km</option>
                                    </select>
                                </span>
                                <br />
                                <button type="submit">Search</button>
                            </form>
                        </div>
                    </div>

                    {/* CONTAINER DAS POLAROIDS (Com scroll horizontal em mobile se necessário) */}
                    <div
                        className="absolute inset-0 flex items-center justify-center gap-4 px-6 overflow-x-auto md:overflow-visible select-none"
                        style={{
                            backgroundImage:
                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAYcBvDQtrLF7maVR17av3V2lCWjPasU0w9PUnUv6Wz8Q9EHG3TeHaJJiedihOGMpDGbmG_FQYqDhfqmDbKflQliDMQeiUXho8AgJ6-DS_PIFmRljpfq0tz0eusAoDkXaEa41Z-ucfVApmqJYAo6WLv_l1BFL3rkS4h5EpiK8hF7yRuc5oqzryfMq_DtGNg3O9CIUEZP7cd174jXMzf1czgmOqhWwVNd2-EOEfmNNqCp0II2fI9xyrY')",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    >
                        {card.length > 0 ? (
                            <div className="bg-white p-3 pb-4 w-72 shadow-2xl border border-stone-200/60 flex flex-col -rotate-2 transform hover:rotate-0 hover:scale-105 transition-all duration-300 flex-shrink-0">
                                <div className="w-full h-72 bg-stone-100 overflow-hidden border border-stone-200/60">
                                    {/* Aceder com segurança ao índice 0 */}
                                    <img
                                        src={card[0].photo}
                                        alt={card[0].name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="pt-3 font-serif text-left">
                                    <h4 className="text-xs font-bold text-stone-800">
                                        {card[0].name}, {card[0].age}
                                    </h4>
                                    <p className="text-[10px] text-stone-400 italic font-sans">
                                        {card[0].location}
                                    </p>
                                </div>
                                {/* 🔘 BOTÕES DE AÇÃO: DISLIKE (X), MAIS INFO (I), LIKE (CORAÇÃO) */}
                                <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                                    {/* Botão Dislike (X) */}
                                    <button
                                        onClick={() => handleSwipe("left")}
                                        title="Dislike"
                                        className="flex-1 py-2 rounded-full border border-stone-300 text-stone-500 hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-all flex items-center justify-center"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>

                                    {/* Botão Mais Info (i) */}
                                    <button
                                        onClick={() => handleMoreInfo()}
                                        title="Mais Informações"
                                        className="flex-1 py-2 rounded-full border border-stone-300 text-stone-500 hover:text-amber-700 hover:border-amber-400 hover:bg-amber-50 transition-all flex items-center justify-center"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </button>

                                    {/* Botão Like (Coração) */}
                                    <button
                                        onClick={() => handleSwipe("right")}
                                        title="Like"
                                        className="flex-1 py-2 rounded-full border border-stone-300 text-stone-500 hover:text-rose-600 hover:border-rose-300 hover:bg-rose-50 transition-all flex items-center justify-center"
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div>Nenhum perfil encontrado.</div>
                        )}
                    </div>
                </div>

                {/* ─── 3. BANNER CALL TO ACTION ───────────────────────────────── */}
                <div className="w-full bg-[#F2EFE9]/60 border border-stone-300/60 p-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left space-y-1">
                        <h3 className="text-stone-800 font-medium text-sm md:text-base">
                            You want to travel with your match?
                        </h3>
                        <p className="text-xs text-stone-500 font-sans font-light">
                            Upgrade your account to premium and open every album
                            page.
                        </p>
                    </div>
                    <button className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-sans tracking-widest uppercase font-medium transition-colors shadow-sm">
                        Premium
                    </button>
                </div>
            </main>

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
        </div>
    );
};

export default mainpage;

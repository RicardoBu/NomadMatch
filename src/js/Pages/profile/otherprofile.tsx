import Sidebar from "@/Pages/discover/sidebar";
import { Card, Badge, Button } from "@/Components/ui";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import api from "@/api";

// Interface opcional para TypeScript reconhecer a estrutura do utilizador
interface UserProfile {
    nome: string;
    idade: string;
    fotos: string[];
    localizacao?: string;
    tempoEstadia?: number;
    hobbies?: string[] | string;
    descricao?: string;
    genero?: string;
    generoDesejado?: string;
}





export default function OtherProfile() {

    
    const navigate = useNavigate();
    const location = useLocation();

    const matchId = location.state?.matchId;


    useEffect(() => {
            async function fetchProfile() {
                try {
                    const response = await api.get("/utilizadores/{id}");
                    setUser(response.data);
                } catch (err) {
                    console.error("Erro ao carregar o perfil:", err);
                } finally {
                    setLoading(false);
                }
            }
    
            fetchProfile();
        }, []);

    function backToChat() {
        
        if(matchId) {
            navigate(`/chat/${matchId}`);
        }
        else {
            console.error("No matchId found in location state.");
        }
    
}

    // 1. Estado para guardar os dados do utilizador
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const { id } = useParams<{ id: string }>();

    // 2. useEffect para consultar a API ao carregar o componente
    useEffect(() => {
        async function fetchProfile() {
            try {
                const response = await api.get(`/utilizadores/${id}`);
                setUser(response.data);
            } catch (err) {
                console.error("Erro ao carregar o perfil:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

   

    // Determinar a foto principal (usa a primeira foto do array, ou um fallback padrão se não tiver)
    const profileImage =
        user?.fotos && user.fotos.length > 0
            ? user.fotos[0]
            : "https://i.pravatar.cc/600?img=11"; // Imagem de reserva caso não tenha foto carregada

    // Converter hobbies para Array caso venha como String separada por vírgulas
    const hobbiesList = Array.isArray(user?.hobbies)
        ? user.hobbies
        : user?.hobbies
          ? (user.hobbies as string).split(",").map((h) => h.trim())
          : [];

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-bg text-text">
                <p className="animate-pulse">Loading profile...</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#F8F7F2] text-[#403A35]">

            {/* Conteúdo principal */}
            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Voltar */}
                <button
                 onMouseEnter= {(e) => (e.currentTarget.style.cursor = "pointer")}
                    onClick={backToChat}
                    className="mb-10 text-muted hover:text-primary transition"
                >
                    ← Back
                </button>

                {/* Perfil */}
                <section className="grid gap-12 lg:grid-cols-2">

                    {/* Foto */}
                    <div className="relative max-w-md mx-auto">

                        {/* Decoração */}
                        <div className="absolute -top-5 -left-5 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />

                        {/* Polaroid */}
                        <div className="relative bg-surface p-3 pb-14 shadow-xl rotate-[-2deg] hover:rotate-0 transition">

                            {/* Fita */}
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-7 bg-yellow-200/70 rotate-1" />

                            <img
                                src={profileImage}
                                alt={user?.nome}
                                className="w-full aspect-square object-cover"
                            />

                            {/* Data */}
                            <p className="absolute bottom-4 left-0 right-0 text-center text-muted italic">
                                {user?.localizacao}
                            </p>
                        </div>
                    </div>

                    {/* Informação */}
                    <div className="flex flex-col justify-center">

                        {/* Nome */}
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <h1 className="text-4xl font-serif">
                                {user?.nome}, {user?.idade}
                            </h1>

                            <span className="px-3 py-1 bg-[#F4E3D0] text-[#40504E] text-xs uppercase tracking-wider">
                                Currently Wandering
                            </span>
                        </div>

                        {/* Localização */}
                        <p className="text-sm text-muted uppercase tracking-wider mb-8">
                            📍 {user?.localizacao}
                        </p>

                        {/* Bio */}
                        <div className="border-l border-primary/30 pl-5 mb-8">
                            <p className="text-lg leading-relaxed italic">
                                "{user?.descricao}"
                            </p>
                        </div>

                        {/* Botões */}
                        <div className="flex gap-3 mb-10">
                            <button className="px-6 py-3 bg-[#7A685D] text-white text-sm uppercase tracking-wider hover:opacity-90">
                                Send a Note
                            </button>

                            <button className="px-6 py-3 border border-[#40504E] text-[#40504E] text-sm uppercase tracking-wider hover:bg-[#40504E]/10">
                                Save Profile
                            </button>
                        </div>

                        {/* Interesses */}
                        <div>
                            <h2 className="text-xl font-serif italic text-[#7A685D] mb-4">
                                Drawn to...
                            </h2>

                            <div className="flex flex-wrap gap-2">
                                {hobbiesList.map((hobby) => (
                                    <span
                                        key={hobby}
                                        className="px-3 py-2 bg-[#F4E3D0] text-[#40504E] text-sm"
                                    >
                                        {hobby}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </div>
                </section>

                {/* Past Chapters */}
                <section className="mt-20 pt-10 border-t">

                    <h2 className="text-3xl font-serif text-center mb-10">
                        Past Chapters
                    </h2>

                   
                </section>

            </div>
        </main>
    );
}

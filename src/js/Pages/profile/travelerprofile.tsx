import Sidebar from "@/Pages/discover/sidebar";
import { Card, Badge, Button } from "@/Components/ui";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import api from "@/api";

// Interface opcional para TypeScript reconhecer a estrutura do utilizador
interface UserProfile {
    nome: string;
    fotos: string[];
    localizacao?: string;
    tempoEstadia?: number;
    hobbies?: string[] | string;
    descricao?: string;
    genero?: string;
    generoDesejado?: string;
}

export default function TravelerProfile() {
    const navigate = useNavigate();

    // 1. Estado para guardar os dados do utilizador
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // 2. useEffect para consultar a API ao carregar o componente
    useEffect(() => {
        async function fetchProfile() {
            try {
                const response = await api.get("/utilizadores/me");
                setUser(response.data);
            } catch (err) {
                console.error("Erro ao carregar o perfil:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    async function handleDelete(e: any) {

        e.preventDefault();
        try {
            await api.delete("/utilizadores/me");
        } catch (err) {
            console.error("Error deleting  profile:", err);
        }
    }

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
        <div className="flex h-screen overflow-hidden">
            {/* Coluna 1 — sidebar */}
            <Sidebar />

            {/* Área principal */}
            <div className="flex-1 flex overflow-hidden relative">
                {/* Fundo */}
                <div
                    className="absolute inset-0 bg-no-repeat pointer-events-none"
                    style={{
                        backgroundImage: "url('/images/nomadmatch_logo.png')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        filter: "saturate(1.1) contrast(1.05)",
                        zIndex: 0,
                    }}
                />

                {/* CONTEÚDO REAL DA PÁGINA */}
                <div className="flex-1 flex overflow-hidden z-10 w-full h-full">
                    {/* Foto — elemento dominante (dinâmico) */}
                    <div className="w-1/2 p-6 shrink-0">
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_8px_32px_0_rgb(0_0_0/0.10)]">
                            <img
                                src={profileImage}
                                alt={user?.nome || "Profile"}
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6">
                                <p className="text-white text-2xl font-bold">
                                    {user?.nome || "Nomad"}
                                </p>
                                <p className="text-primary text-sm font-medium">
                                    ✦ Digital Nomad
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Info — Coluna Direita (AGORA COM BLUR EM TODA A LARGURA E ALTURA) */}
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 bg-surface/30 backdrop-blur-md border-l border-white/10">
                        {/* Card — estado atual */}
                        <Card
                            padding="sm"
                            className="flex flex-col gap-3 bg-surface/60 backdrop-blur-sm border border-white/10"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-muted text-sm">
                                    📍 Passing Through
                                </span>
                                <Badge variant="success">Active</Badge>
                            </div>
                            <div>
                                <p className="text-text font-semibold">
                                    {user?.localizacao || "Location not set"}
                                </p>
                                <p className="text-muted text-sm">
                                    {user?.tempoEstadia
                                        ? `${user.tempoEstadia} days remaining`
                                        : "Duration not set"}
                                </p>
                            </div>
                            <div className="w-full bg-bg/50 rounded-full h-1.5">
                                <div className="bg-gradient-to-r from-primary to-secondary h-1.5 rounded-full w-[60%]" />
                            </div>
                        </Card>

                        {/* Card — interesses (hobbies dinâmicos) */}
                        {hobbiesList.length > 0 && (
                            <Card
                                padding="sm"
                                className="flex flex-col gap-3 bg-surface/60 backdrop-blur-sm border border-white/10"
                            >
                                <p className="text-muted text-xs font-semibold uppercase tracking-widest">
                                    Interests
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {hobbiesList.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-bg/70 text-text text-sm px-3 py-1.5 rounded-full border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        )}

                        {/* Card — sobre mim (dinâmico) */}
                        <Card
                            padding="sm"
                            className="flex flex-col gap-3 bg-surface/60 backdrop-blur-sm border border-white/10"
                        >
                            <p className="text-primary text-xs font-semibold uppercase tracking-widest">
                                About Me
                            </p>
                            <p className="text-text/80 text-sm leading-relaxed">
                                {user?.descricao ||
                                    "No description provided yet."}
                            </p>
                        </Card>

                        <form onSubmit={handleDelete}>
                            <Button
                                type="submit"
                                variant="danger"
                                fullWidth
                                className="mt-auto"
                            >
                                Delete Profile
                            </Button>
                        </form>

                        <Button
                            variant="primary"
                            fullWidth
                            onClick={() => navigate("/editprofile")}
                            className="mt-auto"
                        >
                            Edit Profile
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

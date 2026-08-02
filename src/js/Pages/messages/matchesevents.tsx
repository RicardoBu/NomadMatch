import React, { useState, useEffect } from "react";
import Sidebar from "@/Pages/discover/sidebar";
import { Card, Badge, Button } from "@/Components/ui";

// ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ────────
// import { usePage, Link } from '@inertiajs/react';

// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
import { Link } from "react-router-dom";
import api from "@/api";

// ─── Tipos ───────────────────────────────────────────────────────────────────

// type UltimaMensagem = {
//     conteudo: string;
//     created_at: string;
//     lida: boolean;
//     remetente_id: number;
// };

type MatchData = {
    id: number;
    outro_id: number;
    outro_nome: string;
    outro_foto: string | null;
    outro_localizacao: string | null;
    ultima_mensagem: string | null;
};

// meetups continuam como exemplo até haver tabela de eventos na BD
const meetups = [
    {
        id: 1,
        title: "Digital Nomad Rooftop Mixer",
        location: "Sky Bar, Berlin",
        badge: "TONIGHT",
        photo: "/images/rooftop.jpg",
        attendees: [
            "https://i.pravatar.cc/32?img=11",
            "https://i.pravatar.cc/32?img=22",
        ],
        extra: 12,
    },
    {
        id: 2,
        title: "Sunrise Yoga & Coffee",
        location: "Spree River Park",
        badge: "TOMORROW",
        photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
        attendees: ["https://i.pravatar.cc/32?img=33"],
        extra: 8,
    },
];

const FOTO_PLACEHOLDER = "https://i.pravatar.cc/300?img=1";

// ─── Componente ───────────────────────────────────────────────────────────────

export default function MatchesEvents() {
    // ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ──
    // const { props } = usePage<{ matches: MatchData[] }>();
    // const matches = props.matches;
    // const userId = usePage<{ utilizador_id: number }>().props.utilizador_id;

    // ─── Spring Boot (ativo) ──────────────────────────────────────────────────
    // Endpoint esperado: GET /api/matches
    // Resposta: { matches: MatchData[], utilizador_id: number }
    const [matches, setMatches] = useState<MatchData[]>([]);
    const [userId, setUserId] = useState<number | null>(null);

    useEffect(() => {
        api.get("/matches")
            .then((res) => {
                // Se res.data.matches for nulo/undefined, usa um array vazio []
                setMatches(res.data.matches || []);
                if (res.data.matches.length === 0) {
                    console.log("Não há matches disponíveis.");
                }
                setUserId(res.data.utilizador_id || null);
            })
            .catch((err) => {
                console.error("Erro ao procurar matches:", err);
                setMatches([]); // Garante que não fica undefined no erro
            });
    }, []);

    return (
        <div
            className="flex h-screen overflow-hidden bg-bg"
            style={{
                backgroundImage: "url('/images/nomadmatch_logo.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                opacity: 1,
                filter: "saturate(1.1) contrast(1.05)",
            }}
        >
            <Sidebar />

            {/* Coluna 2 — matches e mensagens */}
            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
                {/* New Matches */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-text text-2xl font-bold">
                            New Matches
                        </h2>
                        <a
                            href="#"
                            className="px-3 py-1 rounded-full bg-white/20 border border-white/30 text-sm font-medium text-primary hover:bg-white/40"
                        >
                            View All
                        </a>
                    </div>

                    {matches.length === 0 ? (
                        <p className=" text-sm">No matches yet.</p>
                    ) : (
                        <div className="flex gap-4">
                            {matches.map((match) => (
                                <div
                                    key={match.id}
                                    className="relative w-56 h-72 rounded-2xl overflow-hidden shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_4px_16px_0_rgb(0_0_0/0.06)] shrink-0 cursor-pointer"
                                >
                                    <img
                                        src={
                                            match.outro_foto ?? FOTO_PLACEHOLDER
                                        }
                                        alt={match.outro_nome}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <p className="text-white font-bold text-lg">
                                            {match.outro_nome}
                                        </p>
                                        {match.outro_localizacao && (
                                            <p className="text-white/70 text-sm">
                                                {match.outro_localizacao}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Messages */}
                <section>
                    {/* <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-text text-2xl font-bold">Messages</h2>
                        {matches.filter(m => m.ultima_mensagem  !== userId).length > 0 && (
                            <Badge variant="secondary">
                                {matches.filter(m => m.ultima_mensagem  !== userId).length} New
                            </Badge>
                        )}
                    </div> */}

                    {matches.length === 0 ? (
                        <p className=" text-sm">Sem mensagens ainda.</p>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {matches.map((msg) => {
                                console.log(msg);
                                const naoLida = msg.ultima_mensagem !== userId;

                                return (
                                    // Laravel / Inertia usava: <Link href={`/chat/${msg.id}`}>
                                    // React Router usa "to" em vez de "href"
                                    <Link
                                        key={msg.id}
                                        to={`/chat/${msg.id}`}
                                        className={`flex items-center gap-4 p-4 rounded-2xl transition-colors ${
                                            naoLida
                                                ? "bg-surface border border-primary/30 shadow-[0_1px_4px_0_rgb(0_0_0/0.06)]"
                                                : "bg-surface hover:bg-bg shadow-[0_1px_4px_0_rgb(0_0_0/0.04)]"
                                        }`}
                                    >
                                        <div className="relative shrink-0">
                                            <img
                                                src={
                                                    msg.outro_foto ??
                                                    FOTO_PLACEHOLDER
                                                }
                                                alt={msg.outro_nome}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            {naoLida && (
                                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-surface" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-0.5">
                                                <p
                                                    className={`text-sm font-semibold ${naoLida ? "text-text" : "text-text/80"}`}
                                                >
                                                    {msg.outro_nome}
                                                </p>
                                                {/* {msg.ultima_mensagem && (
                                                    <p className="text-muted text-xs shrink-0">
                                                        {msg.ultima_mensagem.created_at}
                                                    </p>
                                                )} */}
                                            </div>
                                            <p className="text-muted text-sm truncate">
                                                {msg.ultima_mensagem ??
                                                    "Start a conversation..."}
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>

            {/* Coluna 3 — meetups */}
            <div className="relative z-10 w-80 shrink-0 overflow-y-auto p-6 flex flex-col gap-5 bg-surface/30 backdrop-blur-md border-l border-muted/15 shadow-[-2px_0_12px_0_rgb(0_0_0/0.04)]">
                <div className="flex items-center justify-between">
                    <h2 className="text-text text-2xl font-bold">
                        Local Meetups
                    </h2>
                    <a
                        href="/events"
                        className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold text-primary tracking-wide hover:bg-primary/30"
                    >
                        Explore
                    </a>
                </div>

                {meetups.map((meetup) => (
                    <Card
                        key={meetup.id}
                        padding="none"
                        className="overflow-hidden"
                    >
                        <div className="relative h-36">
                            <img
                                src={meetup.photo}
                                alt={meetup.title}
                                className="w-full h-full object-cover"
                            />
                            <Badge
                                variant="primary"
                                className="absolute top-3 left-3"
                            >
                                {meetup.badge}
                            </Badge>
                        </div>

                        <div className="p-4 flex flex-col gap-3">
                            <div>
                                <p className="text-text font-semibold text-sm">
                                    {meetup.title}
                                </p>
                                <p className="text-muted text-xs mt-0.5">
                                    📍 {meetup.location}
                                </p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    {meetup.attendees.map((photo, i) => (
                                        <img
                                            key={i}
                                            src={photo}
                                            className="w-7 h-7 rounded-full border-2 border-surface object-cover"
                                            style={{
                                                marginLeft:
                                                    i === 0 ? 0 : "-6px",
                                            }}
                                        />
                                    ))}
                                    <div
                                        className="w-7 h-7 rounded-full bg-bg border-2 border-surface flex items-center justify-center text-muted text-xs"
                                        style={{ marginLeft: "-6px" }}
                                    >
                                        +{meetup.extra}
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    Join
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}

                <Button variant="primary" fullWidth>
                    ⊕ Host a Meetup
                </Button>
            </div>
        </div>
    );
}

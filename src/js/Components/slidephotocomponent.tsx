import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Heart, XClose } from "@untitledui/icons";
import api from "@/api";

type CardData = {
    id: number;
    name: string;
    age: number;
    location: string;
    photo: string;
};

// ─── Card individual ──────────────────────────────────────────────────────────

type SwipeCardProps = {
    card: CardData;
    onSwipe: (direction: "left" | "right") => void;
     onDetails: () => void;
};

function SwipeCard({ card, onSwipe, onDetails }: SwipeCardProps) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-15, 15]);
    const likeOpacity = useTransform(x, [20, 100], [0, 1]);
    const nopeOpacity = useTransform(x, [-100, -20], [1, 0]);

    function handleDragEnd() {
        const currentX = x.get();
        if (currentX > 100) onSwipe("right");
        if (currentX < -100) onSwipe("left");
    }

    return (
        <motion.div
            style={{ x, rotate }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={handleDragEnd}
            whileDrag={{ scale: 1.05 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="
absolute inset-0     // ocupa todo o pai
rounded-2xl          // cantos arredondados
shadow-xl            // sombra
cursor-grab          // cursor ao arrastar
active:cursor-grabbing // cursor durante drag
select-none          // impede seleção
"
        >
            <img
                src={card.photo}
                alt={card.name}
                className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute bottom-24 left-5 text-white">
    <p className="text-2xl font-bold">
        {card.name}, {card.age}
    </p>

    <p className="text-sm text-white/70">
        {card.location}
    </p>
</div>

<motion.div
    style={{ opacity: likeOpacity }}
    className="absolute top-8 left-6 border-4 border-success text-success font-bold text-2xl px-3 py-1 rounded-lg -rotate-12"
>
    LIKE
</motion.div>

<motion.div
    style={{ opacity: nopeOpacity }}
    className="absolute top-8 right-6 border-4 border-error text-error font-bold text-2xl px-3 py-1 rounded-lg rotate-12"
>
    NOPE
</motion.div>

<div className="absolute bottom-6 left-0 right-0 flex justify-center gap-5">

    <button
        onClick={() => onSwipe("left")}
        className="flex items-center justify-center size-14 rounded-full bg-surface shadow-lg hover:bg-error/10 transition-colors"
    >
        <XClose className="size-6 text-error" />
    </button>

    <button
        onClick={onDetails}
        className="flex items-center justify-center size-12 rounded-full bg-surface shadow-lg font-bold text-text hover:bg-primary/10 transition-colors"
    >
        i
    </button>

    <button
        onClick={() => onSwipe("right")}
        className="flex items-center justify-center size-14 rounded-full bg-secondary shadow-lg hover:opacity-90 transition-opacity"
    >
        <Heart className="size-6 text-white" />
    </button>

</div>
        </motion.div>
    );
}

// ─── Modal de match ───────────────────────────────────────────────────────────

function MatchModal({
    perfil,
    onClose,
}: {
    perfil: CardData;
    onClose: () => void;
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-surface rounded-3xl p-8 flex flex-col items-center gap-5 shadow-2xl max-w-sm w-full mx-4"
            >
                <div className="flex items-center justify-center">
                    <img
                        src="https://i.pravatar.cc/80?img=11"
                        className="w-20 h-20 rounded-full border-4 border-surface object-cover"
                    />
                    <img
                        src={perfil.photo}
                        className="w-20 h-20 rounded-full border-4 border-surface object-cover -ml-4"
                    />
                </div>

                <div className="text-center">
                    <p className="text-2xl font-bold text-text">
                        É um Match! 🎉
                    </p>
                    <p className="text-muted text-sm mt-1">
                        Tu e {perfil.name} gostaram um do outro.
                    </p>
                </div>

                <div className="flex flex-col gap-2 w-full">
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-opacity"
                    >
                        Enviar mensagem
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-full text-muted text-sm hover:text-text transition-colors"
                    >
                        Continuar a explorar
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

// ─── Stack de cards ───────────────────────────────────────────────────────────

export default function SlidePhotoComponent() {
    const [cards, setCards] = useState<CardData[]>([]);
    const [loading, setLoading] = useState(true);
    const [matchPerfil, setMatchPerfil] = useState<CardData | null>(null);

    useEffect(() => {
        async function carregarPerfis() {
            try {
                const res = await api.get("/utilizadores");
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
                            user.fotos && user.fotos.length > 0
                                ? user.fotos[0]
                                : "https://i.pravatar.cc/400?img=32",
                    }),
                );

                setCards(perfisMapeados);
            } catch (error) {
                console.error("Erro ao carregar perfis:", error);
            } finally {
                setLoading(false);
            }
        }
        carregarPerfis();
    }, []);

    async function handleSwipe(direction: "left" | "right") {
        const cardAtual = cards[0];
        if (!cardAtual) return;

        // 1. Remove imediatamente o card da pilha visual
        setCards((prev) => prev.slice(1));

        const meuId = localStorage.getItem("utilizador_id");

        try {
            // 2. Define dinamicamente se é LIKE ou NOPE
            const tipoInteracao = direction === "right" ? "LIKE" : "NOPE";

            // 3. Envia o pedido unificado para o endpoint do Spring Boot
            const res = await api.post("/interacao", {
                utilizador_a_id: meuId ? parseInt(meuId) : null,
                utilizador_b_id: cardAtual.id,
                tipo: tipoInteracao,
            });

            // 4. Se foi LIKE e deu match mútuo no backend, abre o modal
            if (direction === "right" && res.data && res.data.match) {
                setMatchPerfil(cardAtual);
            }
        } catch (error) {
            console.error("Erro ao registar a interacao:", error);
        }
    }

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-6">
                <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-text">Loading...</h2>
                    <p className="text-muted mt-2 text-lg">
                        Looking for the best profiles
                    </p>
                </div>
            </div>
        );
    }

    if (cards.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center w-full h-full gap-6 p-8">
                {/* Sem mais perfis */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-4 w-full max-w-md p-8 rounded-3xl bg-surface/80 border border-muted/20 shadow-lg text-center"
                >
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                        <span className="text-2xl">✨</span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wide">
                        Descoberta concluída
                    </span>

                    <h3 className="text-xl font-bold text-text">
                        Sem mais perfis por agora
                    </h3>

                    <p className="text-muted">
                        Volta mais tarde para descobrir novas pessoas.
                    </p>
                </motion.div>

                {/* Premium */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full max-w-md"
                >
                    <div className="rounded-3xl bg-gradient-to-br from-[#1f1b2e] via-[#3a2858] to-[#d4af37] p-px">
                        <div className="flex flex-col items-center gap-5 rounded-3xl bg-surface p-8 text-center">
                            <span className="px-4 py-1 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 text-xs font-bold uppercase tracking-widest text-black">
                                ★ Premium
                            </span>

                            <h3 className="text-2xl font-bold text-text">
                                Continua a descobrir pessoas
                            </h3>

                            <p className="text-muted">
                                Desbloqueia{" "}
                                <span className="font-semibold text-yellow-400">
                                    likes ilimitados
                                </span>
                                , vê quem gostou de ti e ganha prioridade nas
                                recomendações.
                            </p>

                            <div className="w-full space-y-2 text-left text-sm text-text/90">
                                <p>✓ Likes ilimitados</p>
                                <p>✓ Vê quem gostou de ti</p>
                                <p>✓ Destaque do teu perfil</p>
                            </div>

                            <button className="w-full rounded-2xl bg-gradient-to-r from-yellow-300 to-amber-500 py-4 font-bold text-black transition hover:scale-105">
                                Tornar-me Premium ✨
                            </button>

                            <p className="text-xs text-muted">
                                Experimenta Premium e encontra mais pessoas.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <>
            <div className="flex flex-col h-full p-6">
                <div className="relative flex-1 w-full">
                    {cards.map((card, index) =>
                        index === 0 ? (
                            <SwipeCard
                                key={card.id}
                                card={card}
                                onSwipe={handleSwipe}
                                onDetails={() => {
        // navegar para a página de detalhes
        console.log(card.id);
    }}
                            />
                        ) : (
                            <div
                                key={card.id}
                                className="absolute w-full h-full rounded-2xl overflow-hidden shadow-md"
                                style={{
                                    transform: `scale(${1 - index * 0.04}) translateY(${index * 10}px)`,
                                    zIndex: -index,
                                }}
                            >
                                <img
                                    src={card.photo}
                                    alt={card.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ),
                    )}
                </div>

                <div className="flex items-center justify-center gap-6">
                    <button
                        onClick={() => handleSwipe("left")}
                        className="w-14 h-14 rounded-full bg-surface shadow-md flex items-center justify-center hover:bg-error/10 transition-colors"
                    >
                        <XClose className="w-6 h-6 text-error" />
                    </button>
                    <button
                        onClick={() => handleSwipe("right")}
                        className="w-14 h-14 rounded-full bg-secondary shadow-md flex items-center justify-center hover:opacity-90 transition-colors"
                    >
                        <Heart className="w-6 h-6 text-white" />
                    </button>
                </div>
            </div>

            {matchPerfil && (
                <MatchModal
                    perfil={matchPerfil}
                    onClose={() => setMatchPerfil(null)}
                />
            )}
        </>
    );
}

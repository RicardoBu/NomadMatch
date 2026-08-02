import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

import api from "@/api";
import  { SwipeCard } from "@/Components/swipecard";
import { MatchModal } from "@/Components/matchmodal";



type CardData = {
  id: number;
  name: string;
  age: number;
  location: string;
  photo: string;
};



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
          (user: any) => user.id !== (meuId ? parseInt(meuId) : null)
        );

        const perfisMapeados: CardData[] = utilizadoresFiltrados.map((user: any) => ({
          id: user.id,
          name: user.nome,
          age: user.age || 25,
          location: user.localizacao,
          photo: user.fotos?.length > 0 ? user.fotos[0] : "https://i.pravatar.cc/400?img=32",
        }));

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

    setCards((prev) => prev.slice(1));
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

  // Ecrã de Loading Simplificado
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        {/* Spinner animado: animate-spin e border-t-primary criam o efeito de rotação */}
        <div className="size-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <h2 className="text-xl font-bold text-text">A carregar perfis...</h2>
      </div>
    );
  }

  // Ecrã quando acabam os cards
  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full gap-6 p-6 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-3 w-full p-6 rounded-3xl bg-surface/80 border border-muted/20 shadow-lg text-center"
        >
          <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-xl">✨</div>
          <h3 className="text-lg font-bold text-text">Sem mais perfis por agora</h3>
          <p className="text-muted text-sm">Volta mais tarde para descobrir novas pessoas.</p>
        </motion.div>

        {/* Card Premium com Borda em Gradiente (usando p-px no div exterior) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="w-full rounded-3xl bg-gradient-to-br from-[#1f1b2e] via-[#3a2858] to-[#d4af37] p-px"
        >
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-surface p-6 text-center">
            <span className="px-3 py-1 rounded-full bg-amber-400 text-[10px] font-bold uppercase tracking-widest text-black">
              ★ Premium
            </span>
            <h3 className="text-xl font-bold text-text">Likes ilimitados</h3>
            <p className="text-muted text-xs">Vê quem gostou de ti e obtém prioridade no algoritmo.</p>
            <button className="w-full rounded-xl bg-gradient-to-r from-yellow-300 to-amber-500 py-3 font-bold text-black hover:opacity-95 transition-opacity">
              Tornar-me Premium ✨
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {/* 
        Container Principal do Card Stack:
        - relative: Define o contexto de posicionamento absoluto para os cards no seu interior
        - max-w-lg: Limita a largura a ~600px (tamanho ideal de telemóvel)
        - max-h-[750px]: Garante uma altura máxima equilibrada
        - my-auto mx-auto: Centraliza o container tanto na vertical como na horizontal
      */}
      <div className="relative w-full max-w-lg h-full max-h-[750px] my-auto mx-auto p-4 flex flex-col justify-center">
        <div className="relative w-full h-full">
          {cards.map((card, index) =>
            index === 0 ? (
              <SwipeCard
                key={card.id}
                card={card}
                onSwipe={handleSwipe}
                onDetails={() => console.log(card.id)}
              />
            ) : (
              /* Cards de Fundo (Stack Effect): Usam absolute inset-0 para alinhar perfeitamente com o primeiro card */
              <div
                key={card.id}
                className="absolute inset-0 rounded-2xl overflow-hidden shadow-md"
                style={{
                  transform: `scale(${1 - index * 0.04}) translateY(${index * 10}px)`,
                  zIndex: -index,
                }}
              >
                <img src={card.photo} alt={card.name} className="w-full h-full object-cover" />
              </div>
            )
          )}
        </div>
      </div>

      {matchPerfil && (
        <MatchModal perfil={matchPerfil} onClose={() => setMatchPerfil(null)} />
      )}
    </>
  );
}
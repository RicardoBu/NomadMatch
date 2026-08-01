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

// ─── Card Individual ──────────────────────────────────────────────────────────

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
      /* 
        Tailwind Classes Explicadas:
        - absolute inset-0: Fixa o card a ocupar 100% da área do pai (top:0, right:0, bottom:0, left:0)
        - rounded-2xl: Arredonda os cantos do card (16px)
        - shadow-xl: Aplica uma sombra pronunciada no card para sobressair da página
        - cursor-grab / active:cursor-grabbing: Muda o cursor do rato para "mão aberta" e "mão fechada" ao arrastar
        - select-none: Evita que o texto ou imagem fiquem selecionados (a azul) enquanto arrastas o card
        - overflow-hidden: Garante que a imagem/conteúdo interior respeite os cantos arredondados (rounded-2xl)
      */
      className="absolute inset-0 rounded-2xl shadow-xl cursor-grab active:cursor-grabbing select-none overflow-hidden"
    >
      {/* 
        - w-full h-full: Ocupa toda a largura e altura do card
        - object-cover: Preenche a imagem sem a distorcer/esticar (corta o excesso)
        - pointer-events-none: Impede que o browser tente "arrastar a imagem nativa", permitindo que o Framer Motion assuma o drag
      */}
      <img
        src={card.photo}
        alt={card.name}
        className="w-full h-full object-cover pointer-events-none"
      />
      
      {/* 
        Gradiente de leitura: 
        - bg-gradient-to-t: Gradiente no sentido de baixo para cima (to-top)
        - from-black/80: Começa com preto a 80% de opacidade na base
        - via-transparent to-transparent: Suaviza para transparente a meio e no topo (facilita ler o nome do utilizador)
      */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* 
        Informação do perfil:
        - bottom-24 left-5: Posiciona a info perto da base, acima da barra de botões
        - text-white / text-white/80: Cores do texto com a opacidade certa para hierarquia visual
      */}
      <div className="absolute bottom-24 left-5 text-white">
        <p className="text-2xl font-bold">{card.name}, {card.age}</p>
        <p className="text-sm text-white/80">{card.location}</p>
      </div>

      {/* 
        Badge de "LIKE":
        - top-8 left-6: Posiciona no canto superior esquerdo
        - border-4 border-success: Moldura grossa verde
        - -rotate-12: Inclina o badge a -12 graus para o efeito tinder
      */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-8 left-6 border-4 border-success text-success font-bold text-2xl px-3 py-1 rounded-lg -rotate-12"
      >
        LIKE
      </motion.div>

      {/* Badge de "NOPE": idêntico ao LIKE mas à direita com rotação positiva */}
      <motion.div
        style={{ opacity: nopeOpacity }}
        className="absolute top-8 right-6 border-4 border-error text-error font-bold text-2xl px-3 py-1 rounded-lg rotate-12"
      >
        NOPE
      </motion.div>

      {/* 
        Barra de Ações (Botões):
        - absolute bottom-6 inset-x-0: Alinha horizontalmente no fundo do card
        - flex justify-center items-center gap-4: Centraliza os botões e aplica 16px (gap-4) de espaço entre eles
      */}
      <div className="absolute bottom-6 inset-x-0 flex justify-center items-center gap-4">
        {/* size-14 = w-14 h-14 (56px), rounded-full = círculo perfeito */}
        <button
          onClick={() => onSwipe("left")}
          className="size-14 rounded-full bg-surface shadow-lg flex items-center justify-center hover:bg-error/10 transition-colors"
        >
          <XClose className="size-6 text-error" />
        </button>

        {/* size-10 = botão mais pequeno no meio para o "info" */}
        <button
          onClick={onDetails}
          className="size-10 rounded-full bg-surface shadow-lg font-bold text-text flex items-center justify-center hover:bg-primary/10 transition-colors"
        >
          i
        </button>

        <button
          onClick={() => onSwipe("right")}
          className="size-14 rounded-full bg-secondary shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          <Heart className="size-6 text-white" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Modal de Match ───────────────────────────────────────────────────────────

function MatchModal({ perfil, onClose }: { perfil: CardData; onClose: () => void }) {
  return (
    /* 
      - fixed inset-0 z-50: Cobre o ecrã inteiro por cima de toda a interface
      - backdrop-blur-sm: Aplica um desfoque suave (blur) ao fundo atrás do modal
    */
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-surface rounded-3xl p-8 flex flex-col items-center gap-5 shadow-2xl max-w-sm w-full"
      >
        {/* Avatares Sobrepostos: -ml-4 força a segunda imagem a ficar sobreposta à primeira */}
        <div className="flex items-center justify-center">
          <img
            src="https://i.pravatar.cc/80?img=11"
            className="size-20 rounded-full border-4 border-surface object-cover"
          />
          <img
            src={perfil.photo}
            className="size-20 rounded-full border-4 border-surface object-cover -ml-4"
          />
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold text-text">É um Match! 🎉</p>
          <p className="text-muted text-sm mt-1">Tu e {perfil.name} gostaram um do outro.</p>
        </div>

        <div className="flex flex-col gap-2 w-full">
          {/* bg-gradient-to-r: Botão principal com gradiente colorido */}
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

// ─── Stack Principal ──────────────────────────────────────────────────────────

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
        - max-w-sm: Limita a largura a ~380px (tamanho ideal de telemóvel)
        - max-h-[600px]: Garante uma altura máxima equilibrada
        - my-auto mx-auto: Centraliza o container tanto na vertical como na horizontal
      */}
      <div className="relative w-full max-w-sm h-full max-h-[600px] my-auto mx-auto p-4 flex flex-col justify-center">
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
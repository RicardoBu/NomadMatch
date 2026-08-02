import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Heart, XClose } from "@untitledui/icons";
import { useNavigate } from "react-router-dom";


type CardData = {
  id: number;
  name: string;
  age: number;
  location: string;
  photo: string;
};

type SwipeCardProps = {
  card: CardData;
  onSwipe: (direction: "left" | "right") => void;
  onDetails: () => void;
};

export function SwipeCard({ card, onSwipe, onDetails }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, -20], [1, 0]);

  const navigate = useNavigate();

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
          // onClick={onDetails}
          className="size-10 rounded-full bg-surface shadow-lg font-bold text-text flex items-center justify-center hover:bg-primary/10 transition-colors"
          onClick={(e) => {
    e.stopPropagation(); // Impede que o drag do Framer Motion interfira com o clique
    if (onDetails) {
      onDetails(); // Se preferires passar a função por prop
    } else {
      navigate(`/profile/${card.id}`);
    }
  }}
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
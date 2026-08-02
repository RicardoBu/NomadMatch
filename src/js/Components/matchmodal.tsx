import React from "react";
import { motion } from "framer-motion";

type CardData = {
  id: number;
  name: string;
  age: number;
  location: string;
  photo: string;
};

export function MatchModal({ perfil, onClose }: { perfil: CardData; onClose: () => void }) {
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
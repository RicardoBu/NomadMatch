import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Cada card tem uma foto, nome, idade e localização
type CardData = {
    id: number;
    name: string;
    age: number;
    location: string;
    photo: string;
};

// Cards de exemplo — substitui pelos teus dados reais
const initialCards: CardData[] = [
    { id: 1, name: 'Lara',  age: 26, location: 'Lisbon, PT',     photo: 'https://i.pravatar.cc/400?img=47' },
    { id: 2, name: 'Sofia', age: 29, location: 'Barcelona, ES',  photo: 'https://i.pravatar.cc/400?img=45' },
    { id: 3, name: 'Mia',   age: 24, location: 'Porto, PT',      photo: 'https://i.pravatar.cc/400?img=44' },
];

// ─── Card individual ────────────────────────────────────────────────────────

type SwipeCardProps = {
    card: CardData;
    onSwipe: (direction: 'left' | 'right') => void;
};

function SwipeCard({ card, onSwipe }: SwipeCardProps) {
    // x acompanha a posição horizontal do drag em tempo real
    const x = useMotionValue(0);

    // Roda ligeiramente conforme o drag (máx ±15°)
    const rotate = useTransform(x, [-200, 200], [-15, 15]);

    // Muda a opacidade dos indicadores LIKE / NOPE conforme o drag
    const likeOpacity  = useTransform(x, [20, 100],  [0, 1]);
    const nopeOpacity  = useTransform(x, [-100, -20], [1, 0]);

    function handleDragEnd() {
        const currentX = x.get();

        if (currentX > 100)  onSwipe('right'); // arrastou para a direita → like
        if (currentX < -100) onSwipe('left');  // arrastou para a esquerda → nope
        // se não passou o limite, o card volta ao centro automaticamente
    }

    return (
        
        <motion.div
            style={{ x, rotate }}
            drag="x"                      // só arrasta na horizontal
            dragConstraints={{ left: 0, right: 0 }} // sem limites rígidos
            dragElastic={0.8}             // elasticidade ao arrastar
            onDragEnd={handleDragEnd}
            whileDrag={{ scale: 1.05 }}   // cresce ligeiramente ao segurar
            animate={{ x: 0 }}            // volta ao centro se soltar sem passar o limite
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="absolute w-full h-full rounded-2xl overflow-hidden shadow-xl cursor-grab active:cursor-grabbing select-none"
        >
            {/* Foto de fundo */}
            <img
                src={card.photo}
                alt={card.name}
                className="w-full h-full object-cover pointer-events-none"
            />

            {/* Gradiente escuro na parte inferior */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Informação da pessoa */}
            <div className="absolute bottom-6 left-5 text-white">
                <p className="text-2xl font-bold">{card.name}, {card.age}</p>
                <p className="text-sm text-gray-300">{card.location}</p>
            </div>

            {/* Indicador LIKE (aparece ao arrastar para a direita) */}
            <motion.div
                style={{ opacity: likeOpacity }}
                className="absolute top-8 left-6 border-4 border-green-400 text-green-400 font-bold text-2xl px-3 py-1 rounded-lg rotate-[-20deg]"
            >
                LIKE
            </motion.div>

            {/* Indicador NOPE (aparece ao arrastar para a esquerda) */}
            <motion.div
                style={{ opacity: nopeOpacity }}
                className="absolute top-8 right-6 border-4 border-red-400 text-red-400 font-bold text-2xl px-3 py-1 rounded-lg rotate-[20deg]"
            >
                NOPE
            </motion.div>
        </motion.div>
    );
}

// ─── Stack de cards ─────────────────────────────────────────────────────────

export default function SlidePhotoComponent() {
    const [cards, setCards] = useState(initialCards);

    // Remove o primeiro card da lista (o que está no topo)
    function handleSwipe(direction: 'left' | 'right') {
        console.log(`Swiped ${direction}: ${cards[0].name}`);
        setCards(prev => prev.slice(1));
    }

    if (cards.length === 0) {
        return (
            <div className="flex items-center justify-center w-full h-full text-gray-400">
                Sem mais perfis por agora
            </div>
        );
    }

    return (

        // Container com posição relativa para os cards se sobreporem
        <>
        
        <div className="relative w-80 h-[480px]">
            {cards.map((card, index) => (
                index === 0
                    // Só o card do topo (index 0) é arrastável
                    ? <SwipeCard key={card.id} card={card} onSwipe={handleSwipe} />
                    // Os cards de baixo ficam estáticos, ligeiramente mais pequenos
                    : (
                        <div
                            key={card.id}
                            className="absolute w-full h-full rounded-2xl overflow-hidden shadow-md"
                            style={{
                                transform: `scale(${1 - index * 0.04}) translateY(${index * 10}px)`,
                                zIndex: -index,
                            }}
                        >
                            <img src={card.photo} alt={card.name} className="w-full h-full object-cover" />
                        </div>
                    )
            ))}
        </div>
        </>
    );
}

import React, { useState, useRef, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Sidebar from "@/Pages/discover/sidebar";
import api from "@/api";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

type Mensagem = {
    id: number;
    conteudo: string;
    remetente_id: number;
    created_at: string;
    lida: boolean;
};

type Outro = {
    id: number;
    nome: string;
    foto: string | null;
    localizacao: string | null;
};

const FOTO_PLACEHOLDER = "https://i.pravatar.cc/80?img=1";

export default function Chat() {
    const { matchId } = useParams<{ matchId: string }>();
    const [outro, setOutro] = useState<Outro | null>(null);
    const [utilizador_id, setUtilizadorId] = useState<number | null>(null);
    const [mensagens, setMensagens] = useState<Mensagem[]>([]);
    
    const [texto, setTexto] = useState("");
    const [enviando, setEnviando] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    const navigate = useNavigate();

    // Carregar mensagens iniciais
    useEffect(() => {
        if (!matchId) return;
        api.get(`/mensagens/match/${matchId}`).then((res) => {
            setOutro(res.data.outro);
            setUtilizadorId(res.data.utilizador_id);
            setMensagens(res.data.mensagens);
        });
    }, [matchId]);

    // Scroll Automático
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [mensagens]);

    // Conexão WebSocket STOMP
    useEffect(() => {
        if (!matchId || utilizador_id === null) return;

        const client = new Client({
            webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
            onConnect: () => {
                client.subscribe(`/topic/chat.${matchId}`, (frame) => {
                    const nova: Mensagem = JSON.parse(frame.body);
                    if (nova.remetente_id !== utilizador_id) {
                        setMensagens((prev) => [...prev, nova]);
                    }
                });
            },
        });

        client.activate();

        return () => {
            client.deactivate();
        };
    }, [matchId, utilizador_id]);

    // Envio de Mensagem por API
    async function enviarMensagem(e: React.FormEvent) {
        e.preventDefault();
        if (!texto.trim() || enviando) return;

        setEnviando(true);
        try {
            const res = await api.post("/mensagens", {
                matchId: Number(matchId),
                conteudo: texto.trim(),
                remetente_id: utilizador_id,
            });

            setMensagens((prev) => [...prev, res.data]);
            setTexto("");
        } finally {
            setEnviando(false);
        }
    }

    if (!outro) {
        return (
            <div className="flex h-screen overflow-hidden bg-[#FAF8F5]">
                <Sidebar />
                <div className="flex-1 flex items-center justify-center font-serif italic text-stone-400">
                    Unrolling your parchment...
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-[#E2DFD8]">
            

            {/* Contentor Principal do Chat */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
                
                {/* Cabeçalho superior (Fora do papel) */}
                <div className="w-full max-w-2xl flex items-center justify-between mb-4 px-2">
                    <Link
                        to="/matches"
                        className="flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-widest text-stone-600 hover:text-stone-900 transition-colors"
                    >
                        <span>←</span> Back to Archive
                    </Link>

                    <div className="flex items-center gap-3 text-left">
                        <img
                            src={outro.foto ?? FOTO_PLACEHOLDER}
                            alt={outro.nome}
                            className="w-9 h-9 rounded-lg object-cover border border-stone-400/40 shadow-sm  "
                            onMouseEnter= {(e) => (e.currentTarget.style.cursor = "pointer")}
                            onClick={() => navigate(`/profile/${outro.id}`, { state: {matchId}})}
                        />
                        <div>
                            <h2 className="font-serif text-base text-stone-800 font-normal leading-none">{outro.nome}</h2>
                            {outro.localizacao && (
                                <span className="text-[9px] font-sans uppercase tracking-widest text-stone-500 block mt-1">
                                    {outro.localizacao}
                                </span>
                            )}
                        </div>
                    </div>
                    
                    {/* Truque invisível para balancear flex layout */}
                    <div className="w-24 hidden sm:block"></div>
                </div>

                {/* FOLHA DE PAPEL DE CARTA DIÁRIO */}
                <div className="relative w-full max-w-2xl bg-[#FAF8F5] p-6 sm:p-10 shadow-2xl border border-stone-300/60 rounded-sm flex flex-col justify-between h-[80vh] min-h-[480px]">
                    
                    {/* Pedaço de fita-cola vintage no topo */}
                    <div className="absolute -top-2.5 left-12 w-14 h-5 bg-amber-100/30 backdrop-blur-[0.5px] border border-stone-300/30 -rotate-2 shadow-xs pointer-events-none" />

                    {/* Zona de Diálogo com Linhas Fluidas */}
                    <div className="flex-1 overflow-y-auto pr-2 space-y-6 scrollbar-thin">
                        {mensagens.length === 0 ? (
                            <p className="font-serif italic text-stone-400 text-center pt-12">
                                No letters exchanged yet. Drop a line...
                            </p>
                        ) : (
                            mensagens.map((msg) => {
                                const minha = msg.remetente_id === utilizador_id;
                                return (
                                    <div key={msg.id} className={`flex flex-col ${minha ? "items-end" : "items-start"}`}>
                                        
                                        {/* Balão Fusão: Moderno + Tinta Ocre/Sépia */}
                                        <div
                                            className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-xs shadow-xs font-serif italic text-sm sm:text-[15px] leading-relaxed tracking-wide ${
                                                minha
                                                    ? "bg-[#5C4D41] text-[#F7F4EF] rounded-br-none" // Minha mensagem
                                                    : "bg-[#4A3E34] text-[#F7F4EF] rounded-bl-none" // Mensagem do Match
                                            }`}
                                        >
                                            {msg.conteudo}
                                        </div>
                                        
                                        {/* Carimbo de hora */}
                                        <span className="text-[9px] font-sans tracking-wide text-stone-400 mt-1 px-1">
                                            {msg.created_at}
                                        </span>
                                    </div>
                                );
                            })
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Caixa de Entrada Estilo Caneta sobre Papel */}
                    <form onSubmit={enviarMensagem} className="mt-4 pt-4 border-t border-stone-300/60 flex items-center gap-3">
                        <button type="button" className="text-stone-400 hover:text-stone-600 transition-colors p-1" title="Anexar correspondência">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                            </svg>
                        </button>

                        <input
                            type="text"
                            value={texto}
                            onChange={(e) => setTexto(e.target.value)}
                            placeholder="Write your response..."
                            className="flex-1 bg-transparent font-serif italic text-stone-800 placeholder-stone-400 text-sm focus:outline-none px-1 py-1"
                        />

                        <button
                            type="submit"
                            disabled={!texto.trim() || enviando}
                            className="bg-[#4A3E34] hover:bg-[#382F27] text-[#FAF8F5] p-2 transition-colors shadow-xs disabled:opacity-40"
                        >
                            <svg className="w-3.5 h-3.5 transform rotate-90" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                            </svg>
                        </button>
                    </form>

                </div>
            </div>
        </div>
    );
}
import { useState, useRef, useEffect } from 'react';
import Sidebar from '@/Components/sidebar';

// ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ────────
// import { usePage, Link } from '@inertiajs/react';
// import axios from 'axios';

// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
import { useParams, Link } from 'react-router-dom';
import api from '@/api';
import { Client }  from '@stomp/stompjs';
import SockJS from 'sockjs-client';

// ─── Tipos ───────────────────────────────────────────────────────────────────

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

// ─── Laravel / Inertia — Props vindas do backend via Inertia::render() ────────
// type Props = {
//     matchId: number;
//     outro: Outro;
//     mensagens: Mensagem[];
//     utilizador_id: number;
// };

const FOTO_PLACEHOLDER = 'https://i.pravatar.cc/80?img=1';

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Chat() {
    // ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ──
    // const { props } = usePage<Props>();
    // const { matchId, outro, utilizador_id } = props;
    // const [mensagens, setMensagens] = useState<Mensagem[]>(props.mensagens);

    // ─── Spring Boot (ativo) ──────────────────────────────────────────────────
    // Endpoint esperado: GET /api/chat/{matchId}
    // Resposta: { outro: Outro, mensagens: Mensagem[], utilizador_id: number }
    const { matchId } = useParams<{ matchId: string }>();
    const [outro,        setOutro]       = useState<Outro | null>(null);
    const [utilizador_id, setUtilizadorId] = useState<number | null>(null);
    const [mensagens,    setMensagens]   = useState<Mensagem[]>([]);

    useEffect(() => {
        if (!matchId) return;
        api.get(`/mensagens/match/${matchId}`).then(res => {
            setOutro(res.data.outro);
            setUtilizadorId(res.data.utilizador_id);
            setMensagens(res.data.mensagens);
        });
    }, [matchId]);

    const [texto,    setTexto]    = useState('');
    const [enviando, setEnviando] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [mensagens]);

    // ─── WebSocket para mensagens em tempo real ───────────────────────────────

    useEffect(() => {
        if (!matchId || utilizador_id === null) return;

        // ─── Laravel Reverb (comentado — descomentar para voltar ao Laravel) ──
        // const canal = (window as any).Echo.channel(`chat.${matchId}`);
        // canal.listen('.MensagemEnviada', (e: { mensagem: Mensagem }) => {
        //     if (e.mensagem.remetente_id !== utilizador_id) {
        //         setMensagens(prev => [...prev, e.mensagem]);
        //     }
        // });
        // return () => { (window as any).Echo.leave(`chat.${matchId}`); };

        // ─── Spring Boot STOMP (ativo) ────────────────────────────────────────
        // O canal é específico por match — só recebe mensagens deste chat.
        // No Java, o controller faz: messagingTemplate.convertAndSend("/topic/chat." + matchId, mensagem)
        const client = new Client({
            webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
            onConnect: () => {
                client.subscribe(`/topic/chat.${matchId}`, (frame) => {
                    const nova: Mensagem = JSON.parse(frame.body);
                    // Só adiciona se a mensagem for do outro utilizador
                    // (a nossa própria já foi adicionada ao enviar)
                    if (nova.remetente_id !== utilizador_id) {
                        setMensagens(prev => [...prev, nova]);
                    }
                });
            },
        });

        client.activate();

        // Desliga o WebSocket quando o utilizador sai do chat
        return () => { client.deactivate(); };
    }, [matchId, utilizador_id]);

    async function enviarMensagem(e: React.FormEvent) {
        e.preventDefault();
        if (!texto.trim() || enviando) return;

        setEnviando(true);
        try {
            // ─── Laravel (comentado — descomentar para voltar ao Laravel) ─────
            // const res = await axios.post('/mensagens', {
            //     match_id: matchId,
            //     conteudo: texto.trim(),
            // });

            // ─── Spring Boot (ativo) ──────────────────────────────────────────
            // Endpoint esperado: POST /api/chat/mensagens
            // Body: { matchId: number, conteudo: string }
            // Resposta: Mensagem
            const res = await api.post('/chat/mensagens', {
                matchId:  Number(matchId),
                conteudo: texto.trim(),
            });

            setMensagens(prev => [...prev, res.data]);
            setTexto('');
        } finally {
            setEnviando(false);
        }
    }

    if (!outro) {
        return (
            <div className="flex h-screen overflow-hidden bg-bg">
                <Sidebar />
                <div className="flex-1 flex items-center justify-center">
                    <p className="text-muted text-sm">A carregar...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-bg">

            <Sidebar />

            {/* Área do chat */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Cabeçalho */}
                <div className="flex items-center gap-4 px-6 py-4 bg-surface border-b border-muted/15 shrink-0">
                    {/* Laravel / Inertia usava: <Link href="/matches"> */}
                    <Link to="/matches" className="text-muted hover:text-text transition-colors text-xl">
                        ←
                    </Link>

                    <img
                        src={outro.foto ?? FOTO_PLACEHOLDER}
                        alt={outro.nome}
                        className="w-10 h-10 rounded-full object-cover"
                    />

                    <div>
                        <p className="text-text font-semibold text-sm">{outro.nome}</p>
                        {outro.localizacao && (
                            <p className="text-muted text-xs">📍 {outro.localizacao}</p>
                        )}
                    </div>
                </div>

                {/* Lista de mensagens */}
                <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">

                    {mensagens.length === 0 && (
                        <p className="text-muted text-sm text-center mt-8">
                            Ainda não há mensagens. Diz olá! 👋
                        </p>
                    )}

                    {mensagens.map(msg => {
                        const minha = msg.remetente_id === utilizador_id;

                        return (
                            <div
                                key={msg.id}
                                className={`flex ${minha ? 'justify-end' : 'justify-start'}`}
                            >
                                {!minha && (
                                    <img
                                        src={outro.foto ?? FOTO_PLACEHOLDER}
                                        className="w-7 h-7 rounded-full object-cover mr-2 self-end"
                                    />
                                )}

                                <div
                                    className={`max-w-[65%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                        minha
                                            ? 'bg-primary text-white rounded-br-sm'
                                            : 'bg-surface text-text rounded-bl-sm shadow-sm'
                                    }`}
                                >
                                    {msg.conteudo}
                                    <p className={`text-[10px] mt-1 ${minha ? 'text-white/60' : 'text-muted'}`}>
                                        {msg.created_at}
                                    </p>
                                </div>
                            </div>
                        );
                    })}

                    <div ref={bottomRef} />
                </div>

                {/* Input */}
                <form
                    onSubmit={enviarMensagem}
                    className="flex items-center gap-3 px-6 py-4 bg-surface border-t border-muted/15 shrink-0"
                >
                    <input
                        type="text"
                        value={texto}
                        onChange={e => setTexto(e.target.value)}
                        placeholder="Escreve uma mensagem..."
                        className="flex-1 px-4 py-2.5 rounded-full bg-bg text-text text-sm border border-muted/20 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted"
                    />
                    <button
                        type="submit"
                        disabled={!texto.trim() || enviando}
                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors disabled:opacity-40"
                    >
                        ↑
                    </button>
                </form>

            </div>

        </div>
    );
}

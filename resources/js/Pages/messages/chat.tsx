import { useState, useRef, useEffect } from 'react';
import { usePage, Link } from '@inertiajs/react';
import axios from 'axios';
import Sidebar from '@/Components/sidebar';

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

type Props = {
    matchId: number;
    outro: Outro;
    mensagens: Mensagem[];
    utilizador_id: number;
};

const FOTO_PLACEHOLDER = 'https://i.pravatar.cc/80?img=1';

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Chat() {
    const { props } = usePage<Props>();
    const { matchId, outro, utilizador_id } = props;

    // Estado local das mensagens — começa com as que vieram da BD
    const [mensagens, setMensagens] = useState<Mensagem[]>(props.mensagens);
    const [texto, setTexto]         = useState('');
    const [enviando, setEnviando]   = useState(false);

    const bottomRef = useRef<HTMLDivElement>(null);

    // Scroll automático sempre que chegam novas mensagens
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [mensagens]);

    // Ouve o canal WebSocket deste match em tempo real
    useEffect(() => {
        // Subscreve o canal público "chat.{matchId}"
        // Quando o outro utilizador enviar uma mensagem, Echo recebe-a aqui
        const canal = (window as any).Echo.channel(`chat.${matchId}`);

        canal.listen('.MensagemEnviada', (e: { mensagem: Mensagem }) => {
            // Só adiciona se a mensagem for do OUTRO utilizador
            // (a nossa própria já foi adicionada quando enviámos)
            if (e.mensagem.remetente_id !== utilizador_id) {
                setMensagens(prev => [...prev, e.mensagem]);
            }
        });

        // Quando sair da página, cancela a subscrição do canal
        return () => {
            (window as any).Echo.leave(`chat.${matchId}`);
        };
    }, [matchId]);

    async function enviarMensagem(e: React.FormEvent) {
        e.preventDefault();
        if (!texto.trim() || enviando) return;

        setEnviando(true);
        try {
            // Envia a mensagem ao backend via HTTP
            const res = await axios.post('/mensagens', {
                match_id: matchId,
                conteudo: texto.trim(),
            });

            // Adiciona a mensagem respondida ao estado local sem recarregar a página
            setMensagens(prev => [...prev, res.data]);
            setTexto('');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div className="flex h-screen overflow-hidden bg-bg">

            <Sidebar />

            {/* Área do chat */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Cabeçalho — info do outro utilizador */}
                <div className="flex items-center gap-4 px-6 py-4 bg-surface border-b border-muted/15 shrink-0">
                    <Link href="/matches" className="text-muted hover:text-text transition-colors text-xl">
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

                {/* Lista de mensagens — scrollável */}
                <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">

                    {mensagens.length === 0 && (
                        <p className="text-muted text-sm text-center mt-8">
                            Ainda não há mensagens. Diz olá! 👋
                        </p>
                    )}

                    {mensagens.map(msg => {
                        // Determina se a mensagem foi enviada pelo utilizador logado
                        const minha = msg.remetente_id === utilizador_id;

                        return (
                            <div
                                key={msg.id}
                                className={`flex ${minha ? 'justify-end' : 'justify-start'}`}
                            >
                                {/* Avatar do outro utilizador (só nas mensagens dele) */}
                                {!minha && (
                                    <img
                                        src={outro.foto ?? FOTO_PLACEHOLDER}
                                        className="w-7 h-7 rounded-full object-cover mr-2 self-end"
                                    />
                                )}

                                <div
                                    className={`max-w-[65%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                        minha
                                            // Mensagem minha — balão a primary
                                            ? 'bg-primary text-white rounded-br-sm'
                                            // Mensagem do outro — balão branco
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

                    {/* Elemento invisível no fundo — alvo do scroll automático */}
                    <div ref={bottomRef} />
                </div>

                {/* Área de input — fixa no fundo */}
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

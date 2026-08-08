import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(false); 

        setLoading(true); // Inicia o estado de carregamento
        try {
            const res = await api.post('/auth/login', { email, password });
            console.log("Resposta do Java no Login:", res.data);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('nome',  res.data.nome);
            localStorage.setItem('utilizador_id', res.data.id); // Armazena o ID do utilizador logado
            navigate('/main');
        } catch {
            setError('Email ou password incorretos.');
        } finally {
            setLoading(false); // Finaliza o estado de carregamento
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center p-6 font-serif relative overflow-hidden ">
            
           {/* cor estabelecida em bg, tipografia font-serif */}

            {/* Container Relativo para agrupar o Form e os elementos decorativos */}
            <div className="relative w-full max-w-sm transition-transform duration-300 hover:rotate-1 ">
                
                

                {/* ─── O FORMULÁRIO (Card principal com handleSubmit) ────────── */}
                <form 
                    onSubmit={handleSubmit} 
                    className="bg-white p-8 md:p-10 shadow-xl border border-stone-200/80 space-y-6 relative z-0 flex flex-col items-center text-center"
                >
                    {/* Imagem do Topo (Logo Embutido no Diário) */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-200 bg-stone-100 p-1 shadow-inner">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiEcAgq0gamJXeoO5zypWVgubfJtxp15m1CuDFhj_cmbc41oww5Gr6ApOrfGfCrt8XCla1LsQCCBQwE7IckWCLjLBpDL23RdsSazhbVvv8Ox47D3eLbMQShzbea1eRLR45QuwcNvSgxXoWIACdgzGlJKQqsSVImRP_9xi69mdAd_Oar7a-9OhjxldAOzKOZD_wLkghiKHcotqpqqigfDvAhChyh2Q69G275_BfVx80gCYIz8taUTz_" 
                            alt="NomadMatch Logo" 
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>

                    {/* Cabeçalho do Card */}
                    <div className="space-y-1">
                        <h2 className="text-stone-800 font-medium tracking-tight text-sm">Welcome Back</h2>
                        <p className="text-xs text-stone-500 italic font-light">Open your journal.</p>
                    </div>

                    {/* Inputs Customizados Estilo Linha Minimalista */}
                    <div className="w-full space-y-5 text-left pt-2">
                        {/* Campo Email */}
                        <div className="flex flex-col">
                            <input 
                                type="email" 
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="Email Address" 
                                className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400"
                                required
                            />
                        </div>

                        {/* Campo Password + Esqueci-me */}
                        <div className="flex flex-col relative">
                            <input 
                                type="password" 
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Password" 
                                className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400 pr-12"
                                required
                            />
                            <a 
                                href="/forgot" 
                                className="absolute right-0 bottom-2 text-[10px] text-stone-500 hover:text-stone-800 font-sans transition-colors"
                            >
                                Forgot?
                            </a>
                        </div>
                    </div>

                    {/* Erros vindos da API / Validação */}
                    {error && <p className="text-red-600 text-xs font-sans w-full text-center">{error}</p>}

                    {/* Botão de Submissão com State de Carregamento */}
                    <div className="w-full pt-2">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full py-3 bg-[#6E5D4F] hover:bg-[#58493E] text-white text-xs font-sans font-medium tracking-widest uppercase transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-80"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span>SIGNING IN...</span>
                                </>
                            ) : (
                                'SIGN IN'
                            )}
                        </button>

                        {/* Aviso caso o servidor do Render/Spring esteja em cold start */}
                        {loading && (
                            <p className="text-[10px] text-stone-400 font-sans animate-pulse mt-2 text-center">
                                Waking up server, please wait a moment...
                            </p>
                        )}
                    </div>

                    {/* Link de Registo */}
                    <p className="text-[11px] text-stone-500 font-sans pt-2">
                        New traveler?{' '}
                        <a href="/register" className="text-stone-800 font-semibold hover:underline">
                            Register here.
                        </a>
                    </p>

                </form>
            </div>

        </div>
    );
}
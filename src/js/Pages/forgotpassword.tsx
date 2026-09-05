import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api';

export default function ForgotPassword() {
    // Gestão de etapas: 1 = Email, 2 = Pergunta de Segurança, 3 = Nova Password
    const [step, setStep] = useState<1 | 2 | 3>(1);

    // Estados do Formulário
    const [email, setEmail] = useState('');
    const [perguntaSeguranca, setPerguntaSeguranca] = useState('');
    const [respostaSeguranca, setRespostaSeguranca] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Estados de UI
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // ── STEP 1: Verificar Email e obter a Pergunta de Segurança ──
    async function handleVerifyEmail(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Chamada à API para buscar a pergunta associada ao email
            const res = await api.post('/auth/forgot-password/check-email', { email });
            setPerguntaSeguranca(res.data.perguntaSeguranca);
            setStep(2);
        } catch {
            setError('Email não encontrado na nossa base de dados.');
        } finally {
            setLoading(false);
        }
    }

    // ── STEP 2: Validar Resposta à Pergunta de Segurança ──
    async function handleVerifyAnswer(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Valida se a resposta coincide no Backend
            await api.post('/auth/forgot-password/verify-answer', { 
                email, 
                resposta: respostaSeguranca 
            });
            setStep(3);
        } catch {
            setError('A resposta dada não coincide com a registada.');
        } finally {
            setLoading(false);
        }
    }

    // ── STEP 3: Redefinir Password ──
    async function handleResetPassword(e: React.FormEvent) {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError('As passwords não coincidem.');
            return;
        }

        if (newPassword.length < 6) {
            setError('A password deve ter pelo menos 6 caracteres.');
            return;
        }

        setLoading(true);

        try {
            await api.post('/auth/forgot-password/reset', { 
                email, 
                newPassword 
            });
            setSuccessMsg('Password alterada com sucesso!');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch {
            setError('Erro ao atualizar a password. Tente novamente.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center p-6 font-serif relative overflow-hidden">
            <div className="relative w-full max-w-sm transition-transform duration-300 hover:rotate-1">
                
                {/* ─── CARD PRINCIPAL ────────── */}
                <div className="bg-white p-8 md:p-10 shadow-xl border border-stone-200/80 space-y-6 relative z-0 flex flex-col items-center text-center">
                    
                    {/* Logótipo Diário */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-200 bg-stone-100 p-1 shadow-inner">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiEcAgq0gamJXeoO5zypWVgubfJtxp15m1CuDFhj_cmbc41oww5Gr6ApOrfGfCrt8XCla1LsQCCBQwE7IckWCLjLBpDL23RdsSazhbVvv8Ox47D3eLbMQShzbea1eRLR45QuwcNvSgxXoWIACdgzGlJKQqsSVImRP_9xi69mdAd_Oar7a-9OhjxldAOzKOZD_wLkghiKHcotqpqqigfDvAhChyh2Q69G275_BfVx80gCYIz8taUTz_" 
                            alt="NomadMatch Logo" 
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>

                    {/* Cabeçalho */}
                    <div className="space-y-1">
                        <h2 className="text-stone-800 font-medium tracking-tight text-sm">Reset Password</h2>
                        <p className="text-xs text-stone-500 italic font-light">
                            {step === 1 && "Recover access to your journal."}
                            {step === 2 && "Security Checkpoint."}
                            {step === 3 && "Create a new secret key."}
                        </p>
                    </div>

                    {/* ── ETAPA 1: Inserir Email ── */}
                    {step === 1 && (
                        <form onSubmit={handleVerifyEmail} className="w-full space-y-5 text-left pt-2">
                            <div className="flex flex-col">
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="Registered Email Address" 
                                    className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400"
                                    required
                                />
                            </div>

                            {error && <p className="text-red-600 text-xs font-sans text-center">{error}</p>}

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-3 bg-[#6E5D4F] hover:bg-[#58493E] text-white text-xs font-sans font-medium tracking-widest uppercase transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-80"
                            >
                                {loading ? 'SEARCHING EMAIL...' : 'CONTINUE'}
                            </button>
                        </form>
                    )}

                    {/* ── ETAPA 2: Pergunta de Segurança ── */}
                    {step === 2 && (
                        <form onSubmit={handleVerifyAnswer} className="w-full space-y-5 text-left pt-2">
                            <div className="p-3 bg-stone-50 border border-stone-200/60 rounded text-xs text-stone-700 font-sans italic">
                                <span className="font-semibold block not-italic text-stone-800 mb-1">Security Question:</span>
                                "{perguntaSeguranca || "Qual é a sua cidade natal?"}"
                            </div>

                            <div className="flex flex-col">
                                <input 
                                    type="text" 
                                    value={respostaSeguranca}
                                    onChange={e => setRespostaSeguranca(e.target.value)}
                                    placeholder="Your Security Answer" 
                                    className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400"
                                    required
                                />
                            </div>

                            {error && <p className="text-red-600 text-xs font-sans text-center">{error}</p>}

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-3 bg-[#6E5D4F] hover:bg-[#58493E] text-white text-xs font-sans font-medium tracking-widest uppercase transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-80"
                            >
                                {loading ? 'VERIFYING...' : 'VERIFY ANSWER'}
                            </button>
                        </form>
                    )}

                    {/* ── ETAPA 3: Inserir Nova Password ── */}
                    {step === 3 && (
                        <form onSubmit={handleResetPassword} className="w-full space-y-5 text-left pt-2">
                            <div className="flex flex-col">
                                <input 
                                    type="password" 
                                    value={newPassword}
                                    onChange={e => setNewPassword(e.target.value)}
                                    placeholder="New Password" 
                                    className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400"
                                    required
                                />
                            </div>

                            <div className="flex flex-col">
                                <input 
                                    type="password" 
                                    value={confirmPassword}
                                    onChange={e => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm New Password" 
                                    className="w-full py-2 bg-transparent border-b border-stone-300 focus:border-stone-700 text-xs font-sans outline-none transition-colors text-stone-800 placeholder-stone-400"
                                    required
                                />
                            </div>

                            {error && <p className="text-red-600 text-xs font-sans text-center">{error}</p>}
                            {successMsg && <p className="text-emerald-700 text-xs font-sans text-center">{successMsg}</p>}

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-3 bg-[#6E5D4F] hover:bg-[#58493E] text-white text-xs font-sans font-medium tracking-widest uppercase transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-80"
                            >
                                {loading ? 'RESETTING...' : 'RESET PASSWORD'}
                            </button>
                        </form>
                    )}

                    {/* Mensagem de espera no estado de carregamento */}
                    {loading && (
                        <p className="text-[10px] text-stone-400 font-sans animate-pulse text-center">
                            Waking up server, please wait a moment...
                        </p>
                    )}

                    {/* Botão de regresso ao Login */}
                    <p className="text-[11px] text-stone-500 font-sans pt-2">
                        Remembered your key?{' '}
                        <a href="/login" className="text-stone-800 font-semibold hover:underline">
                            Back to Sign In.
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );
}
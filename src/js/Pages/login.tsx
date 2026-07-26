import React, { useState } from 'react';
import { Button } from '@/Components/ui';
import { Input }  from '@/Components/ui';



// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import api from '@/api';

export default function Login() {
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [error,    setError]    = useState('');
    const [loading, setLoading] = useState(false);

    // ─── Spring Boot ──────────────────────────────────────────────────────────
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');


        setLoading(true); // Inicia o estado de carregamento
        // ─── Spring Boot (ativo) ──────────────────────────────────────────────
        // Endpoint esperado: POST /api/auth/login → { token: string, nome: string }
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
        <div className="flex h-screen items-center justify-center bg-bg relative overflow-hidden">

            {/* Background logo image (Option B) */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "url('storage/fotos/nomadmatch_logo.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: 0.58,
                    filter: "saturate(1.1) contrast(1.05)",
                }}
            />

            {/* Darken layer to keep form readable */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none bg-bg opacity-70" />

            <div className="relative flex flex-col items-center w-full max-w-sm px-6 gap-8">

                {/* Logo */}
                <div className="flex flex-col items-center gap-3">
                    {/* <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary" /> */}
                    <h1 className="text-text text-2xl font-bold">NomadMatch</h1>
                    <p className="text-muted text-sm">Welcome back. Sign in to continue.</p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full bg-surface rounded-2xl p-6 shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_4px_16px_0_rgb(0_0_0/0.06)]">

                    <Input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                    />

                    <Input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                    />

                    {error && <p className="text-error text-sm">{error}</p>}

                    <Button type="submit" fullWidth size="lg" disabled={loading}>
                        {loading ? (
                            <>
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Connecting...
                            </span>
                            
                        </>
                        ) : (
                            'Sign in'
                        )}
                    </Button>

                    {/* Mensagem opcional de apoio caso o servidor do Render esteja a "acordar" */}
                    {loading && (
                        <p className="text-xs text-center text-muted animate-pulse mt-1">
                            Waking up server, please wait a moment...
                        </p>
                    )}

                </form>

                <p className="text-muted text-sm">
                    Don't have an account?{' '}
                    <a href="/register" className="text-primary hover:text-primary-dark font-medium">
                        Sign up
                    </a>
                </p>

            </div>

        </div>
    );
}

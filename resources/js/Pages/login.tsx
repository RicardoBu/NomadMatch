import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { Button } from '@/Components/ui';
import { Input }  from '@/Components/ui';

export default function Login() {
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [error,    setError]    = useState('');

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        router.post('/login', { email, password }, {
            onError: () => setError('Email ou password incorretos.'),
        });
    }

    return (
        <div className="flex h-screen items-center justify-center bg-bg">

            <div className="flex flex-col items-center w-full max-w-sm px-6 gap-8">

                {/* Logo */}
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary" />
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

                    <Button type="submit" fullWidth size="lg">
                        Sign in
                    </Button>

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

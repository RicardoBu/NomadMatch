import React, { useState } from 'react';
import { router } from '@inertiajs/react';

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
        <div className="flex h-screen items-center justify-center bg-gray-900">

            <div className="flex flex-col items-center w-full max-w-sm px-6 gap-6">

                {/* Logo e nome */}
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                    <h1 className="text-white text-2xl font-bold">NomadMatch</h1>
                    <p className="text-gray-400 text-sm">Welcome back. Sign in to continue.</p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">

                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                    />

                    {error && <p className="text-red-400 text-sm">{error}</p>}

                    <button
                        type="submit"
                        className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition-opacity mt-1"
                    >
                        Sign in
                    </button>

                </form>

                {/* Link para registo */}
                <p className="text-gray-400 text-sm">
                    Don't have an account?{' '}
                    <a href="/register" className="text-purple-400 hover:text-purple-300">
                        Sign up
                    </a>
                </p>

            </div>

        </div>
    );
}

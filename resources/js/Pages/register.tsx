import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        nome:          '',
        email:         '',
        password:      '',
        fotos:         [] as File[],
        hobbies:       '',
        localizacao:   '',
        tempo_estadia: '',
        descricao:     '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center py-10 px-6">

            <div className="flex flex-col items-center w-full max-w-sm gap-6">

                {/* Logo e título */}
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                    <h1 className="text-white text-2xl font-bold">NomadMatch</h1>
                    <p className="text-gray-400 text-sm">Create your nomad profile.</p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">

                    {/* Nome */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            placeholder="Name (max 15 chars)"
                            maxLength={15}
                            value={data.nome}
                            onChange={e => setData('nome', e.target.value)}
                            required
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.nome && <p className="text-red-400 text-xs">{errors.nome}</p>}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            placeholder="Email / Phone (max 15 chars)"
                            maxLength={15}
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            required
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="password"
                            placeholder="Password (6–15 chars)"
                            maxLength={15}
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            required
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.password && <p className="text-red-400 text-xs">{errors.password}</p>}
                    </div>

                    {/* Fotos */}
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-500 text-xs px-1">Photos (JPEG, PNG, WEBP — max 5MB each)</label>
                        <input
                            type="file"
                            multiple
                            accept=".jpeg,.jpg,.png,.webp"
                            onChange={e => setData('fotos', Array.from(e.target.files ?? []))}
                            className="bg-gray-800 text-gray-400 rounded-lg px-4 py-2.5 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:bg-purple-700 file:text-white file:text-xs"
                        />
                        {errors.fotos && <p className="text-red-400 text-xs">{errors.fotos}</p>}
                    </div>

                    {/* Hobbies */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            placeholder="Hobbies (max 50 chars)"
                            maxLength={50}
                            value={data.hobbies}
                            onChange={e => setData('hobbies', e.target.value)}
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.hobbies && <p className="text-red-400 text-xs">{errors.hobbies}</p>}
                    </div>

                    {/* Localização */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            placeholder="Current location (max 50 chars)"
                            maxLength={50}
                            value={data.localizacao}
                            onChange={e => setData('localizacao', e.target.value)}
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.localizacao && <p className="text-red-400 text-xs">{errors.localizacao}</p>}
                    </div>

                    {/* Tempo de estadia */}
                    <div className="flex flex-col gap-1">
                        <input
                            type="number"
                            placeholder="Days staying (max 999)"
                            min={1}
                            max={999}
                            value={data.tempo_estadia}
                            onChange={e => setData('tempo_estadia', e.target.value)}
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500"
                        />
                        {errors.tempo_estadia && <p className="text-red-400 text-xs">{errors.tempo_estadia}</p>}
                    </div>

                    {/* Descrição */}
                    <div className="flex flex-col gap-1">
                        <textarea
                            placeholder="About you (max 200 chars)"
                            maxLength={200}
                            rows={3}
                            value={data.descricao}
                            onChange={e => setData('descricao', e.target.value)}
                            className="bg-gray-800 text-white rounded-lg px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-purple-500 placeholder-gray-500 resize-none"
                        />
                        {errors.descricao && <p className="text-red-400 text-xs">{errors.descricao}</p>}
                    </div>

                    {/* Botão */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition-opacity mt-1 disabled:opacity-50"
                    >
                        {processing ? 'Creating account...' : 'Create account'}
                    </button>

                </form>

                {/* Link para login */}
                <p className="text-gray-400 text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="text-purple-400 hover:text-purple-300">
                        Sign in
                    </a>
                </p>

            </div>

        </div>
    );
}

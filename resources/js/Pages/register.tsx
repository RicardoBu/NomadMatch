import React from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/Components/ui';
import { Input }  from '@/Components/ui';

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
        <div className="min-h-screen bg-bg flex items-center justify-center py-10 px-6">

            <div className="flex flex-col items-center w-full max-w-sm gap-8">

                {/* Logo */}
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    <h1 className="text-text text-2xl font-bold">NomadMatch</h1>
                    <p className="text-muted text-sm">Create your nomad profile.</p>
                </div>

                {/* Formulário */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full bg-surface rounded-2xl p-6 shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_4px_16px_0_rgb(0_0_0/0.06)]">

                    <Input
                        label="Name"
                        type="text"
                        placeholder="Max 15 characters"
                        maxLength={15}
                        value={data.nome}
                        onChange={e => setData('nome', e.target.value)}
                        error={errors.nome}
                        required
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="exemplo@email.com"
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        error={errors.email}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="6–15 characters"
                        maxLength={15}
                        value={data.password}
                        onChange={e => setData('password', e.target.value)}
                        error={errors.password}
                        required
                    />

                    {/* Fotos */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">Photos</label>
                        <input
                            type="file"
                            multiple
                            accept=".jpeg,.jpg,.png,.webp"
                            onChange={e => setData('fotos', Array.from(e.target.files ?? []))}
                            className="w-full text-sm text-muted bg-surface border border-muted/30 rounded-[12px] px-4 py-2.5 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:bg-primary file:text-white file:text-xs cursor-pointer"
                        />
                        <p className="text-xs text-muted">JPEG, PNG, WEBP — max 5MB each</p>
                        {errors.fotos && <p className="text-xs text-error">{errors.fotos}</p>}
                    </div>

                    <Input
                        label="Hobbies"
                        type="text"
                        placeholder="Max 50 characters"
                        maxLength={50}
                        value={data.hobbies}
                        onChange={e => setData('hobbies', e.target.value)}
                        error={errors.hobbies}
                    />

                    <Input
                        label="Current location"
                        type="text"
                        placeholder="Max 50 characters"
                        maxLength={50}
                        value={data.localizacao}
                        onChange={e => setData('localizacao', e.target.value)}
                        error={errors.localizacao}
                    />

                    <Input
                        label="Days staying"
                        type="number"
                        placeholder="Max 999"
                        min={1}
                        max={999}
                        value={data.tempo_estadia}
                        onChange={e => setData('tempo_estadia', e.target.value)}
                        error={errors.tempo_estadia}
                    />

                    {/* Descrição */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">About you</label>
                        <textarea
                            placeholder="Max 200 characters"
                            maxLength={200}
                            rows={3}
                            value={data.descricao}
                            onChange={e => setData('descricao', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface border border-muted/30 outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                        />
                        {errors.descricao && <p className="text-xs text-error">{errors.descricao}</p>}
                    </div>

                    <Button type="submit" fullWidth size="lg" disabled={processing}>
                        {processing ? 'Creating account...' : 'Create account'}
                    </Button>

                </form>

                <p className="text-muted text-sm">
                    Already have an account?{' '}
                    <a href="/login" className="text-primary hover:text-primary-dark font-medium">
                        Sign in
                    </a>
                </p>

            </div>

        </div>
    );
}

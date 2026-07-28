import React, { useState } from 'react';
import { Button } from '@/Components/ui';
import { Input }  from '@/Components/ui';



// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import api from '@/api';

export default function Register() {
   
    // ─── Spring Boot (ativo) ──────────────────────────────────────────────────
    const [data, setData] = useState({
        nome:          '',
        email:         '',
        password:      '',
       genero:          'MASCULINO', // 👈 Mudar de '' para 'MASCULINO'
    genero_desejado: 'FEMININO',  // 👈 Mudar de '' para 'FEMININO'
       
        fotos:         [] as File[],
        hobbies:       '',
        localizacao:   '',
        tempo_estadia: '',
        descricao:     '',
    });
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors]         = useState<Record<string, string>>({});
    const navigate = useNavigate();

    // Helper que replica a API do useForm do Inertia: setData('campo', valor)
    function setField(field: string, value: any) {
        setData(prev => ({ ...prev, [field]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        
        // ─── Spring Boot (ativo) ──────────────────────────────────────────────
        // Endpoint esperado: POST /api/auth/register → 201 Created
        // Usa FormData para suportar o upload de ficheiros (fotos)
        setProcessing(true);
        setErrors({});
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([key, val]) => {
                if (key === 'fotos') {
                    (val as File[]).forEach(f => formData.append('fotos', f));
                } else {
                    formData.append(key, val as string);
                }
            });
            await api.post('/utilizadores', formData);
            navigate('/login');
        } catch (err: any) {
            setErrors(err.response?.data?.errors ?? {});
        } finally {
            setProcessing(false);
        }
    }

    return (
        <div className="min-h-screen w-full overflow-y-auto bg-bg flex flex-col items-center justify-center py-12 px-6"
        style= {{ backgroundImage: "url('/images/nomadmatch_logo.png')",
         backgroundSize: 'cover', 
         backgroundPosition: 'center' ,
          opacity: 0.58,
           filter: "saturate(1.1) contrast(1.05)"
          }}>

            <div className="flex flex-col items-center w-full max-w-sm gap-8 mx-auto">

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
                        onChange={e => setField('nome', e.target.value)}
                        error={errors.nome}
                        required
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="exemplo@email.com"
                        value={data.email}
                        onChange={e => setField('email', e.target.value)}
                        error={errors.email}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="6–15 characters"
                        maxLength={15}
                        value={data.password}
                        onChange={e => setField('password', e.target.value)}
                        error={errors.password}
                        required
                    />

                    {/* 🟢 MUDANÇA 2: Género como <select> (para corresponder ao Enum do Java) */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">Gender</label>
                        <select
                            value={data.genero}
                            onChange={e => setField('genero', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface border border-muted/30 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                            <option value="MASCULINO">Masculino</option>
                            <option value="FEMININO">Feminino</option>
                            <option value="OUTRO">Outro</option>
                        </select>
                        {errors.genero && <p className="text-xs text-error">{errors.genero}</p>}
                    </div>

                    {/* 🟢 MUDANÇA 3: Género Desejado como <select> */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">Looking for</label>
                        <select
                            value={data.genero_desejado}
                            onChange={e => setField('genero_desejado', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface border border-muted/30 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                            <option value="MASCULINO">Masculino</option>
                            <option value="FEMININO">Feminino</option>
                            <option value="OUTRO">Outro</option>
                        </select>
                        {errors.genero_desejado && <p className="text-xs text-error">{errors.genero_desejado}</p>}
                    </div>

                    

                    {/* Fotos */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">Photos</label>
                        <input
                            type="file"
                            multiple
                            accept=".jpeg,.jpg,.png,.webp"
                            onChange={e => setField('fotos', Array.from(e.target.files ?? []))}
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
                        onChange={e => setField('hobbies', e.target.value)}
                        error={errors.hobbies}
                    />

                    <Input
                        label="Current location"
                        type="text"
                        placeholder="Max 50 characters"
                        maxLength={50}
                        value={data.localizacao}
                        onChange={e => setField('localizacao', e.target.value)}
                        error={errors.localizacao}
                    />

                    <Input
                        label="Days staying"
                        type="number"
                        placeholder="Max 999"
                        min={1}
                        max={999}
                        value={data.tempo_estadia}
                        onChange={e => setField('tempo_estadia', e.target.value)}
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
                            onChange={e => setField('descricao', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface border border-muted/30 outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none transition-all"
                        />
                        {errors.descricao && <p className="text-xs text-error">{errors.descricao}</p>}
                    </div>

                    <Button type="submit" fullWidth size="lg" disabled={processing}>
                        {processing ? 
                        'Creating account...' 
                        : 'Create account'}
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

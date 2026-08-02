import React, { useState, useEffect } from 'react';
import { Button, Input } from '@/Components/ui';
import { useNavigate } from 'react-router-dom';
import api from '@/api';

export default function OtherProfile() {

    
    const [data, setData] = useState({
        nome:          '',
        email:         '',
        password:      '', // Na edição, a password deve ser opcional!
        fotos:         [] as File[],
        hobbies:       '',
        localizacao:   '',
        tempo_estadia: '',
        descricao:     '',
    });

    const [loading, setLoading]       = useState(true);
    const [processing, setProcessing] = useState(false);
    const [errors, setErrors]         = useState<Record<string, string>>({});
    const navigate                    = useNavigate();

    function setField(field: string, value: any) {
        setData(prev => ({ ...prev, [field]: value }));
    }

    // 1. CARREGAR OS DADOS ATUAIS DO UTILIZADOR AO ABRIR A PÁGINA
    useEffect(() => {
        async function fetchUserData() {
            try {
                // Endpoint para buscar o perfil do utilizador logado via JWT
                const response = await api.get('/utilizadores/id'); 
                const user = response.data;

                setData({
                    nome:          user.nome || '',
                    email:         user.email || '',
                    password:      '', // Deixamos vazia para só alterar se ele preencher
                    fotos:         [],
                    hobbies:       Array.isArray(user.hobbies) ? user.hobbies.join(', ') : (user.hobbies || ''),
                    localizacao:   user.localizacao || '',
                    tempo_estadia: user.tempoEstadia || '',
                    descricao:     user.descricao || '',
                });
            } catch (err) {
                console.error("Erro ao carregar dados do perfil", err);
            } finally {
                setLoading(false);
            }
        }

        fetchUserData();
    }, []);

    // 2. SUBMETER A ATUALIZAÇÃO
    async function handleEdit(e: React.FormEvent) {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        try {
            const formData = new FormData();

            Object.entries(data).forEach(([key, val]) => {
                if (key === 'fotos') {
                    (val as File[]).forEach(f => formData.append('fotos', f));
                } else if (key === 'password' && !val) {
                    // Se a password estiver vazia, não a enviamos para não apagar/alterar a atual!
                    return; 
                } else {
                    formData.append(key, val as string);
                }
            });

            // Recomenda-se POST para endpoints que usam Multipart / Upload de Fotos
            // ou PUT apontando para o endpoint me: api.put('/utilizadores/me', formData)
            await api.put('/utilizadores/id', formData);

            // Redireciona de volta para o Perfil após guardar
            navigate('/profile'); 
        } catch (err: any) {
            setErrors(err.response?.data?.errors ?? {});
        } finally {
            setProcessing(false);
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-bg flex items-center justify-center text-text">
                <p>Loading profile data...</p>
            </div>
        );
    }

    return (
        <div 
            className="min-h-screen bg-bg flex items-center justify-center py-10 px-6"
            style={{ 
                backgroundImage: "url('/images/nomadmatch_logo.png')",
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                filter: "saturate(1.1) contrast(1.05)"
            }}
        >
            <div className="flex flex-col items-center w-full max-w-sm gap-8">

                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    <h1 className="text-text text-2xl font-bold">Edit Profile</h1>
                    <p className="text-muted text-sm">Update your nomad information.</p>
                </div>

                <form onSubmit={handleEdit} className="flex flex-col gap-4 w-full bg-surface rounded-2xl p-6 shadow-md">

                    <Input
                        label="Name"
                        type="text"
                        maxLength={15}
                        value={data.nome}
                        onChange={e => setField('nome', e.target.value)}
                        error={errors.nome}
                        required
                    />

                    <Input
                        label="Email"
                        type="email"
                        value={data.email}
                        onChange={e => setField('email', e.target.value)}
                        error={errors.email}
                        required
                    />

                    <Input
                        label="New Password (leave blank to keep current)"
                        type="password"
                        placeholder="Optional"
                        maxLength={15}
                        value={data.password}
                        onChange={e => setField('password', e.target.value)}
                        error={errors.password}
                    />

                    {/* Input das Fotos */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">New Photos (Optional)</label>
                        <input
                            type="file"
                            multiple
                            accept=".jpeg,.jpg,.png,.webp"
                            onChange={e => setField('fotos', Array.from(e.target.files ?? []))}
                            className="w-full text-sm text-muted bg-surface border border-muted/30 rounded-[12px] px-4 py-2.5 file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:bg-primary file:text-white file:text-xs cursor-pointer"
                        />
                        {errors.fotos && <p className="text-xs text-error">{errors.fotos}</p>}
                    </div>

                    <Input
                        label="Hobbies"
                        type="text"
                        maxLength={50}
                        value={data.hobbies}
                        onChange={e => setField('hobbies', e.target.value)}
                        error={errors.hobbies}
                    />

                    <Input
                        label="Current location"
                        type="text"
                        maxLength={50}
                        value={data.localizacao}
                        onChange={e => setField('localizacao', e.target.value)}
                        error={errors.localizacao}
                    />

                    <Input
                        label="Days staying"
                        type="number"
                        min={1}
                        max={999}
                        value={data.tempo_estadia}
                        onChange={e => setField('tempo_estadia', e.target.value)}
                        error={errors.tempo_estadia}
                    />

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-text">About you</label>
                        <textarea
                            maxLength={200}
                            rows={3}
                            value={data.descricao}
                            onChange={e => setField('descricao', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-[12px] text-base text-text bg-surface border border-muted/30 outline-none resize-none"
                        />
                        {errors.descricao && <p className="text-xs text-error">{errors.descricao}</p>}
                    </div>

                    <Button type="submit" fullWidth size="lg" disabled={processing}>
                        {processing ? 'Saving changes...' : 'Save Profile Changes'}
                    </Button>

                </form>

            </div>
        </div>
    );
}
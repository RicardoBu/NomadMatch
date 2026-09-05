import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api';
import { ThemeContext } from './contextprovider';

export default function Step4EntryRecord() {
  const { data, setField } = useContext(ThemeContext);

  const [processing, setProcessing] = useState(false);
  const [errors, setErrors]         = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const maxLength = 500;

  function onBack() {
    navigate('/step3');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setProcessing(true);
    setErrors({});
    try {
      const formData = new FormData();
      
      formData.append('nome', data.nome || '');
      formData.append('email', data.email || '');
      formData.append('password', data.password || '');
      formData.append('dataNascimento', data.dataNascimento || '');
      formData.append('genero', data.genero || '');
      formData.append('generoDesejado', data.generoDesejado || '');
      // IMPORTANTE: Anexar o ficheiro sob o nome 'fotos' (coincidindo com List<MultipartFile> fotos no DTO)
    if (data.foto) {
      formData.append('fotos', data.foto);
    }
      formData.append('localizacao', data.localizacao || '');
      formData.append('descricao', data.descricao || '');
      formData.append('hobbies', data.hobbies || '');
      formData.append('tempo_estadia', data.tempo_estadia || '');
      
      // Envio dos novos campos de segurança
      formData.append('securityQuestion', data.securityQuestion || '');
      formData.append('securityAnswer', data.securityAnswer || '');
      
      await api.post('/utilizadores', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/login');
    } catch (err: any) {
      setErrors(err.response?.data?.errors ?? {});
    } finally {
      setProcessing(false);
    }
  }

  return (
    // Fundo alinhado com a página de Login (min-h-screen + bg-bg-page)
    <div className="min-h-screen bg-bg-page flex flex-col items-center justify-center p-6 font-serif relative">
      
      <div className="relative w-full max-w-md mx-auto flex flex-col items-center">
        
        {/* ─── 1. Cartão Principal (Folha de Diário) ─── */}
        <div className="relative w-full bg-card-bg p-8 md:p-10 shadow-xl border border-border-subtle -rotate-1 transition-transform hover:rotate-0">
          
          {/* Pino Vermelho (Push Pin Topo) */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-7 h-7 bg-pin rounded-full shadow-md z-20 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-red-300 opacity-60" />
          </div>

          {/* Fita-cola (Canto Inferior Direito) */}
          <div className="absolute -bottom-3 -right-3 w-20 h-6 bg-tape/40 backdrop-blur-sm -rotate-6 z-20 pointer-events-none" />

          {/* Cabeçalho */}
          <div className="text-center mb-5 mt-1">
            <span className="text-[10px] font-mono tracking-widest text-text-light uppercase block mb-1">
              Step 04
            </span>
            <h1 className="text-2xl md:text-3xl font-serif italic text-text-main mb-1">
              The Entry Record
            </h1>
            <p className="text-xs font-serif italic text-text-muted">
              Chronicle your intentions & set your safety key.
            </p>
          </div>

          {/* Divisor com Ícone de Lápis */}
          <div className="w-full h-px bg-border-subtle my-5 relative flex items-center justify-center">
            <span className="bg-card-bg px-3 text-text-light text-xs font-serif italic">
              ✎
            </span>
          </div>

          {/* Formulário */}
          <form id="entryRecordForm" onSubmit={handleSubmit} className="space-y-5">
            
            {/* Campo Descrição / Your Story */}
            <div>
              <label className="block text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1.5 text-left">
                Your Story
              </label>

              <div className="relative group">
                <textarea
                  name="descricao"
                  rows={4}
                  maxLength={maxLength}
                  value={data.descricao || ''}
                  onChange={(e) => setField('descricao', e.target.value)}
                  placeholder="Where are you coming from? Write freely, as in your own journal..."
                  required
                  className="w-full bg-transparent font-serif italic text-text-main text-xs leading-[28px] placeholder:text-stone-300 placeholder:not-italic focus:outline-none resize-none px-1"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #e7e5e4 27px, #e7e5e4 28px)',
                    lineHeight: '28px'
                  }}
                />

                <div className="text-right text-[10px] font-mono text-text-light mt-0.5">
                  <span className={(data.descricao?.length || 0) > 450 ? 'text-error font-bold' : ''}>
                    {data.descricao?.length || 0}
                  </span> / {maxLength}
                </div>
                {errors.descricao && <p className="text-xs text-error font-sans mt-1">{errors.descricao}</p>}
              </div>
            </div>

            {/* Divisor Interno */}
            <div className="w-full h-px bg-border-subtle/60 my-3" />

            {/* ─── SECÇÃO DE SEGURANÇA ─── */}
            <div className="space-y-4">
              
              {/* Aviso do propósito das perguntas de segurança */}
              <div className="p-2.5 bg-stone-50 border border-border-subtle rounded text-[11px] font-sans text-text-muted leading-relaxed text-left">
                🔒 <strong className="text-text-main font-medium">Security Recovery:</strong> This question and answer will be used to verify your identity if you ever forget your password.
              </div>

              {/* Input: Pergunta inserida pelo Utilizador */}
              <div className="text-left">
                <label className="block text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">
                  Your Security Question
                </label>
                <input
                  type="text"
                  name="securityQuestion"
                  value={data.securityQuestion || ''}
                  onChange={e => setField('securityQuestion', e.target.value)}
                  placeholder="e.g. What was the name of my first pet?"
                  required
                  className="w-full py-1.5 bg-transparent border-b border-border-subtle focus:border-border-focus text-xs font-sans outline-none transition-colors text-text-main placeholder:text-stone-300"
                />
                {errors.securityQuestion && <p className="text-xs text-error font-sans mt-1">{errors.securityQuestion}</p>}
              </div>

              {/* Input: Resposta da Pergunta de Segurança */}
              <div className="text-left">
                <label className="block text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">
                  Your Security Answer
                </label>
                <input
                  type="text"
                  name="securityAnswer"
                  value={data.securityAnswer || ''}
                  onChange={e => setField('securityAnswer', e.target.value)}
                  placeholder="Your secret answer..."
                  required
                  className="w-full py-1.5 bg-transparent border-b border-border-subtle focus:border-border-focus text-xs font-sans outline-none transition-colors text-text-main placeholder:text-stone-300"
                />
                {errors.securityAnswer && <p className="text-xs text-error font-sans mt-1">{errors.securityAnswer}</p>}
              </div>

            </div>

          </form>

        </div>

        {/* ─── 2. Botões de Navegação ─── */}
        <div className="flex justify-between items-center w-full mt-6 px-1">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 border border-stone-400 hover:bg-stone-200/50 text-text-main text-xs font-mono uppercase tracking-widest transition-colors shadow-sm flex items-center gap-1"
          >
            <span>←</span> Back
          </button>

          <button
            type="submit"
            form="entryRecordForm"
            disabled={processing}
            className="px-6 py-2.5 bg-btn-primary hover:bg-btn-hover text-white text-xs font-mono uppercase tracking-widest transition-all shadow-md flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span>{processing ? 'Processing...' : 'Create account'}</span>
            {!processing && <span className="text-sm group-hover:rotate-12 transition-transform">📌</span>}
          </button>
        </div>

        {/* ─── 3. Indicadores de Progresso ─── */}
        <div className="flex justify-center items-center gap-3 mt-6">
          <span className="w-2 h-2 bg-stone-300 rounded-full" />
          <span className="w-2 h-2 bg-stone-300 rounded-full" />
          <span className="w-2 h-2 bg-stone-300 rounded-full" />
          <span className="w-3 h-3 bg-btn-primary rounded-full" />
        </div>

      </div>

    </div>
  );
}
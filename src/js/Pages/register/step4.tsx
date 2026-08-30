import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '@/api';
import { ThemeContext } from './contextprovider';



export default function Step4EntryRecord() {
  

  const {data,setField} = useContext(ThemeContext);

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
            
             formData.append('nome', data.nome );
              formData.append('email', data.email );
              formData.append('password', data.password );
              formData.append('dataNascimento', data.dataNascimento);
              formData.append('genero', data.genero );
              formData.append('generoDesejado', data.generoDesejado );
              formData.append('fotoUrl', data.fotoUrl );
              formData.append('localizacao', data.localizacao );
              formData.append('descricao', data.descricao );
              formData.append('hobbies', data.hobbies );
              formData.append('tempo_estadia', data.tempo_estadia );
              
              
              await api.post('/utilizadores', formData);
              navigate('/login');
          } catch (err: any) {
              setErrors(err.response?.data?.errors ?? {});
          } finally {
              setProcessing(false);
          }
      }

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center">
      
      {/* ─── 1. Cartão Principal (Folha de Diário) ─── */}
      <div className="relative w-full bg-[#FFFFFF] p-8 md:p-10 shadow-xl border border-stone-200/80 -rotate-1 transition-transform hover:rotate-0">
        
        {/* Pino Vermelho (Push Pin Topo) */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-7 h-7 bg-red-800 rounded-full shadow-md z-20 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-60" />
        </div>

        {/* Fita-cola (Canto Inferior Direito) */}
        <div className="absolute -bottom-3 -right-3 w-20 h-6 bg-[#5B5641]/40 backdrop-blur-sm -rotate-6 z-20 pointer-events-none" />

        {/* Cabeçalho */}
        <div className="text-center mb-6 mt-2">
          <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase block mb-1">
            Step 04
          </span>
          <h1 className="text-3xl font-serif italic text-stone-800 mb-1">
            The Entry Record
          </h1>
          <p className="text-xs font-serif italic text-stone-500">
            Chronicle your intentions...
          </p>
        </div>

        {/* Divisor com Ícone de Lápis */}
        <div className="w-full h-px bg-stone-200 my-6 relative flex items-center justify-center">
          <span className="bg-white px-3 text-stone-400 text-xs font-serif italic">
            ✎
          </span>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-2 text-left">
              Your Story
            </label>

            {/* Textarea com Linhas Pautadas de Caderno */}
            <div className="relative group">
              <textarea
                name="descricao "
                rows={6}
                maxLength={maxLength}
                value={data.descricao}
                onChange={(e) => setField('descricao', e.target.value)}
                placeholder="Where are you coming from? Where are you going? What are you seeking in this journey? Write freely, as you would in your own journal..."
                required
                className="w-full bg-transparent font-serif italic text-stone-800 text-sm leading-[32px] placeholder:text-stone-300 placeholder:not-italic focus:outline-none resize-none px-2"
                style={{
                  backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e7e5e4 31px, #e7e5e4 32px)',
                  lineHeight: '32px'
                }}
              />

              {/* Contador de Carateres */}
              <div className="text-right text-[10px] font-mono text-stone-400 mt-1">
                <span className={data.descricao.length > 450 ? 'text-red-700 font-bold' : ''}>
                  {data.descricao.length}
                </span> / {maxLength}
              </div>
            </div>
          </div>

        </form>

      </div>

      {/* ─── 2. Botões de Navegação (Voltar e Submeter) ─── */}
      <div className="flex justify-between items-center w-full mt-8 px-2">
        {/* Botão Voltar */}
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 border border-stone-400 hover:bg-stone-100 text-stone-700 text-xs font-mono uppercase tracking-widest transition-colors shadow-sm flex items-center gap-1"
        >
          <span>←</span> Back
        </button>

        {/* Botão Pin to Wall (Submeter Formulário) */}
        <button
          type="button"
          onClick={handleSubmit}
          className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-mono uppercase tracking-widest transition-all shadow-md flex items-center gap-2 group"
        >
          <span>Create account</span>
          <span className="text-sm group-hover:rotate-12 transition-transform">📌</span>
        </button>
      </div>

      {/* ─── 3. Indicadores de Progresso (Dots) ─── */}
      <div className="flex justify-center items-center gap-3 mt-8">
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-3 h-3 bg-[#594B3F] rounded-full" />
      </div>

    </div>
  );
}
import { Input } from '@/Components/ui/input';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from './contextprovider';



// Opções de escolha para simplificar a renderização
const GENERO_OPCOES = [
  { id: 'MASCULINO', label: 'Male' },
  { id: 'FEMININO', label: 'Female' },
  { id: 'OUTRO', label: 'Other' },
];

const DESEJADO_OPCOES = [
  { id: 'MASCULINO', label: 'Men' },
  { id: 'FEMININO', label: 'Women' },
  { id: 'OUTRO', label: 'Everyone' },
];

export default function Step2Gender() {

  const {data,setField} = useContext(ThemeContext);
  
    
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.genero.length >0 && data.generoDesejado.length >0 && data.hobbies.length >0) {
      onNext();
    }
  };

  
 

  const navigate = useNavigate();

    function onNext() {
   navigate('/step3');
  }

  function onBack() {
   navigate('/step1');
  }

  return (
    <div className="relative w-full max-w-md mx-auto">

      {/* ─── 1. Cartão Estilo Scrapbook / Post-it ─── */}
      <div className="relative bg-[#F0EEE9] p-8 md:p-10 shadow-xl border border-stone-200/60 rotate-1 transition-transform hover:rotate-0">
        
        {/* Fita-cola decorativa (Topo) */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#5B5641]/30 backdrop-blur-sm -rotate-2" />

        {/* Fita-cola decorativa (Fundo) */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#5B5641]/30 backdrop-blur-sm rotate-1" />

        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase block mb-1">
            [ Step 02 ]
          </span>
          <h1 className="text-2xl md:text-3xl font-serif italic text-stone-800 mb-1">
            II. Preferences
          </h1>
          <p className="text-xs text-stone-500 font-sans">
            Tell us about yourself and who you'd like to meet.
          </p>
        </div>

        {/* Formuário */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Pergunta 1: Qual o teu género? */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-stone-600 uppercase tracking-wider text-left">
              What's your gender?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {GENERO_OPCOES.map((opcao) => (
                <button
                  key={opcao.id}
                  type="button"
                  onClick={() => setField('genero', opcao.id)}
                  className={`py-3 px-2 text-xs font-serif transition-all border ${
                    data.genero === opcao.id
                      ? 'bg-[#594B3F] text-white border-[#594B3F] shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {opcao.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pergunta 2: Quem gostarias de conhecer? */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-mono text-stone-600 uppercase tracking-wider text-left">
              Who would you like to meet?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {DESEJADO_OPCOES.map((opcao) => (
                <button
                  key={opcao.id}
                  type="button"
                  onClick={() => setField('generoDesejado', opcao.id)}
                  className={`py-3 px-2 text-xs font-serif transition-all border ${
                    data.generoDesejado === opcao.id
                      ? 'bg-[#594B3F] text-white border-[#594B3F] shadow-sm'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {opcao.label}
                </button>
              ))}
            </div>
          </div>

          <Input
                                  label="Hobbies"
                                  type="text"
                                  placeholder="Max 50 characters"
                                  maxLength={50}
                                  value={data.hobbies}
                                  onChange={(e) => setField('hobbies', e.target.value)}
                                  required
                              />


        </form>

      </div>

      {/* ─── 2. Botões de Navegação (Abaixo do cartão) ─── */}
      <div className="flex justify-between items-center mt-10 px-2">
        {/* Botão Voltar */}
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-mono uppercase tracking-widest transition-colors shadow-sm -rotate-1 flex items-center gap-1"
        >
          <span>←</span> Back
        </button>

        {/* Botão Avançar */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!data.genero || !data.generoDesejado}
          className={`px-6 py-2.5 text-xs font-mono uppercase tracking-widest transition-all shadow-md rotate-1 flex items-center gap-1 ${
            data.genero && data.generoDesejado
              ? 'bg-[#594B3F] hover:bg-[#473B31] text-white cursor-pointer'
              : 'bg-stone-300 text-stone-500 cursor-not-allowed opacity-60'
          }`}
        >
          Next Step <span>→</span>
        </button>
      </div>

      {/* ─── 3. Indicadores de Progresso (Dots) ─── */}
      <div className="flex justify-center items-center gap-3 mt-8">
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-3 h-3 bg-[#594B3F] rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
      </div>

    </div>
  );
}
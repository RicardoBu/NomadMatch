import { Input } from '@/Components/ui/input';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from './contextprovider';



export default function Step3OriginMedia() {
  

  const {data,setField} = useContext(ThemeContext);
    const [preview, setPreview] = useState<string | null>(null);

    // Se já existir uma foto no contexto, cria a URL de pré-visualização ao carregar
  useEffect(() => {
    if (data.foto instanceof File) {
      const objectUrl = URL.createObjectURL(data.foto);
      setPreview(objectUrl);

      // Limpa a URL de memória se o componente for desmontado
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [data.foto]);

  // Lógica para carregar e pré-visualizar a foto
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      
      setField('foto', file); // Guarda a URL no estado principal

      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
    }
  };

  const navigate = useNavigate();

  function onNext() {
   navigate('/step4');
  }

   function onBack() {
   navigate('/step2');
  }

  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
  
      onNext();
    
}

  return (
    <div className="relative w-full max-w-md mx-auto flex flex-col items-center">
      
      {/* ─── Cabeçalho ─── */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="h-[1px] w-6 bg-stone-300" />
          <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase">
            Step 03 of 04
          </span>
          <div className="h-[1px] w-6 bg-stone-300" />
        </div>
        <h1 className="text-3xl font-serif italic text-stone-800 -rotate-1 mb-1">
          III. The Beginnings
        </h1>
        <p className="text-xs font-serif italic text-[#594B3F]">
          Capture your essence
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-8">
        
        {/* ─── 1. Polaroid Photo Upload Container ─── */}
        <div className="relative rotate-2 transition-transform hover:rotate-0">
          
          {/* Fita-cola no topo do Polaroid */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#5B5641]/40 backdrop-blur-sm -rotate-3 z-20 pointer-events-none" />

          {/* Moldura do Polaroid */}
          <div className="bg-white p-3 pb-4 shadow-xl border border-stone-200/80 w-64 flex flex-col items-center">
            
            {/* Área da Fotografia */}
            <label className="w-full aspect-square bg-[#F5F3EE] border border-dashed border-stone-300 flex flex-col items-center justify-center cursor-pointer overflow-hidden relative group transition-colors hover:bg-stone-100">
              {preview ? (
                <img
                  src={preview}
                  alt="Profile preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-stone-400 group-hover:text-stone-600 transition-colors">
                  <span className="text-3xl mb-1">📷</span>
                  <span className="text-[11px] font-mono tracking-wider">Upload Photo</span>
                </div>
              )}

              {/* Input Invisível */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </label>

            
          </div>
        </div>

        {/* ─── 2. Luggage Tag (Localização / Current Basecamp) ─── */}
        <div className="relative mt-2 -rotate-1 w-72">
          
          {/* Fio da Etiqueta de Bagagem */}
          <div className="absolute -top-10 left-6 w-[2px] h-12 bg-stone-300 rotate-[15deg] pointer-events-none" />
          <div className="absolute -top-12 left-7 w-3 h-3 border-2 border-stone-300 rounded-full pointer-events-none" />

          {/* Corpo da Etiqueta */}
          <div className="bg-[#EAE8E3] rounded-lg p-5 shadow-md border border-stone-300/60 relative overflow-hidden flex items-center pl-6">
            
            {/* Faixa Colorida na Lateral da Etiqueta */}
            <div className="absolute top-0 bottom-0 left-0 w-2 flex flex-col">
              <div className="h-1/5 bg-red-800/80" />
              <div className="h-1/5 bg-white" />
              <div className="h-1/5 bg-[#506354]" />
              <div className="h-1/5 bg-white" />
              <div className="h-1/5 bg-red-800/80" />
            </div>

            {/* Campo de Texto de Localização */}
            <div className="w-full pl-2">
              <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-widest mb-1 text-left">
                Current Basecamp
              </label>
              <div className="relative flex items-center">
                <span className="text-stone-500 text-xs mr-2">📍</span>
                <input
                  type="text"
                  name="localizacao"
                  value={data.localizacao}
                  onChange={(e) => setField('localizacao', e.target.value)}
                  placeholder="e.g. Kyoto, Japan"
                  required
                  className="w-full bg-transparent border-b border-stone-400 text-stone-800 focus:border-stone-800 focus:outline-none pb-1 text-xs font-mono placeholder:text-stone-400 transition-colors"
                />
              </div>
            </div>

          </div>
        </div>

        <Input
                                  label="Days staying"
                                  type="number"
                                  placeholder="Max 999"
                                  min={1}
                                  max={999}
                                  value={data.tempo_estadia}
                                  onChange={(e) => setField('tempo_estadia', e.target.value)}
                                  
                              />

        {/* ─── 3. Botões de Navegação ─── */}
        <div className="flex justify-between items-center w-full mt-4 px-2">
          {/* Voltar */}
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 text-stone-600 hover:text-stone-900 text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-1"
          >
            <span>←</span> Back
          </button>

          

          {/* Avançar */}
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-mono uppercase tracking-widest transition-all shadow-md rotate-1 flex items-center gap-2"
          >
            Next Step <span>→</span>
          </button>
        </div>

      </form>

      {/* ─── 4. Indicadores de Progresso (Dots) ─── */}
      <div className="flex justify-center items-center gap-3 mt-8">
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-3 h-3 bg-[#594B3F] rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
      </div>

    </div>
  );
}
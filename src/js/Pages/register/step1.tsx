import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {ThemeContext} from './contextprovider';



export default function Step1Traveler() {
   const {data, setField} = useContext(ThemeContext);
   console.log("data",data);
  
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors]         = useState<Record<string, string>>({});
  const navigate = useNavigate();



  function onNext() {
   navigate('/step2');
  }

  
   async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setProcessing(true);
        setErrors({});
        try {
            if(data.nome.length > 0 &&
               data.email.length > 0 && 
               data.password.length > 0 &&
                data.dataNascimento.length > 0){
              
              onNext();
            };
            
        } catch (err: any) {
            setErrors(err.response?.data?.errors ?? {});
        } finally {
            setProcessing(false);
        }
    }
  return (
    <div className="relative  w-full max-w-md mx-auto   ">
      
      {/* ─── 1. Fita Cola Decorativa (Topo) ─── */}
      <div className="absolute -top-4 -left-6 w-32 h-7 bg-[#d5c4b2]/40 -rotate-12 pointer-events-none z-20" />

      {/* ─── 2. Cartão Estilo Polaroid / Scrapbook ─── */}
      <div className="relative bg-[#FFFFFF] p-8 md:p-10 shadow-xl border border-stone-200/60 -rotate-1 transition-transform hover:rotate-0">
        
        {/* Pointezinho / Alfinete Vermelho */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-6 bg-red-800 rounded-t-full shadow-md z-10" />

        {/* Cabeçalho do Stepper */}
        <div className="text-center mb-8 mt-2">
          <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase block mb-1">
            [ Registration : Step 01 ]
          </span>
          <h1 className="text-3xl font-serif italic text-stone-800 mb-1">
            I. The Traveler
          </h1>
          <p className="text-xs text-stone-500 font-sans">
            Tell us who you are.
          </p>
        </div>

        {/* Formuário de Campos */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Nome */}
          <div>
            <label className="block text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-1">
              What should we call you?
            </label>
            <input
              type="text"
              name="nome"
              value={data.nome }
              // value="Nome"
              onChange={(e) => setField('nome', e.target.value)}
              placeholder="Your full name"
              required
              className="w-full bg-transparent py-2 border-b border-stone-300 text-stone-800 placeholder:text-stone-300 focus:border-stone-800 focus:outline-none text-sm transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-1">
              What is your email?
            </label>
            <input
              type="email"
              name="email"
              value={data.email }
              // value="Email"
              onChange={(e) => setField('email', e.target.value)}
              placeholder="Current email address"
              required
              className="w-full bg-transparent py-2 border-b border-stone-300 text-stone-800 placeholder:text-stone-300 focus:border-stone-800 focus:outline-none text-sm transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-1">
              Set a password
            </label>
            <input
              type="password"
              name="password"
              value={data.password}
              // value="Password"
              onChange={e => setField('password', e.target.value)}
              placeholder="Create a password"
              required
              className="w-full bg-transparent py-2 border-b border-stone-300 text-stone-800 placeholder:text-stone-300 focus:border-stone-800 focus:outline-none text-sm transition-colors"
            />
          </div>

          {/* Data de Nascimento (Campo do teu 1º Print) */}
          <div>
            <label className="block text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-1">
              When it's your birthday?
            </label>
            <input
              type="date"
              name="dataNascimento"
              // value={data.dataNascimento}
              value={data.dataNascimento}
              onChange={e => setField('dataNascimento', e.target.value)}
              required
              className="w-full bg-transparent py-2 border-b border-stone-300 text-stone-700 focus:border-stone-800 focus:outline-none text-sm transition-colors"
            />
          </div>

          {/* Botão de Avançar */}
          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#594B3F] hover:bg-[#473B31] text-white text-xs font-mono uppercase tracking-widest transition-colors shadow-md flex items-center gap-2"
            >
              Next Step
              <span>→</span>
            </button>
          </div>

        </form>

        {/* Post-it Note Decorativo */}
        <div className="absolute -right-8 top-1/2 w-28 bg-[#d0e5d2] p-3 shadow-md rotate-6 hidden sm:block">
          <p className="text-[10px] font-mono text-stone-700 leading-tight">
            "Not all those who wander are lost."
          </p>
        </div>

      </div>

      {/* ─── 3. Indicadores de Progresso (Dots) ─── */}
      <div className="flex justify-center items-center gap-3 mt-8">
        <span className="w-3 h-3 bg-[#594B3F] rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
        <span className="w-2 h-2 bg-stone-300 rounded-full" />
      </div>

    </div>
  );
}
export default function Mission() {

  
  return (
    <div className="paper-bg text-stone-800 antialiased min-h-screen flex flex-col justify-between">

      {/* NAVBAR */}
      <header className="w-full border-b border-stone-300/60 bg-[#F8F6F0]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-stone-700 text-2xl">
              explore
            </span>

            <span className="font-serif-title text-xl font-medium tracking-tight text-stone-800">
              NomadMatch
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-mono-code text-xs uppercase tracking-widest text-stone-500">
            <a
              href="#"
              className="text-stone-900 font-bold border-b-2 border-stone-800 pb-0.5"
            >
              Mission
            </a>

            <a
              href="#"
              className="hover:text-stone-900 transition-colors"
            >
              Explore
            </a>

            <a
              href="#"
              className="hover:text-stone-900 transition-colors"
            >
              Events
            </a>

            <a
              href="#"
              className="px-4 py-1.5 border border-stone-700 text-stone-800 hover:bg-stone-800 hover:text-white transition-all"
            >
              Login
            </a>
          </nav>

        </div>
      </header>


      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-6xl mx-auto px-6 pt-16 pb-24 w-full">

        {/* Citação de Destaque Superior */}
        <div className="max-w-3xl mb-16">
          <h1 className="font-serif-title text-3xl md:text-4xl leading-tight text-stone-800">
            To travel is to discover that everyone is wrong about other countries.
            But mostly, it's about{" "}
            <span className="italic text-amber-900/80">
              finding those who prove you right.
            </span>
          </h1>
        </div>


        {/* Grelha Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">

          {/* Coluna da Esquerda */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-start">

            {/* Polaroid */}
            <div className="bg-white p-4 pb-6 shadow-xl rounded-sm border border-stone-200 -rotate-2 w-72 md:w-80 relative z-10">

              {/* Fita Cola */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-stone-300/60 -rotate-1 shadow-sm backdrop-blur-xs"></div>

              <div className="text-[9px] font-mono-code text-center text-stone-400 uppercase tracking-widest mb-2">
                Our Mission
              </div>

              <div className="aspect-square w-full bg-stone-100 overflow-hidden border border-stone-200/50">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                  alt="Digital nomads laughing in Lisbon"
                  className="w-full h-full object-cover filter contrast-[1.05] saturate-90"
                />
              </div>

              <div className="pt-4 text-center">
                <p className="font-mono-code text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                  Lisbon // Golden Hour // Oct '23
                </p>

                <p className="font-serif-title text-[10px] italic text-stone-400 mt-1">
                  Lisbon, 2023 - The beginning
                </p>
              </div>

            </div>


            {/* Post-it */}
            <div className="bg-[#F8F1D8] p-4 shadow-md rotate-3 w-52 border border-amber-200/60 text-stone-800 font-sans text-xs mt-6 lg:-mt-10 lg:ml-36 relative z-20">

              <span className="text-[9px] font-mono-code uppercase text-amber-900/60 block mb-1">
                Note to self:
              </span>

              <p className="italic text-stone-700 leading-snug">
                It wasn't the places, it was the people we met along the way.
              </p>

              <span className="material-symbols-outlined absolute bottom-1.5 right-1.5 text-stone-400 text-sm">
                push_pin
              </span>

            </div>

          </div>


          {/* Coluna da Direita */}
          <div className="lg:col-span-7 space-y-6">

            <h2 className="font-serif-title text-3xl md:text-4xl text-stone-800 tracking-tight">
              The Anti-Network
            </h2>

            <div className="space-y-4 text-stone-600 font-light leading-relaxed text-sm md:text-base">

              <p>
                We didn't build NomadMatch to be another social network.
                There are enough feeds to scroll, enough superficial connections
                to collect. We built it because we were tired of arriving in a
                new city and feeling profoundly alone despite being surrounded
                by millions.
              </p>

              <p>
                The nomad lifestyle is romanticized as endless sunsets and
                perfect laptop setups on the beach. The reality is often
                logistical headaches, time-zone math, and the quiet ache of
                missing a shared history with someone nearby.
              </p>


              {/* Citação */}
              <div className="my-6 p-6 bg-stone-200/50 border-l-2 border-stone-400 relative">

                <div className="absolute -top-2 left-4 w-8 h-3 bg-stone-300/80 rotate-2"></div>

                <p className="font-serif-title italic text-base md:text-lg text-stone-800 leading-snug">
                  "We believe that a single, meaningful conversation over cheap
                  coffee in a strange city is worth a thousand digital followers."
                </p>

              </div>


              <p>
                Our philosophy is simple: slow down. Dig deep. We use technology
                not to keep you on a screen, but to get you off it, sitting
                across from someone who understands the peculiar weight of
                living everywhere and nowhere all at once.
              </p>

            </div>


            {/* Botões */}
            <div className="pt-4 flex flex-wrap gap-4 font-mono-code text-xs uppercase tracking-widest">

              <button className="px-6 py-3 bg-[#50463C] text-white hover:bg-stone-800 transition-colors shadow-sm font-medium">
                Join the movement
              </button>

              <button className="px-6 py-3 border border-stone-600 text-stone-800 hover:bg-stone-200/60 transition-colors">
                Read our manifesto
              </button>

            </div>

          </div>

        </div>
      </main>


      {/* PILARES DA MISSÃO */}
      <section className="w-full grid-bg border-t border-stone-300/70 py-20">

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

          {/* Pilar 1 */}
          <div className="flex flex-col items-center space-y-3">

            <div className="w-20 h-20 rounded-xl bg-[#BACDBA] flex items-center justify-center text-stone-700 shadow-sm mb-2">
              <span className="material-symbols-outlined text-3xl">
                explore
              </span>
            </div>

            <h3 className="font-serif-title text-xl text-stone-800">
              Intentionality
            </h3>

            <p className="text-xs text-stone-500 font-light leading-relaxed max-w-xs">
              We design for slow, deliberate connections. Quality of interaction
              over volume of matches.
            </p>

          </div>


          {/* Pilar 2 */}
          <div className="flex flex-col items-center space-y-3">

            <div className="w-20 h-20 rounded-xl bg-[#6E674F] flex items-center justify-center text-amber-100 shadow-sm mb-2">
              <span className="material-symbols-outlined text-3xl">
                handshake
              </span>
            </div>

            <h3 className="font-serif-title text-xl text-stone-800">
              Authenticity
            </h3>

            <p className="text-xs text-stone-500 font-light leading-relaxed max-w-xs">
              No filters, no fluff. Just real travelers looking for genuine
              conversation and shared experiences.
            </p>

          </div>


          {/* Pilar 3 */}
          <div className="flex flex-col items-center space-y-3">

            <div className="w-20 h-20 rounded-xl bg-[#6B5A4B] flex items-center justify-center text-stone-200 shadow-sm mb-2">
              <span className="material-symbols-outlined text-3xl">
                public
              </span>
            </div>

            <h3 className="font-serif-title text-xl text-stone-800">
              Serendipity
            </h3>

            <p className="text-xs text-stone-500 font-light leading-relaxed max-w-xs">
              Creating the space for magic to happen. Trusting the journey to
              bring the right people at the right time.
            </p>

          </div>

        </div>
      </section>

    </div>
  );
}
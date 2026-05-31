import Sidebar from '@/Components/sidebar'
import React from 'react'

export default function TravelerProfile() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">

      {/* Coluna 1 — sidebar */}
      <Sidebar />

      {/* Coluna 2 — foto do perfil */}
      <div className="flex items-center justify-center p-6 w-80 shrink-0">
        <div className="relative w-full h-[520px] rounded-2xl overflow-hidden shadow-xl">
          <img
            src="https://i.pravatar.cc/600?img=11"
            alt="profile"
            className="w-full h-full object-cover"
          />

          {/* Nome e tagline sobre a foto */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5">
            <p className="text-white text-xl font-bold">Alex, 29</p>
            <p className="text-green-400 text-sm font-medium">✦ Passionate Explorer</p>
          </div>
        </div>
      </div>

      {/* Coluna 3 — cards de informação */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">

        {/* Card — estado atual */}
        <div className="bg-gray-800 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-sm">📍 Passing Through</span>
            </div>
            <span className="text-xs bg-gray-700 text-green-400 px-2 py-0.5 rounded-full font-medium">Active</span>
          </div>
          <div>
            <p className="text-white font-semibold">Lisbon, PT</p>
            <p className="text-gray-400 text-sm">12 days remaining in the city</p>
          </div>
          {/* Barra de progresso */}
          <div className="w-full bg-gray-700 rounded-full h-1.5">
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 h-1.5 rounded-full w-[60%]" />
          </div>
        </div>

        {/* Card — estatísticas */}
        <div className="bg-gray-800 rounded-2xl p-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-white text-2xl font-bold">42</p>
            <p className="text-gray-400 text-xs uppercase tracking-wide">Cities</p>
          </div>
          <div>
            <p className="text-green-400 text-2xl font-bold">1.2k</p>
            <p className="text-gray-400 text-xs uppercase tracking-wide">Miles</p>
          </div>
          <div>
            <p className="text-white text-2xl font-bold">8</p>
            <p className="text-gray-400 text-xs uppercase tracking-wide">Groups</p>
          </div>
          <div>
            <p className="text-white text-2xl font-bold">24</p>
            <p className="text-gray-400 text-xs uppercase tracking-wide">Matches</p>
          </div>
        </div>

        {/* Card — interesses */}
        <div className="bg-gray-800 rounded-2xl p-4 flex flex-col gap-3">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Interests</p>
          <div className="flex flex-wrap gap-2">
            {['🥾 Hiking', '💻 Coworking', '🎵 Techno', '🍜 Local Food'].map(tag => (
              <span key={tag} className="bg-gray-700 text-gray-200 text-sm px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card — idiomas */}
        <div className="bg-gray-800 rounded-2xl p-4 flex flex-col gap-3">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest">Languages</p>
          <div className="flex flex-wrap gap-2">
            {[
              { name: 'German',     active: true  },
              { name: 'English',    active: true  },
              { name: 'Portuguese', active: false },
            ].map(lang => (
              <span
                key={lang.name}
                className={`text-sm px-4 py-1.5 rounded-full font-medium border ${
                  lang.active
                    ? 'bg-purple-700 border-purple-600 text-white'
                    : 'bg-transparent border-gray-600 text-gray-400'
                }`}
              >
                {lang.name}
              </span>
            ))}
          </div>
        </div>

        {/* Card — sobre mim */}
        <div className="bg-gray-800 rounded-2xl p-4 flex flex-col gap-3">
          <p className="text-green-400 text-xs font-semibold uppercase tracking-widest">About Me</p>
          <p className="text-gray-300 text-sm leading-relaxed">
            Digital product designer currently exploring Europe. I love finding hidden techno clubs,
            scenic hiking trails, and the best specialty coffee spots. Usually working from nomad hubs
            during the day and connecting with locals in the evening. Let's grab a drink and share travel stories!
          </p>

          {/* Amigos em comum */}
          <div className="flex items-center gap-3 mt-1">
            <div className="flex">
              {[11, 22, 33].map((img, i) => (
                <img
                  key={img}
                  src={`https://i.pravatar.cc/40?img=${img}`}
                  className="w-7 h-7 rounded-full border-2 border-gray-800 object-cover"
                  style={{ marginLeft: i === 0 ? 0 : '-6px' }}
                />
              ))}
              <div
                className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-800 flex items-center justify-center text-white text-xs"
                style={{ marginLeft: '-6px' }}
              >
                +12
              </div>
            </div>
            <p className="text-gray-400 text-sm">Mutual friends in Lisbon</p>
          </div>
        </div>

      </div>

    </div>
  )
}

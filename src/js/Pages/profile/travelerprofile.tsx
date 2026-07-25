import Sidebar from '@/Components/sidebar';
import { Card, Badge, Button } from '@/Components/ui';
import {useNavigate} from 'react-router-dom';
import React from 'react';

export default function TravelerProfile() {
  const navigate = useNavigate();
  
  return (
    <div className="flex h-screen overflow-hidden">

      {/* Coluna 1 — sidebar */}
      <Sidebar />

      {/* Área principal — ocupa todo o espaço restante após a sidebar */}
      {/* 1. Esta Div serve apenas de estrutura (Grid/Flex) */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* 2. DIV EXCLUSIVA PARA O FUNDO (A tua ideia): 
              Ela fica em posição absoluta, esticada por trás de tudo */}
        <div 
          className="absolute inset-0 bg-no-repeat pointer-events-none"
          style={{
            // NOTA: Adicionámos a barra '/' antes de storage para fixar o caminho absoluto
            backgroundImage: "url('storage/fotos/nomadmatch_logo.png')", 
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(1.1) contrast(1.05)",
            zIndex: 0 // Garante que fica atrás do conteúdo
          }}
        />

        {/* 3. CONTEÚDO REAL DA PÁGINA (Com z-10 para ficar por cima do fundo) */}
        <div className="flex-1 flex overflow-hidden z-10 w-full h-full">

          {/* Foto — elemento dominante, ocupa 50% da área principal */}
          <div className="w-1/2 p-6 shrink-0">
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_8px_32px_0_rgb(0_0_0/0.10)]">
              <img
                src="https://i.pravatar.cc/600?img=11"
                alt="profile"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white text-2xl font-bold">Alex, 29</p>
                <p className="text-primary text-sm font-medium">✦ Passionate Explorer</p>
              </div>
            </div>
          </div>

          {/* Info — secundária, scrollável, ocupa os restantes 50% */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">

            {/* Card — estado atual */}
            <Card padding="sm" className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">📍 Passing Through</span>
                <Badge variant="success">Active</Badge>
              </div>
              <div>
                <p className="text-text font-semibold">Lisbon, PT</p>
                <p className="text-muted text-sm">12 days remaining in the city</p>
              </div>
              <div className="w-full bg-bg rounded-full h-1.5">
                <div className="bg-gradient-to-r from-primary to-secondary h-1.5 rounded-full w-[60%]" />
              </div>
            </Card>

            {/* Card — interesses */}
            <Card padding="sm" className="flex flex-col gap-3">
              <p className="text-muted text-xs font-semibold uppercase tracking-widest">Interests</p>
              <div className="flex flex-wrap gap-2">
                {['🥾 Hiking', '💻 Coworking', '🎵 Techno', '🍜 Local Food'].map(tag => (
                  <span key={tag} className="bg-bg text-text text-sm px-3 py-1.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>

            {/* Card — idiomas */}
            <Card padding="sm" className="flex flex-col gap-3">
              <p className="text-muted text-xs font-semibold uppercase tracking-widest">Languages</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: 'German',     active: true  },
                  { name: 'English',    active: true  },
                  { name: 'Portuguese', active: false },
                ].map(lang => (
                  <span
                    key={lang.name}
                    className={`text-sm px-4 py-1.5 rounded-full font-medium border transition-colors ${
                      lang.active
                        ? 'bg-primary/15 border-primary text-primary'
                        : 'bg-transparent border-muted/30 text-muted'
                    }`}
                  >
                    {lang.name}
                  </span>
                ))}
              </div>
            </Card>

            {/* Card — sobre mim */}
            <Card padding="sm" className="flex flex-col gap-3">
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">About Me</p>
              <p className="text-text/80 text-sm leading-relaxed">
                Digital product designer currently exploring Europe. I love finding hidden techno clubs,
                scenic hiking trails, and the best specialty coffee spots. Usually working from nomad hubs
                during the day and connecting with locals in the evening. Let's grab a drink and share travel stories!
              </p>

              <div className="flex items-center gap-3 mt-1">
                <div className="flex">
                  {[11, 22, 33].map((img, i) => (
                    <img
                      key={img}
                      src={`https://i.pravatar.cc/40?img=${img}`}
                      className="w-7 h-7 rounded-full border-2 border-surface object-cover"
                      style={{ marginLeft: i === 0 ? 0 : '-6px' }}
                    />
                  ))}
                  <div
                    className="w-7 h-7 rounded-full bg-bg border-2 border-surface flex items-center justify-center text-muted text-xs"
                    style={{ marginLeft: '-6px' }}
                  >
                    +12
                  </div>
                </div>
                <p className="text-muted text-sm">Mutual friends in Lisbon</p>
              </div>
            </Card>

            <Button variant="primary" fullWidth onClick={ () => navigate('/editprofile')} >Edit Profile</Button>

          </div>

        </div>

      </div>

    </div>
  );
}
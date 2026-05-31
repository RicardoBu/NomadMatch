import React from 'react';
import { Plane, MarkerPin01 } from '@untitledui/icons';

// Dados do utilizador — substitui pelos dados reais vindos do Laravel
type UserTripsProps = {
    currentCity:     string;
    currentCountry:  string;
    arrivedDaysAgo:  number;
    nextDestination: string;
    daysUntilNext:   number;
    nearbyNomads:    { id: number; photo: string }[];
};

export default function UserTrips({
    currentCity     = 'Lisbon',
    currentCountry  = 'PT',
    arrivedDaysAgo  = 4,
    nextDestination = 'Barcelona, ES',
    daysUntilNext   = 12,
    nearbyNomads    = [
        { id: 1, photo: 'https://i.pravatar.cc/40?img=11' },
        { id: 2, photo: 'https://i.pravatar.cc/40?img=22' },
        { id: 3, photo: 'https://i.pravatar.cc/40?img=33' },
    ],
}: Partial<UserTripsProps>) {
    return (
        <>
        
        <div className="flex flex-col gap-4 w-72">

            <h2 className="text-white font-semibold text-base">Your Current Trip</h2>

            {/* Card — viagem atual */}
            <div className="rounded-2xl overflow-hidden bg-gray-800">

                {/* Placeholder do mapa */}
                <div className="h-32 bg-gray-700 flex items-center justify-center">
                    <MarkerPin01 className="w-8 h-8 text-gray-500" />
                </div>

                {/* Info da cidade */}
                <div className="p-4">
                    <p className="text-gray-400 text-xs">Arrived {arrivedDaysAgo} days ago</p>
                    <p className="text-white font-bold text-lg">{currentCity}, {currentCountry}</p>
                </div>

            </div>

            {/* Card — próximo destino */}
            <div className="rounded-2xl bg-gray-800 p-4 flex items-center gap-3">

                <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center shrink-0">
                    <Plane className="w-4 h-4 text-white" />
                </div>

                <div>
                    <p className="text-gray-400 text-xs">Next Destination</p>
                    <p className="text-white text-sm font-medium">
                        {nextDestination} (In {daysUntilNext} days)
                    </p>
                </div>

            </div>

            {/* Nomads próximos */}
            <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-3">
                    Active Nomads Nearby
                </p>

                <div className="flex items-center">
                    {/* Avatares sobrepostos */}
                    {nearbyNomads.map((nomad, index) => (
                        <img
                            key={nomad.id}
                            src={nomad.photo}
                            alt="nomad"
                            className="w-9 h-9 rounded-full border-2 border-gray-900 object-cover"
                            style={{ marginLeft: index === 0 ? 0 : '-8px' }}
                        />
                    ))}

                    {/* Contador de nomads adicionais */}
                    <div
                        className="w-9 h-9 rounded-full bg-gray-700 border-2 border-gray-900 flex items-center justify-center text-white text-xs font-medium"
                        style={{ marginLeft: '-8px' }}
                    >
                        +12
                    </div>
                </div>
            </div>

        </div>
        </>
    );
}

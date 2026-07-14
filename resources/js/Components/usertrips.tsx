import React from 'react';
import { Plane, MarkerPin01 } from '@untitledui/icons';
import { Card } from '@/Components/ui';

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
        <div className="flex flex-col gap-4 w-72"
         >

            <h2 className="text-text font-semibold text-base">Your Current Trip</h2>

            {/* Card — viagem atual */}
            <Card padding="none" className="overflow-hidden">
                {/* <div className="h-32 bg-bg flex items-center justify-center">
                    <MarkerPin01 className="w-8 h-8 text-muted" />
                </div> */}
                <div className="p-4">
                    <p className="text-muted text-xs">Arrived {arrivedDaysAgo} days ago</p>
                    <p className="text-text font-bold text-lg">{currentCity}, {currentCountry}</p>
                </div>
            </Card>

            {/* Card — próximo destino */}
            <Card padding="sm" className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Plane className="w-4 h-4 text-white" />
                </div>
                <div>
                    <p className="text-muted text-xs">Next Destination</p>
                    <p className="text-text text-sm font-medium">
                        {nextDestination} (In {daysUntilNext} days)
                    </p>
                </div>
            </Card>

            {/* Nomads próximos */}
            <div>
                <p className="text-muted text-xs font-semibold uppercase tracking-wide mb-3">
                    Active Nomads Nearby
                </p>
                <div className="flex items-center">
                    {nearbyNomads.map((nomad, index) => (
                        <img
                            key={nomad.id}
                            src={nomad.photo}
                            alt="nomad"
                            className="w-9 h-9 rounded-full border-2 border-surface object-cover"
                            style={{ marginLeft: index === 0 ? 0 : '-8px' }}
                        />
                    ))}
                    <div
                        className="w-9 h-9 rounded-full bg-bg border-2 border-surface flex items-center justify-center text-muted text-xs font-medium"
                        style={{ marginLeft: '-8px' }}
                    >
                        +12
                    </div>
                </div>
            </div>

        </div>
    );
}

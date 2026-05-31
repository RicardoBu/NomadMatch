import React from 'react';
import Sidebar from '@/Components/sidebar';

// ─── Dados de exemplo ────────────────────────────────────────────────────────

const matches = [
    { id: 1, name: 'Elena', age: 26, location: 'Prague, Czechia',  photo: 'https://i.pravatar.cc/300?img=47', online: true  },
    { id: 2, name: 'Sofia', age: 29, location: 'Lisbon, Portugal', photo: 'https://i.pravatar.cc/300?img=45', online: false },
    { id: 3, name: 'Maya',  age: 24, location: 'Tokyo, Japan',     photo: 'https://i.pravatar.cc/300?img=44', online: false },
];

const messages = [
    { id: 1, name: 'Elena', time: '2 min ago',  text: "Hey! Loved your photos of Bali. Are you still there or mo...", photo: 'https://i.pravatar.cc/40?img=47', unread: true  },
    { id: 2, name: 'Sofia', time: '1 hour ago', text: "That rooftop bar in Lisbon is incredible! We should definit...", photo: 'https://i.pravatar.cc/40?img=45', unread: false },
    { id: 3, name: 'Lucas', time: '4 hours ago',text: "Are you joining the Berlin nomad meetup tomorrow night?",     photo: 'https://i.pravatar.cc/40?img=11', unread: false },
];

const meetups = [
    {
        id: 1,
        title: 'Digital Nomad Rooftop Mixer',
        location: 'Sky Bar, Berlin',
        badge: 'TONIGHT',
        photo: 'https://images.unsplash.com/photo-1519671282429-b44b82b1e5af?w=400&q=80',
        attendees: ['https://i.pravatar.cc/32?img=11', 'https://i.pravatar.cc/32?img=22'],
        extra: 12,
    },
    {
        id: 2,
        title: 'Sunrise Yoga & Coffee',
        location: 'Spree River Park',
        badge: 'TOMORROW',
        photo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
        attendees: ['https://i.pravatar.cc/32?img=33'],
        extra: 8,
    },
];

// ─── Página ──────────────────────────────────────────────────────────────────

export default function MatchesEvents() {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-900">

            {/* Coluna 1 — sidebar */}
            <Sidebar />

            {/* Coluna 2 — matches e mensagens */}
            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">

                {/* New Matches */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-white text-2xl font-bold">New Matches</h2>
                        <a href="#" className="text-gray-400 text-sm hover:text-purple-400">View All</a>
                    </div>

                    <div className="flex gap-4">
                        {matches.map(match => (
                            <div key={match.id} className="relative w-56 h-72 rounded-2xl overflow-hidden shadow-lg shrink-0 cursor-pointer">
                                <img src={match.photo} alt={match.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                {/* Indicador online */}
                                {match.online && (
                                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/40 rounded-full px-2 py-1">
                                        <div className="w-2 h-2 rounded-full bg-green-400" />
                                        <span className="text-white text-xs">Online</span>
                                    </div>
                                )}

                                <div className="absolute bottom-4 left-4">
                                    <p className="text-white font-bold text-lg">{match.name}, {match.age}</p>
                                    <p className="text-gray-300 text-sm">{match.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Messages */}
                <section>
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="text-white text-2xl font-bold">Messages</h2>
                        <span className="bg-purple-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                            3 New
                        </span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-colors ${
                                    msg.unread
                                        ? 'bg-gray-800 border border-purple-700'
                                        : 'bg-gray-800 hover:bg-gray-750'
                                }`}
                            >
                                {/* Avatar */}
                                <div className="relative shrink-0">
                                    <img src={msg.photo} alt={msg.name} className="w-12 h-12 rounded-full object-cover" />
                                    {msg.unread && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-800" />
                                    )}
                                </div>

                                {/* Texto */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <p className="text-white font-semibold text-sm">{msg.name}</p>
                                        <p className="text-gray-500 text-xs shrink-0">{msg.time}</p>
                                    </div>
                                    <p className="text-gray-400 text-sm truncate">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            {/* Coluna 3 — local meetups */}
            <div className="w-80 shrink-0 overflow-y-auto p-6 flex flex-col gap-4 border-l border-gray-800">

                <div className="flex items-center justify-between">
                    <h2 className="text-white text-2xl font-bold">Local Meetups</h2>
                    <a href="#" className="text-purple-400 text-sm hover:text-purple-300">Explore</a>
                </div>

                {meetups.map(meetup => (
                    <div key={meetup.id} className="bg-gray-800 rounded-2xl overflow-hidden">

                        {/* Foto do evento */}
                        <div className="relative h-36">
                            <img src={meetup.photo} alt={meetup.title} className="w-full h-full object-cover" />
                            <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                                {meetup.badge}
                            </span>
                        </div>

                        {/* Info */}
                        <div className="p-4 flex flex-col gap-3">
                            <div>
                                <p className="text-white font-semibold text-sm">{meetup.title}</p>
                                <p className="text-gray-400 text-xs mt-0.5">📍 {meetup.location}</p>
                            </div>

                            <div className="flex items-center justify-between">
                                {/* Avatares */}
                                <div className="flex items-center">
                                    {meetup.attendees.map((photo, i) => (
                                        <img
                                            key={i}
                                            src={photo}
                                            className="w-7 h-7 rounded-full border-2 border-gray-800 object-cover"
                                            style={{ marginLeft: i === 0 ? 0 : '-6px' }}
                                        />
                                    ))}
                                    <div
                                        className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-800 flex items-center justify-center text-white text-xs"
                                        style={{ marginLeft: '-6px' }}
                                    >
                                        +{meetup.extra}
                                    </div>
                                </div>

                                <button className="bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium px-4 py-1.5 rounded-full transition-colors">
                                    Join
                                </button>
                            </div>
                        </div>

                    </div>
                ))}

                {/* Host a Meetup */}
                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-gray-700 text-gray-300 text-sm hover:bg-gray-800 transition-colors">
                    <span className="text-lg">⊕</span>
                    Host a Meetup
                </button>

            </div>

        </div>
    );
}

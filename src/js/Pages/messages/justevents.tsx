import { useState } from "react";
import Sidebar from "@/Pages/discover/sidebar";
import { Card, Badge, Button } from "@/Components/ui";

const categories = ["All", "Mixers", "Workshops", "Outdoor", "Cultural"];

const events = [
    {
        id: 1,
        title: "Digital Nomad Rooftop Mixer",
        category: "Mixers",
        location: "Sky Bar, Berlin",
        date: "Tonight · 8:00 PM",
        badge: "TONIGHT",
        photo: "/images/rooftop.jpg",
        attendees: [
            "https://i.pravatar.cc/32?img=11",
            "https://i.pravatar.cc/32?img=22",
            "https://i.pravatar.cc/32?img=33",
        ],
        extra: 12,
        description:
            "Connect with remote workers and entrepreneurs in one of Berlin's most iconic rooftop spots. Drinks, networking, and good vibes guaranteed.",
        going: true,
    },
    {
        id: 2,
        title: "Sunrise Yoga & Coffee",
        category: "Outdoor",
        location: "Spree River Park, Berlin",
        date: "Tomorrow · 7:00 AM",
        badge: "TOMORROW",
        photo: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        attendees: [
            "https://i.pravatar.cc/32?img=44",
            "https://i.pravatar.cc/32?img=55",
        ],
        extra: 8,
        description:
            "Start your day with an energizing yoga session by the river, followed by specialty coffee and conversations with fellow nomads.",
        going: false,
    },
    {
        id: 3,
        title: "Remote Work Productivity Workshop",
        category: "Workshops",
        location: "Factory Berlin, Mitte",
        date: "Sat · 2:00 PM",
        badge: "SAT",
        photo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        attendees: [
            "https://i.pravatar.cc/32?img=66",
            "https://i.pravatar.cc/32?img=77",
            "https://i.pravatar.cc/32?img=88",
        ],
        extra: 21,
        description:
            "Learn time management strategies, deep work techniques, and the best tools for async collaboration from experienced remote workers.",
        going: false,
    },
    {
        id: 4,
        title: "Street Food & Culture Walk",
        category: "Cultural",
        location: "Neukölln, Berlin",
        date: "Sun · 12:00 PM",
        badge: "SUN",
        photo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
        attendees: [
            "https://i.pravatar.cc/32?img=11",
            "https://i.pravatar.cc/32?img=33",
        ],
        extra: 5,
        description:
            "Explore the most vibrant neighbourhood in Berlin with local guides, tasting street food from around the world along the way.",
        going: false,
    },
];

const goingPeople = [
    {
        name: "Elena",
        photo: "https://i.pravatar.cc/40?img=47",
        location: "Prague",
    },
    {
        name: "Lucas",
        photo: "https://i.pravatar.cc/40?img=11",
        location: "Berlin",
    },
    {
        name: "Sofia",
        photo: "https://i.pravatar.cc/40?img=45",
        location: "Lisbon",
    },
    {
        name: "Maya",
        photo: "https://i.pravatar.cc/40?img=44",
        location: "Tokyo",
    },
];

export default function JustEvents() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedEvent, setSelectedEvent] = useState(events[0]);
    const [goingState, setGoingState] = useState<Record<number, boolean>>(
        Object.fromEntries(events.map((e) => [e.id, e.going])),
    );

    const filtered =
        activeCategory === "All"
            ? events
            : events.filter((e) => e.category === activeCategory);

    const toggleGoing = (id: number) =>
        setGoingState((prev) => ({ ...prev, [id]: !prev[id] }));

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Coluna 1 — sidebar, fundo sólido, sem imagem */}
            <div className="bg-surface shrink-0">
                <Sidebar />
            </div>

            {/* Wrapper das colunas 2 e 3 — imagem de fundo partilhada */}
            <div className="flex flex-1 relative overflow-hidden">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage: "url('/images/nomadmatch_logo.png')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        opacity: 1,
                        filter: "saturate(1.1) contrast(1.05)",
                    }}
                />
                {/* Camada de contraste — deixa a imagem visível mas garante legibilidade do texto */}
                <div className="absolute inset-0 bg-bg/10 pointer-events-none" />

                {/* Coluna 2 — lista de eventos */}
                <div className="relative z-10 flex-1 overflow-y-auto p-8 flex flex-col gap-6">
                    {/* Cabeçalho */}
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-text text-3xl font-bold">
                                Events
                            </h1>
                            <span className="inline-flex items-center gap-1.5 w-fit text-primary text-xs font-semibold bg-primary/10 px-2.5 py-1 rounded-full">
                                📍 Happening near you · Berlin
                            </span>
                        </div>
                        <Button size="sm">＋ Host an Event</Button>
                    </div>

                    {/* Filtros de categoria */}
                    <div className="flex gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                    activeCategory === cat
                                        ? "bg-primary text-white"
                                        : "bg-surface text-muted hover:bg-bg hover:text-text shadow-sm"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Evento em destaque */}
                    {filtered.length > 0 && (
                        <div
                            className="relative h-56 rounded-2xl overflow-hidden cursor-pointer shrink-0 shadow-[0_1px_4px_0_rgb(0_0_0/0.06),0_4px_16px_0_rgb(0_0_0/0.08)]"
                            onClick={() => setSelectedEvent(filtered[0])}
                        >
                            <img
                                src={filtered[0].photo}
                                alt={filtered[0].title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                            {/* Categoria */}
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <Badge variant="primary">
                                    {filtered[0].badge}
                                </Badge>
                                <span className="text-white/90 text-xs font-medium bg-black/30 px-2 py-0.5 rounded-full">
                                    {filtered[0].category}
                                </span>
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                                <div>
                                    <p className="text-white text-xl font-bold">
                                        {filtered[0].title}
                                    </p>
                                    <p className="text-white/70 text-sm mt-0.5">
                                        📍 {filtered[0].location}
                                    </p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleGoing(filtered[0].id);
                                    }}
                                    className={`shrink-0 text-sm font-semibold px-4 py-2 rounded-full transition-colors ${
                                        goingState[filtered[0].id]
                                            ? "bg-success text-white"
                                            : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                                    }`}
                                >
                                    {goingState[filtered[0].id]
                                        ? "✓ Going"
                                        : "Join"}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Lista de eventos */}
                    <div className="flex flex-col gap-3">
                        {filtered.slice(1).map((event) => (
                            <Card
                                key={event.id}
                                padding="none"
                                onClick={() => setSelectedEvent(event)}
                                className={`flex gap-4 p-4 cursor-pointer transition-colors ${
                                    selectedEvent.id === event.id
                                        ? "border border-primary/40"
                                        : ""
                                }`}
                            >
                                {/* Foto */}
                                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                    <img
                                        src={event.photo}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-1.5 left-1.5 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                        {event.badge}
                                    </span>
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                                    <p className="text-text font-semibold text-sm">
                                        {event.title}
                                    </p>
                                    <p className="text-muted text-xs">
                                        📍 {event.location}
                                    </p>
                                    <p className="text-muted text-xs">
                                        🕐 {event.date}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <div className="flex">
                                            {event.attendees
                                                .slice(0, 3)
                                                .map((photo, i) => (
                                                    <img
                                                        key={i}
                                                        src={photo}
                                                        className="w-5 h-5 rounded-full border-2 border-surface object-cover"
                                                        style={{
                                                            marginLeft:
                                                                i === 0
                                                                    ? 0
                                                                    : "-4px",
                                                        }}
                                                    />
                                                ))}
                                        </div>
                                        <span className="text-muted text-xs">
                                            +{event.extra} going
                                        </span>
                                    </div>
                                </div>

                                {/* Botão */}
                                <div className="shrink-0 flex items-center">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleGoing(event.id);
                                        }}
                                        className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                                            goingState[event.id]
                                                ? "bg-success/15 text-success border border-success/30"
                                                : "bg-primary text-white hover:bg-primary/95 shadow-sm"
                                        }`}
                                    >
                                        {goingState[event.id]
                                            ? "✓ Going"
                                            : "Join"}
                                    </button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Coluna 3 — detalhes do evento */}
                <div className="relative z-10 w-80 shrink-0 overflow-y-auto p-6 flex flex-col gap-5 bg-surface/30 backdrop-blur-md border-l border-muted/15 shadow-[-2px_0_12px_0_rgb(0_0_0/0.04)]">
                    {/* Foto do evento */}
                    <div className="relative h-44 rounded-2xl overflow-hidden ">
                        <img
                            src={selectedEvent.photo}
                            alt={selectedEvent.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                            <Badge variant="primary">
                                {selectedEvent.badge}
                            </Badge>
                            <span className="text-white/90 text-xs bg-black/30 px-2 py-0.5 rounded-full">
                                {selectedEvent.category}
                            </span>
                        </div>
                        {/* Ícone de mais informação */}
                        <button className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/40 text-white text-xs flex items-center justify-center hover:bg-black/60 transition-colors">
                            i
                        </button>
                    </div>

                    {/* Título e info */}
                    <div className="flex flex-col gap-1">
                        <p className="text-text font-bold text-lg leading-tight">
                            {selectedEvent.title}
                        </p>
                        <p className="text-muted text-sm">
                            📍 {selectedEvent.location}
                        </p>
                        <p className="text-muted text-sm">
                            🕐 {selectedEvent.date}
                        </p>
                    </div>

                    {/* Botão principal de adesão */}
                    <Button
                        onClick={() => toggleGoing(selectedEvent.id)}
                        fullWidth
                        size="lg"
                        className={`font-bold transition-all ${
                            goingState[selectedEvent.id]
                                ? "bg-emerald-500/20 text-emerald-950 border border-emerald-500/30 hover:bg-emerald-500/30"
                                : "bg-primary text-white hover:opacity-95"
                        }`}
                    >
                        {goingState[selectedEvent.id]
                            ? "✓ You're Going!"
                            : "Join Event"}
                    </Button>

                    {/* Descrição */}
                    <div className="flex flex-col gap-2">
                        <p className="text-muted text-xs font-semibold uppercase tracking-widest">
                            About
                        </p>
                        <p className="text-text text-sm leading-relaxed">
                            {selectedEvent.description}
                        </p>
                    </div>

                    {/* Quem vai */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <p className="text-muted text-xs font-semibold uppercase tracking-widest">
                                Who's Going
                            </p>
                            <span className="text-primary text-xs font-medium">
                                +{selectedEvent.extra} more
                            </span>
                        </div>

                        <div className="flex flex-col gap-2">
                            {goingPeople.map((person) => (
                                <Card
                                    key={person.name}
                                    padding="none"
                                    className="flex items-center gap-3 p-2.5 bg-bg/60"
                                >
                                    <img
                                        src={person.photo}
                                        alt={person.name}
                                        className="w-9 h-9 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="text-text text-sm font-medium">
                                            {person.name}
                                        </p>
                                        <p className="text-muted text-xs">
                                            📍 {person.location}
                                        </p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <Button variant="primary" fullWidth>
                        ↗ Share Event
                    </Button>
                </div>
            </div>
        </div>
    );
}

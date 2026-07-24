import React, { useState } from 'react';
import {
    HomeLine,
    CheckDone01,
    PieChart03,
    Users01,
    ChevronDown,
    Settings01,
    LogOut01,
} from "@untitledui/icons";

// ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ────────
// import { Link, usePage, router } from '@inertiajs/react';

// ─── Spring Boot (ativo) ──────────────────────────────────────────────────────
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '@/api';

type NavItem = {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    href?: string;
    badge?: number;
    children?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
    { label: "Discover", icon: HomeLine,    href: "/main"        },
    { label: "Matches",  icon: CheckDone01, href: "/matches", badge: 10 },
    { label: "Events",   icon: PieChart03,  href: "/events"  },
    { label: "Profile",  icon: Users01,     href: "/profile" },
];

export default function Sidebar() {
    // ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel) ──
    // const { url, props } = usePage();
    // const nome = props.utilizador_nome as string | null;
    // const isActive = (href: string) =>
    //     href === '/' ? url === '/' : url.startsWith(href);

    // ─── Spring Boot (ativo) ──────────────────────────────────────────────────
    // O nome é guardado no localStorage após o login
    const location = useLocation();
    const navigate  = useNavigate();
    const nome      = localStorage.getItem('nome');

    const isActive = (href: string) =>
        href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

    const [openItem, setOpenItem] = useState<string | null>(null);

    async function logout() {
        // ─── Laravel / Inertia (comentado — descomentar para voltar ao Laravel)
        // router.post('/logout');

        // ─── Spring Boot (ativo) ──────────────────────────────────────────────
        // Endpoint esperado: POST /api/auth/logout → 200 OK
        try {
            await api.post('/auth/logout');
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('nome');
            navigate('/login');
        }
    }

    return (
        <div className="w-64 h-screen bg-surface border-r border-muted/20 flex flex-col p-4 gap-4 shrink-0">

            {/* Logo */}
            <div className="flex items-center gap-3 px-2 py-1">
                <img
                    src="storage/fotos/nomadmatch_logo.png"
                    alt="NomadMatch logo"
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <span className="font-bold text-text text-base">NomadMatch</span>
            </div>

            {/* Navegação */}
            <nav className="flex flex-col gap-1 flex-1">
                {navItems.map((item) => (
                    <div key={item.label}>
                        {item.href ? (
                            // Laravel / Inertia usava: <Link href={item.href}>
                            // React Router usa "to" em vez de "href"
                            <Link
                                to={item.href}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                                    isActive(item.href)
                                        ? 'bg-primary/10 text-primary font-semibold'
                                        : 'text-text hover:bg-bg'
                                }`}
                            >
                                <item.icon className={`w-5 h-5 shrink-0 ${isActive(item.href) ? 'text-primary' : 'text-muted'}`} />
                                <span className="flex-1 text-left">{item.label}</span>
                                {item.badge && (
                                    <span className="text-xs bg-secondary/15 text-secondary font-semibold px-2 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        ) : (
                            <button
                                onClick={() => item.children && setOpenItem(openItem === item.label ? null : item.label)}
                                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-text hover:bg-bg text-sm transition-colors"
                            >
                                <item.icon className="w-5 h-5 text-muted shrink-0" />
                                <span className="flex-1 text-left">{item.label}</span>
                                {item.children && (
                                    <ChevronDown className={`w-4 h-4 text-muted transition-transform duration-200 ${openItem === item.label ? 'rotate-180' : ''}`} />
                                )}
                            </button>
                        )}

                        {item.children && openItem === item.label && (
                            <div className="ml-8 flex flex-col gap-1 mt-1">
                                {item.children.map((child) => (
                                    <a key={child.label} href={child.href} className="px-3 py-2 rounded-lg text-muted hover:bg-bg text-sm transition-colors">
                                        {child.label}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>

            {/* Fundo do sidebar */}
            <div className="flex flex-col gap-1">
                <hr className="border-muted/20 mb-1" />

                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-text hover:bg-bg text-sm transition-colors">
                    <Settings01 className="w-5 h-5 text-muted shrink-0" />
                    <span>Settings</span>
                </button>

                {nome && (
                    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-bg">
                        <Users01 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm font-medium text-text truncate">{nome}</span>
                    </div>
                )}

                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-error hover:bg-error/10 text-sm transition-colors"
                >
                    <LogOut01 className="w-5 h-5 shrink-0" />
                    <span>Logout</span>
                </button>

                <button className="w-full mt-2 py-2.5 rounded-lg text-white text-sm font-semibold bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity">
                    Connect Now
                </button>
            </div>

        </div>
    );
}

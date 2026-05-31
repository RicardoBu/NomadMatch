import React, { useState } from 'react';
import {
    HomeLine,
    CheckDone01,
    PieChart03,
    Users01,
    ChevronDown,
    SearchLg,
    Settings01,
    HelpCircle,
} from "@untitledui/icons";

type NavItem = {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    children?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
    {
        label: "Discover",
        icon: HomeLine,
        
    },
    
    { label: "Matches", icon: CheckDone01, badge: 10 },
    { label: "Events", icon: PieChart03 },
    { label: "Profile", icon: Users01 },
];

export default function Sidebar() {
    const [openItem, setOpenItem] = useState<string | null>(null);

    const toggle = (label: string) => {
        setOpenItem(openItem === label ? null : label);
    };

    return (
        <div className="w-64 h-screen bg-gray-900 border-r border-gray-800 flex flex-col p-4 gap-4 shrink-0">

            {/* Logo */}
            <div className="flex items-center gap-3 px-2 py-1">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-500" />
                <span className="font-bold text-white text-base">NomadMatch</span>
            </div>

            {/* Navegação */}
            <nav className="flex flex-col gap-1 flex-1">
                {navItems.map((item) => (
                    <div key={item.label}>

                        <button
                            onClick={() => item.children && toggle(item.label)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 text-sm"
                        >
                            <item.icon className="w-5 h-5 text-gray-400 shrink-0" />
                            <span className="flex-1 text-left">{item.label}</span>

                            {item.badge && (
                                <span className="text-xs border border-gray-700 rounded-full px-2 py-0.5 text-gray-400">
                                    {item.badge}
                                </span>
                            )}

                            {item.children && (
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                                        openItem === item.label ? "rotate-180" : ""
                                    }`}
                                />
                            )}
                        </button>

                        {item.children && openItem === item.label && (
                            <div className="ml-8 flex flex-col gap-1 mt-1">
                                {item.children.map((child) => (
                                    <a
                                        key={child.label}
                                        href={child.href}
                                        className="px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800 text-sm"
                                    >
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
                <hr className="border-gray-800 mb-1" />

                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 text-sm">
                    <Settings01 className="w-5 h-5 text-gray-400 shrink-0" />
                    <span>Settings</span>
                </button>

                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 text-sm">
                    <HelpCircle className="w-5 h-5 text-gray-400 shrink-0" />
                    <span>Support</span>
                </button>

                <button className="w-full mt-2 py-2.5 rounded-lg text-white text-sm font-semibold bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 transition-opacity">
                    Connect Now
                </button>
            </div>

        </div>
    );
}

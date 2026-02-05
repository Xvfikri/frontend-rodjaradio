'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    Home,
    PlayCircle,
    Radio,
    Star,
    Newspaper,
    LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
    { name: 'HOME', href: '/', icon: Home },
    { name: 'STREAMING RADIO', href: '/listen', icon: PlayCircle },
    { name: 'PROGRAM', href: '/programs', icon: Radio },
    { name: 'RATE CARD', href: '/rate-card', icon: Star },
    { name: 'News', href: '/news', icon: Newspaper },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-80 min-h-screen bg-[#FFFBEB] flex flex-col px-6 py-8 border-r border-amber-100 shadow-sm">
            {/* Logo and Grid Button */}
            <div className="flex items-start justify-between mb-12">
                <div className="relative w-40 h-16">
                    <Image
                        src="/images/logo.png"
                        alt="Radio Rodja Logo"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>
                <button className="bg-[#FF8A00] p-2 rounded-lg shadow-md hover:bg-[#E67C00] transition-colors">
                    <LayoutGrid className="text-white w-6 h-6" />
                </button>
            </div>

            {/* Menu Label */}
            <div className="mb-6 px-4">
                <span className="text-[#9CA3AF] font-bold text-sm uppercase tracking-wider">
                    Menu Fm
                </span>
            </div>

            {/* Navigation Menu */}
            <nav className="flex flex-col space-y-4">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center space-x-4 px-6 py-4 rounded-xl font-bold transition-all duration-200",
                                isActive
                                    ? "bg-[#FF8A00] text-white shadow-lg shadow-orange-200 scale-[1.02]"
                                    : "text-black hover:bg-amber-100/50"
                            )}
                        >
                            <Icon className={cn("w-6 h-6", isActive ? "text-white" : "text-black")} />
                            <span className="text-base tracking-wide uppercase">{item.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </aside>
    );
}

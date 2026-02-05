'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function SplashScreen() {
    const [isVisible, setIsVisible] = useState(true);
    const [shouldRender, setShouldRender] = useState(true);

    useEffect(() => {
        // Enforce a minimum display time of 3 seconds
        const timer = setTimeout(() => {
            setIsVisible(false);
            // Wait for fade-out animation before unmounting
            setTimeout(() => setShouldRender(false), 500);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (!shouldRender) return null;

    return (
        <div
            className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#FFFBEB] overflow-hidden transition-opacity duration-500 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
        >
            {/* Background Pattern */}
            <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: 'url(/images/loading-pattern.png)',
                    backgroundSize: '600px',
                    backgroundRepeat: 'repeat',
                }}
            ></div>

            {/* Central Animated Logo */}
            <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-64 h-32 animate-pulse transition-all duration-1000">
                    <Image
                        src="/images/logo.png"
                        alt="Radio Rodja Logo"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Optional Loading Spinner */}
                <div className="mt-8 flex space-x-2">
                    <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-3 h-3 bg-[#FF8A00] rounded-full animate-bounce"></div>
                </div>
            </div>

            {/* Background Text Accents */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
                <span className="absolute top-[20%] left-[10%] text-6xl font-black text-black/5 rotate-[-25deg]">RADIO</span>
                <span className="absolute bottom-[20%] right-[10%] text-6xl font-black text-black/5 rotate-[-25deg]">RADIO</span>
            </div>
        </div>
    );
}

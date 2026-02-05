import Image from 'next/image';

export default function Loading() {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFFBEB] overflow-hidden">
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

            {/* Background Text Accents (as seen in design) */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
                <span className="absolute top-[20%] left-[10%] text-6xl font-black text-black/5 rotate-[-25deg]">RADIO</span>
                <span className="absolute bottom-[20%] right-[10%] text-6xl font-black text-black/5 rotate-[-25deg]">RADIO</span>
            </div>
        </div>
    );
}

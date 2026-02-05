'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useMetadata } from '@/hooks/useMetadata';
import { useStreamStatus } from '@/hooks/useStreamStatus';
import { Play, Pause, Volume2, Radio } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ListenPage() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.7);
    const { metadata, isLoading: metadataLoading } = useMetadata();
    const { status } = useStreamStatus();

    const streamUrl = process.env.NEXT_PUBLIC_STREAM_URL && process.env.NEXT_PUBLIC_STREAM_URL !== 'http://localhost:8000/stream'
        ? process.env.NEXT_PUBLIC_STREAM_URL
        : '/audio/hindia.mp3';

    const togglePlay = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            // Re-load the source if it failed previously
            if (audioRef.current.readyState === 0) {
                audioRef.current.load();
            }
            audioRef.current.play().catch(err => {
                console.error('Playback failed:', err);
                setIsPlaying(false);
            });
            setIsPlaying(true);
        }
    };

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    return (
        <div className="flex flex-col space-y-12">
            {/* Header / Title Bar */}
            <div className="relative w-full h-[60px] flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#FF8A00]"></div>
                </div>
                <div className="relative z-10 bg-[#FF8A00] px-16 py-2 rounded-lg shadow-md">
                    <span className="text-white font-bold text-lg uppercase tracking-wider">Streaming Radio</span>
                </div>
            </div>

            {/* Content Section */}
            <div className="bg-[#FFFBEB] p-12 rounded-[32px] border border-amber-50">
                <div className="flex flex-col items-center space-y-12">
                    {/* Featured Illustration */}
                    <div className="relative w-full max-w-md aspect-square rounded-[32px] overflow-hidden shadow-xl border-4 border-white bg-gray-100">
                        <Image
                            src="/images/banner1.png"
                            alt="Streaming Illustration"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Metadata Detail (Small overlap with design or just Below) */}
                    <div className="text-center space-y-2">
                        {status?.isOnline ? (
                            <div className="flex items-center justify-center space-x-2 text-green-600 font-bold mb-4">
                                <Radio className="w-5 h-5 animate-pulse" />
                                <span className="uppercase tracking-widest text-sm">On Air</span>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center space-x-2 text-red-500 font-bold mb-4">
                                <span className="uppercase tracking-widest text-sm">Offline</span>
                            </div>
                        )}

                        {metadataLoading ? (
                            <div className="h-8 w-48 bg-gray-100 animate-pulse rounded mx-auto" />
                        ) : metadata ? (
                            <>
                                <h2 className="text-2xl font-bold text-gray-900">{metadata.title}</h2>
                                <p className="text-lg text-gray-500 font-medium">{metadata.artist}</p>
                            </>
                        ) : (
                            <h2 className="text-2xl font-bold text-gray-900">Program Radio Rodja</h2>
                        )}
                    </div>

                    {/* Player Controls matching Streaming Radio.png */}
                    <div className="w-full max-w-2xl bg-transparent flex items-center space-x-6">
                        {/* Play/Pause Button */}
                        <button
                            onClick={togglePlay}
                            className="bg-[#FFD646] p-4 rounded-xl shadow-md hover:bg-amber-400 transition-all transform active:scale-95 shrink-0"
                            disabled={!status?.isOnline}
                        >
                            {isPlaying ? (
                                <Pause className="w-8 h-8 text-[#FF8A00] fill-[#FF8A00]" />
                            ) : (
                                <Play className="w-8 h-8 text-[#FF8A00] fill-[#FF8A00]" />
                            )}
                        </button>

                        {/* Custom Volume/Stream Slider */}
                        <div className="flex-grow relative h-6 bg-[#FFD646]/30 rounded-full overflow-hidden flex items-center px-1">
                            {/* Inner Track Progress (Static for streaming but can be volume visually too) */}
                            <div
                                className="h-4 bg-[#FFD646] rounded-full shadow-sm"
                                style={{ width: `${volume * 100}%` }}
                            />
                            {/* Real input for volume interaction */}
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={(e) => setVolume(parseFloat(e.target.value))}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full"
                            />
                        </div>

                        {/* Volume Icon Button */}
                        <button className="bg-[#FFD646] p-4 rounded-xl shadow-md hover:bg-amber-400 transition-all shrink-0">
                            <Volume2 className="w-8 h-8 text-black" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Audio Element */}
            <audio
                ref={audioRef}
                src={streamUrl}
                preload="auto"
                onError={(e) => console.error('Audio error:', e)}
            />
        </div>
    );
}

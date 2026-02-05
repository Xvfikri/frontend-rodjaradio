'use client';

import { useEffect, useState } from 'react';
import { rateCardsAPI } from '@/lib/api';
import { ApiResponse, RateCard } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { CheckCircle2, Zap, Clock, ShieldCheck } from 'lucide-react';

export default function RateCardPage() {
    const [rateCards, setRateCards] = useState<RateCard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchRateCards() {
            try {
                const response: ApiResponse<{ rateCards: RateCard[] }> = await rateCardsAPI.getAll();
                if (response.success && response.data) {
                    setRateCards(response.data.rateCards);
                }
            } catch (error) {
                console.error('Failed to fetch rate cards:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchRateCards();
    }, []);

    const groupedCards: Record<string, RateCard[]> = {
        prime: [],
        regular: [],
        'off-peak': [],
    };

    rateCards.forEach((card) => {
        if (groupedCards[card.timeSlot]) {
            groupedCards[card.timeSlot].push(card);
        }
    });

    const slotNames: Record<string, string> = {
        prime: 'Prime Time',
        regular: 'Regular Hours',
        'off-peak': 'Off-Peak Hours',
    };

    const slotIcons: Record<string, any> = {
        prime: Zap,
        regular: Clock,
        'off-peak': ShieldCheck,
    };

    return (
        <div className="flex flex-col space-y-12">
            {/* Header / Title Bar */}
            <div className="relative w-full h-[60px] flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#FF8A00]"></div>
                </div>
                <div className="relative z-10 bg-[#FF8A00] px-16 py-2 rounded-lg shadow-md">
                    <span className="text-white font-bold text-lg uppercase tracking-wider">Rate Card</span>
                </div>
            </div>

            {/* Description */}
            <div className="max-w-3xl mx-auto text-center space-y-4">
                <p className="text-gray-600 text-lg leading-relaxed">
                    Tingkatkan jangkauan bisnis Anda dengan beriklan di Radio Rodja.
                    Kami menawarkan berbagai paket iklan yang fleksibel dan terjangkau untuk kebutuhan Anda.
                </p>
            </div>

            {/* Rate Cards Sections */}
            <div className="space-y-20">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                    </div>
                ) : (
                    Object.entries(groupedCards).map(([slot, cards]) => {
                        if (cards.length === 0) return null;
                        const Icon = slotIcons[slot];

                        return (
                            <div key={slot} className="flex flex-col space-y-8">
                                <div className="flex items-center space-x-4 border-l-4 border-orange-500 pl-4">
                                    <Icon className="w-8 h-8 text-orange-500" />
                                    <h2 className="text-3xl font-bold text-gray-900">{slotNames[slot]}</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                    {cards.map((card) => (
                                        <div
                                            key={card.id}
                                            className="relative flex flex-col bg-white rounded-3xl p-8 border border-amber-50 shadow-sm transition-all hover:shadow-xl hover:scale-[1.03] group overflow-hidden"
                                        >
                                            {/* decorative accent */}
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full opacity-50 group-hover:bg-orange-100 transition-colors"></div>

                                            <div className="relative z-10 flex flex-col h-full">
                                                <h3 className="text-2xl font-bold text-gray-900 mb-2 truncate">
                                                    {card.packageName}
                                                </h3>

                                                <div className="mb-6">
                                                    <span className="text-4xl font-extrabold text-[#FF8A00]">
                                                        {formatCurrency(Number(card.price), card.currency)}
                                                    </span>
                                                    <span className="text-gray-400 font-bold ml-1">/ {card.duration}s</span>
                                                </div>

                                                <div className="flex-grow space-y-4 mb-8">
                                                    {card.features.map((feature, idx) => (
                                                        <div key={idx} className="flex items-start">
                                                            <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 shrink-0" />
                                                            <span className="text-gray-600 font-medium">{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                <button className="w-full bg-[#FF8A00] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-orange-100 hover:bg-[#E67C00] transition-all transform active:scale-95">
                                                    Hubungi Kami
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })
                )}

                {!loading && rateCards.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-xl font-medium">Informasi rate card belum tersedia.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

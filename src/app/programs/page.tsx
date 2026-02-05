'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { programsAPI } from '@/lib/api';
import { ApiResponse, Program } from '@/lib/types';
import { formatTime } from '@/lib/utils';
import { Clock, User } from 'lucide-react';

export default function ProgramsPage() {
    const [schedule, setSchedule] = useState<Record<string, Program[]>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSchedule() {
            try {
                const response: ApiResponse<{ schedule: Record<string, Program[]> }> = await programsAPI.getSchedule();
                if (response.success && response.data) {
                    setSchedule(response.data.schedule);
                }
            } catch (error) {
                console.error('Failed to fetch schedule:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchSchedule();
    }, []);

    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames: Record<string, string> = {
        monday: 'Senin',
        tuesday: 'Selasa',
        wednesday: 'Rabu',
        thursday: 'Kamis',
        friday: 'Jumat',
        saturday: 'Sabtu',
        sunday: 'Minggu',
    };

    return (
        <div className="flex flex-col space-y-12">
            {/* Header / Title Bar */}
            <div className="relative w-full h-[60px] flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#FF8A00]"></div>
                </div>
                <div className="relative z-10 bg-[#FF8A00] px-16 py-2 rounded-lg shadow-md">
                    <span className="text-white font-bold text-lg uppercase tracking-wider">Program</span>
                </div>
            </div>

            {/* Programs / Schedule Section */}
            <div className="flex flex-col space-y-16">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                    </div>
                ) : (
                    days.map((day) => {
                        const programs = schedule[day] || [];
                        if (programs.length === 0) return null;

                        return (
                            <div key={day} className="flex flex-col space-y-8">
                                <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-orange-500 pl-4">
                                    {dayNames[day]}
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    {programs.map((program) => (
                                        <div
                                            key={program.id}
                                            className="flex flex-col group bg-white rounded-2xl shadow-sm border border-amber-50 overflow-hidden transition-all hover:shadow-md hover:scale-[1.02]"
                                        >
                                            {/* card top / image placeholder */}
                                            <div className="relative h-48 bg-[#E5E7EB] flex items-center justify-center">
                                                <span className="text-xl font-bold text-gray-400">{program.name}</span>
                                                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                                    LIVE
                                                </div>
                                            </div>

                                            {/* card content */}
                                            <div className="p-6 flex flex-col space-y-3">
                                                <h3 className="text-xl font-bold text-gray-900 truncate">
                                                    {program.name}
                                                </h3>

                                                <div className="flex items-center text-gray-500 text-sm font-semibold">
                                                    <Clock className="w-4 h-4 mr-2 text-orange-400" />
                                                    {formatTime(program.startTime)} - {formatTime(program.endTime)}
                                                </div>

                                                <div className="flex items-center text-gray-500 text-sm font-semibold">
                                                    <User className="w-4 h-4 mr-2 text-orange-400" />
                                                    {program.host}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })
                )}

                {!loading && days.every(day => !schedule[day] || schedule[day].length === 0) && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-xl font-medium">Jadwal program belum tersedia.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

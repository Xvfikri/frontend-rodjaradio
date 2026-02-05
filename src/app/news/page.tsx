'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { newsAPI } from '@/lib/api';
import { ApiResponse, PaginatedResponse, News } from '@/lib/types';
import { formatDate, truncateText } from '@/lib/utils';
import { Play } from 'lucide-react';

export default function NewsPage() {
    const [news, setNews] = useState<News[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchNews() {
            try {
                const response: ApiResponse<PaginatedResponse<News>> = await newsAPI.getAll({ limit: 10 });
                if (response.success && response.data) {
                    setNews(response.data.news);
                }
            } catch (error) {
                console.error('Failed to fetch news:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchNews();
    }, []);

    return (
        <div className="flex flex-col space-y-12">
            {/* Header / Title Bar */}
            <div className="relative w-full h-[60px] flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t-2 border-[#FF8A00]"></div>
                </div>
                <div className="relative z-10 bg-[#FF8A00] px-16 py-2 rounded-lg shadow-md">
                    <span className="text-white font-bold text-lg uppercase tracking-wider">News</span>
                </div>
            </div>

            {/* News List Section */}
            <div className="flex flex-col space-y-8">
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                    </div>
                ) : news.length > 0 ? (
                    news.map((item) => (
                        <Link
                            key={item.id}
                            href={`/news/${item.slug}`}
                            className="flex flex-col md:flex-row gap-8 group cursor-pointer"
                        >
                            {/* Image Placeholder/Image */}
                            <div className="relative w-full md:w-[450px] lg:w-[500px] h-64 bg-[#E5E7EB] rounded-2xl flex items-center justify-center shrink-0 overflow-hidden transition-transform group-hover:scale-[1.01]">
                                {item.imageUrl ? (
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <span className="text-xl font-bold text-gray-800">News {item.id}</span>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-start pt-2">
                                <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                                    {item.title}
                                </h2>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6 line-clamp-4">
                                    {item.excerpt || truncateText(item.content, 300)}
                                </p>
                                <span className="text-[#374151] font-bold text-base">
                                    {formatDate(item.publishedAt)}
                                </span>
                            </div>
                        </Link>
                    ))
                ) : (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-xl font-medium">Belum ada berita yang tersedia.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

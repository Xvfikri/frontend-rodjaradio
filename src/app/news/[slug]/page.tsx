'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { newsAPI } from '@/lib/api';
import { ApiResponse, News } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { Share2, Eye, ChevronLeft } from 'lucide-react';

export default function NewsDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [article, setArticle] = useState<News | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchArticle() {
            try {
                const response: ApiResponse<News> = await newsAPI.getBySlug(slug);
                if (response.success && response.data) {
                    setArticle(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch article:', error);
            } finally {
                setLoading(false);
            }
        }
        if (slug) fetchArticle();
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-40">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="text-center py-40">
                <h1 className="text-3xl font-bold mb-4">Berita Tidak Ditemukan</h1>
                <Link href="/news" className="text-orange-600 hover:underline flex items-center justify-center">
                    <ChevronLeft className="w-5 h-5 mr-1" /> Kembali ke Berita
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto flex flex-col items-center">
            {/* Nav Back - Not in design but helpful */}
            <div className="w-full flex justify-start mb-8">
                <Link href="/news" className="text-gray-500 hover:text-orange-600 transition-colors flex items-center font-bold">
                    <ChevronLeft className="w-6 h-6 mr-1" /> NEWS
                </Link>
            </div>

            {/* Featured Image */}
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#E5E7EB] rounded-[32px] overflow-hidden mb-6 shadow-sm">
                {article.imageUrl ? (
                    <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <span className="text-2xl font-bold text-gray-400">News Detail Image</span>
                    </div>
                )}
            </div>

            {/* Meta Info */}
            <div className="w-full flex items-center justify-center space-x-12 mb-12 text-[#374151] font-bold text-base">
                <span>{formatDate(article.publishedAt)}</span>
                <div className="flex items-center space-x-2 cursor-pointer hover:text-orange-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Eye className="w-5 h-5" />
                    <span>100k</span> {/* Static as in design */}
                </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold text-gray-900 mb-12 text-center leading-tight max-w-4xl">
                {article.title}
            </h1>

            {/* Content */}
            <div className="w-full prose prose-lg prose-orange max-w-none text-gray-700 leading-relaxed text-lg">
                <div className="whitespace-pre-wrap">
                    {article.content}
                </div>
            </div>
        </div>
    );
}

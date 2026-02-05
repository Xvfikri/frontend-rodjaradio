'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col space-y-12">
      {/* Header / Title Bar */}
      <div className="relative w-full h-[60px] flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-[#FF8A00]"></div>
        </div>
        <div className="relative z-10 bg-[#FF8A00] px-16 py-2 rounded-lg shadow-md">
          <span className="text-white font-bold text-lg uppercase tracking-wider">Home</span>
        </div>
        <div className="absolute left-0 bg-white p-2 rounded-full shadow-md cursor-pointer hover:bg-amber-50 transition-colors">
          <Play className="w-6 h-6 text-[#FF8A00] fill-[#FF8A00]" />
        </div>
      </div>

      {/* Banners Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Banner 1 */}
        <div className="flex flex-col">
          <div className="bg-[#E5E7EB] py-1 px-4 text-center font-bold text-sm mb-2">Ex Banner 1</div>
          <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/banner1.png"
              alt="World Radio Day"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Banner 2 - Wide */}
        <div className="flex flex-col lg:col-span-1">
          <div className="bg-[#E5E7EB] py-1 px-4 text-center font-bold text-sm mb-2">Ex Banner 2</div>
          <div className="relative aspect-auto h-full min-h-[250px] w-full rounded-xl overflow-hidden shadow-lg bg-white flex items-center justify-center border border-gray-100">
            {/* This would be the main featured studio image */}
            <Image
              src="/images/banner2.png"
              alt="Radio Studio"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Banner 3 */}
        <div className="flex flex-col">
          <div className="bg-[#E5E7EB] py-1 px-4 text-center font-bold text-sm mb-2">Ex Banner 3</div>
          <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/banner1.png"
              alt="World Radio Day Duplicate"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Features / Feature Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        {/* RateCard 1 */}
        <Link href="/rate-card" className="flex flex-col group">
          <div className="relative h-[250px] w-full bg-[#E5E7EB] rounded-2xl flex items-center justify-center transition-transform group-hover:scale-[1.02] cursor-pointer">
            <span className="text-xl font-bold text-gray-800">RateCard 1</span>
          </div>
        </Link>

        {/* Program 1 */}
        <Link href="/programs" className="flex flex-col group">
          <div className="relative h-[250px] w-full bg-[#E5E7EB] rounded-2xl flex items-center justify-center transition-transform group-hover:scale-[1.02] cursor-pointer">
            <span className="text-xl font-bold text-gray-800">Program 1</span>
          </div>
        </Link>

        {/* News 1 */}
        <Link href="/news" className="flex flex-col group">
          <div className="relative h-[250px] w-full bg-[#E5E7EB] rounded-2xl flex items-center justify-center transition-transform group-hover:scale-[1.02] cursor-pointer">
            <span className="text-xl font-bold text-gray-800">News 1</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

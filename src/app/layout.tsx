import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import Footer from '@/components/layout/Footer';
import SplashScreen from '@/components/layout/SplashScreen';

export const metadata: Metadata = {
    title: 'Radio Station - Live Streaming',
    description: 'Listen to live radio streaming, news, programs, and more',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="antialiased font-sans">
                <SplashScreen />
                <div className="flex h-screen overflow-hidden">
                    {/* Sidebar Fixed */}
                    <Sidebar />

                    {/* Main Content Area */}
                    <div className="flex-grow flex flex-col overflow-y-auto bg-[#FFD646]">
                        {/* Top Bar with Search */}
                        <TopBar />

                        {/* Page Content */}
                        <main className="flex-grow px-12 pb-12">
                            <div className="bg-[#FFFBEB] rounded-[40px] p-12 min-h-full shadow-inner">
                                {children}
                            </div>
                        </main>

                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}

import Link from 'next/link';
import { Mail, MapPin, Phone, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-white px-12 py-12 border-t border-amber-50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
                {/* Contact Us */}
                <div>
                    <h3 className="text-xl font-bold mb-6">CONTACT US</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li className="flex items-start space-x-3">
                            <MapPin className="w-5 h-5 text-gray-700 mt-0.5" />
                            <span>Lorem ipsum, lorem ipsum</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-gray-700" />
                            <span>+628888888888</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail className="w-5 h-5 text-gray-700" />
                            <a href="mailto:radjafm.medan@gmail.com" className="hover:text-primary-600 transition">
                                radjafm.medan@gmail.com
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-xl font-bold mb-6">SOCIAL MEDIA</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li className="flex items-center space-x-3">
                            <Twitter className="w-5 h-5 text-gray-700" />
                            <span>Lorem ipsum, lorem ipsum</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Instagram className="w-5 h-5 text-gray-700" />
                            <span>+628888888888</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Facebook className="w-5 h-5 text-gray-700" />
                            <span>radjafm.medan@gmail.com</span>
                        </li>
                    </ul>
                </div>

                {/* Resource */}
                <div>
                    <h3 className="text-xl font-bold mb-6">RESOURCE</h3>
                    <ul className="space-y-3 text-sm font-medium list-disc list-inside">
                        <li><Link href="/" className="hover:text-primary-600 transition">Home</Link></li>
                        <li><Link href="/listen" className="hover:text-primary-600 transition">Streaming Radio</Link></li>
                        <li><Link href="/programs" className="hover:text-primary-600 transition">Program</Link></li>
                        <li><Link href="/rate-card" className="hover:text-primary-600 transition">Rate card</Link></li>
                        <li><Link href="/news" className="hover:text-primary-600 transition">News</Link></li>
                    </ul>
                </div>
            </div>

            <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col items-center">
                <p className="text-gray-400 text-sm font-medium tracking-wider">
                    © 2024-2025 ONKOS IT
                </p>
            </div>
        </footer>
    );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Youtube, Facebook } from 'lucide-react';
import TikTokIcon from './TikTokIcon';
import api from '@/lib/axios';

interface SocialLink {
    id: number;
    platform: string;
    url: string;
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [socials, setSocials] = useState<SocialLink[]>([]);

    useEffect(() => {
        api.get('/social-links/').then((res) => setSocials(res.data)).catch(console.error);
    }, []);

    const getIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'instagram': return <Instagram size={20} />;
            case 'youtube': return <Youtube size={20} />;
            case 'facebook': return <Facebook size={20} />;
            case 'tiktok': return <TikTokIcon size={20} />;
            default: return null;
        }
    };

    return (
        <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                            BANDURA
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="#hero" className="hover:text-[#006341] transition-colors px-3 py-2 rounded-md text-sm font-medium">Inicio</Link>
                            <Link href="#collaborators" className="hover:text-[#006341] transition-colors px-3 py-2 rounded-md text-sm font-medium">Colaboradores</Link>
                            <Link href="#music" className="hover:text-[#006341] transition-colors px-3 py-2 rounded-md text-sm font-medium">Música</Link>
                            <Link href="#merch" className="hover:text-[#006341] transition-colors px-3 py-2 rounded-md text-sm font-medium">Merch</Link>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {socials.map((social) => (
                            <a
                                key={social.id}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#006341] transition-colors"
                            >
                                {getIcon(social.platform)}
                            </a>
                        ))}
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            <Link href="#hero" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Inicio</Link>
                            <Link href="#collaborators" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Colaboradores</Link>
                            <Link href="#music" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Música</Link>
                            <Link href="#merch" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Merch</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

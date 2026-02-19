'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import TikTokIcon from './TikTokIcon';

interface SocialLink {
    id: number;
    platform: string;
    url: string;
}

export default function Footer() {
    const [socials, setSocials] = useState<SocialLink[]>([]);

    useEffect(() => {
        api.get('/social-links/').then((res) => setSocials(res.data)).catch(console.error);
    }, []);

    const getIcon = (platform: string) => {
        switch (platform.toLowerCase()) {
            case 'instagram': return <Instagram size={24} />;
            case 'youtube': return <Youtube size={24} />;
            case 'facebook': return <Facebook size={24} />;
            case 'tiktok': return <TikTokIcon size={24} />;
            default: return null;
        }
    };

    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-6">
                    <div className="flex space-x-6">
                        {socials.map((social) => (
                            <a
                                key={social.id}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-[#006341] transition-colors transform hover:scale-110"
                            >
                                {getIcon(social.platform)}
                            </a>
                        ))}
                    </div>
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Bandura. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}

'use client';

import { useState, useEffect } from 'react';
import Section from './Section';
import api from '@/lib/axios';
import { Play, ExternalLink } from 'lucide-react';

interface PlatformLink {
    id: number;
    platform_name: string;
    url: string;
}

interface Song {
    id: number;
    title: string;
    cover_image: string;
    links: PlatformLink[];
}

export default function Music() {
    const [songs, setSongs] = useState<Song[]>([]);

    useEffect(() => {
        api.get('/songs/').then((res) => setSongs(res.data)).catch(console.error);
    }, []);

    return (
        <Section id="music" className="bg-neutral-900/50">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    MÚSICA
                </h2>
                <div className="w-24 h-1 bg-[#006341] mx-auto rounded-full" />
            </div>

            <div className="flex flex-col space-y-12 items-center">
                {songs.map((song) => (
                    <div key={song.id} className="w-full max-w-4xl bg-black/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center border border-white/5 hover:border-[#006341]/30 transition-colors">
                        {/* Cover Art */}
                        <div className="w-64 h-64 flex-shrink-0 rounded-lg overflow-hidden shadow-2xl relative group">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={song.cover_image}
                                alt={song.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Play fill="white" size={48} className="text-white" />
                            </div>
                        </div>

                        {/* Song Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h3 className="text-3xl font-bold text-white mb-2">{song.title}</h3>
                            <p className="text-gray-400 mb-6">Sencillo más reciente</p>

                            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                {song.links.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-[#006341] rounded-full text-white font-medium transition-all hover:scale-105 border border-white/10"
                                    >
                                        {link.platform_name} <ExternalLink size={16} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

                {songs.length === 0 && (
                    <p className="text-gray-500">Cargando música...</p>
                )}
            </div>
        </Section>
    );
}

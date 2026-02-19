'use client';

import { motion } from 'framer-motion';
import { Instagram, Youtube } from 'lucide-react';

interface BandMember {
    id: number;
    name: string;
    role: string;
    image: string;
    instagram: string;
    youtube: string;
}

interface MemberCardProps {
    member: BandMember;
}

export default function MemberCard({ member }: MemberCardProps) {
    return (
        <motion.div
            className="relative group w-full h-[400px] rounded-xl overflow-hidden cursor-pointer shadow-lg active:scale-95 transition-all duration-200 touch-manipulation"
            initial={{ y: 0 }}
            whileHover={{ y: -10 }} // Lift up entire card
            transition={{ duration: 0.3, ease: 'easeOut' }}
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
            </div>

            {/* Basic Info (Visible by Default) */}
            <div className="absolute bottom-0 left-0 w-full p-6 transition-opacity duration-300 group-hover:opacity-0">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">{member.name}</h3>
                <p className="text-gray-300 text-sm mt-1">{member.role}</p>
            </div>

            {/* Sliding Side Panel (Hidden by default, slides in on hover) */}
            <div
                className="absolute top-0 right-0 h-full bg-[#006341]/95 flex items-center justify-center overflow-hidden transition-[width] duration-500 ease-out w-0 group-hover:w-full md:group-hover:w-[320px]"
            >
                {/* Fixed Width Content Container to prevent reflow */}
                <div className="min-w-[280px] p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <p className="text-emerald-200 font-medium mb-4">{member.role}</p>
                    <div className="flex justify-center space-x-6 mt-6">
                        {member.instagram && (
                            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="text-white hover:text-emerald-200 transition-colors">
                                <Instagram size={28} />
                            </a>
                        )}
                        {member.youtube && (
                            <a href={member.youtube} target="_blank" rel="noopener noreferrer" className="text-white hover:text-emerald-200 transition-colors">
                                <Youtube size={28} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

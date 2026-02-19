'use client';

import { useState, useEffect } from 'react';
import Section from './Section';
import MemberCard from './MemberCard';
import api from '@/lib/axios';

interface BandMember {
    id: number;
    name: string;
    role: string;
    image: string;
    instagram: string;
    youtube: string;
}

export default function Collaborators() {
    const [members, setMembers] = useState<BandMember[]>([]);

    useEffect(() => {
        api.get('/members/').then((res) => setMembers(res.data)).catch(console.error);
    }, []);

    return (
        <Section id="collaborators">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    COLABORADORES
                </h2>
                <div className="w-24 h-1 bg-[#006341] mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
                {members.map((member) => (
                    <MemberCard key={member.id} member={member} />
                ))}
            </div>
        </Section>
    );
}

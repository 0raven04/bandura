'use client';

import { useState, useEffect } from 'react';
import Section from './Section';
import api from '@/lib/axios';

interface Product {
    id: number;
    name: string;
    price: string;
    description: string;
    image: string;
    stock: number;
}

export default function Merch() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        api.get('/products/').then((res) => setProducts(res.data)).catch(console.error);
    }, []);

    return (
        <Section id="merch">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    MERCH
                </h2>
                <div className="w-24 h-1 bg-[#006341] mx-auto rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {products.map((product) => (
                    <div key={product.id} className="bg-neutral-900 rounded-xl overflow-hidden shadow-lg border border-white/10 hover:border-[#006341]/50 transition-colors w-full max-w-sm">
                        <div className="h-64 w-full relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 right-4 bg-[#006341] text-white font-bold px-3 py-1 rounded-full shadow-lg">
                                ${product.price}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-3 md:line-clamp-2">{product.description}</p>
                            <button className="w-full py-3 bg-white text-black font-bold uppercase tracking-wide rounded-lg hover:bg-[#006341] hover:text-white transition-all">
                                Comprar
                            </button>
                        </div>
                    </div>
                ))}
                {products.length === 0 && (
                    <p className="text-gray-500 col-span-full">Próximamente...</p>
                )}
            </div>
        </Section>
    );
}

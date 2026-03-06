import React from 'react';
import Tilt from 'react-parallax-tilt';
import RarityBadge from './RarityBadge';

const MiniCard = ({ character, onClick }) => {
    const { id, name, rarity, imageUrl, race, power } = character;

    const STABLE_FALLBACKS = {
        'Human': [
            'https://images.unsplash.com/photo-1519340333755-5072134bc251?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=1000'
        ],
        'Demon': [
            'https://images.unsplash.com/photo-1577493340887-b7bfff550145?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1519074063912-ad2d6d51dd2d?auto=format&fit=crop&q=80&w=1000'
        ],
        'God': [
            'https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1000'
        ],
        'Alien': [
            'https://images.unsplash.com/photo-1514533939116-6467389c933b?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000'
        ],
        'Dragon': [
            'https://images.unsplash.com/photo-1577493340887-b7bfff550145?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=1000'
        ],
        'Undead': [
            'https://images.unsplash.com/photo-1519074063912-ad2d6d51dd2d?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=1000'
        ],
        'Fae': [
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000'
        ],
        'Machine': [
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
            'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000'
        ]
    };

    const handleImageError = (e) => {
        const currentUrl = e.target.src;
        if (!currentUrl.includes('unsplash.com')) {
            const fallbackList = STABLE_FALLBACKS[race] || STABLE_FALLBACKS['Human'];
            const deterministicIndex = (character.seed || 0) % fallbackList.length;
            const stableFallback = fallbackList[deterministicIndex];
            e.target.src = stableFallback;
        }
    };

    const getRarityStyles = () => {
        switch (rarity) {
            case 'Mythic': return 'border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.15)] bg-indigo-950/80';
            case 'Legendary': return 'border-yellow-500/50 shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-amber-950/80';
            case 'Epic': return 'border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.15)] bg-purple-950/80';
            default: return 'border-white/10 shadow-lg bg-gray-900/80';
        }
    };

    return (
        <Tilt
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            scale={1.08}
            transitionSpeed={600}
            className="cursor-pointer group h-full"
        >
            <div
                onClick={onClick}
                className={`
                    relative h-80 w-full rounded-2xl overflow-hidden border-2 
                    backdrop-blur-sm transition-all duration-500 
                    ${getRarityStyles()} 
                    group-hover:border-opacity-100 group-hover:scale-[1.02]
                `}
            >
                <RarityBadge rarity={rarity} className="top-3 right-3 scale-75 origin-top-right z-20" />

                <div className="w-full h-full overflow-hidden bg-gray-950">
                    <img
                        src={imageUrl}
                        alt={name}
                        onError={handleImageError}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                        loading="lazy"
                    />
                </div>

                {/* Glassy Content Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-5">
                    <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-[10px] font-cinzel text-gold/80 tracking-widest uppercase mb-1 block">
                            {race}
                        </span>
                        <h3 className="font-cinzel font-bold text-xl text-white leading-tight mb-2 truncate group-hover:text-glow transition-all">
                            {name}
                        </h3>
                        <div className="h-0.5 w-0 group-hover:w-full bg-gold/50 transition-all duration-500" />
                    </div>
                </div>

                {/* Hover Glow Light */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-all duration-1000" />
            </div>
        </Tilt>
    );
};

export default MiniCard;

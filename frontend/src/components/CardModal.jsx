import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import StatBar from './StatBar';
import RarityBadge from './RarityBadge';

const CardModal = ({ character, onClose }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (character) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => { document.body.style.overflow = 'auto'; };
    }, [character]);

    if (!character) return null;

    const { name, race, power, weakness, weapon, rarity, stats, lore, imageUrl } = character;

    const getBorderColor = () => {
        switch (rarity) {
            case 'Mythic': return 'rarity-mythic';
            case 'Legendary': return 'rarity-legendary border-yellow-400';
            case 'Epic': return 'rarity-epic border-purple-500';
            case 'Rare': return 'rarity-rare border-blue-400';
            case 'Uncommon': return 'rarity-uncommon border-green-400';
            case 'Common': default: return 'rarity-common border-gray-400';
        }
    };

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

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                />

                {/* Modal Content - essentially a replica of CharacterCard but optimized for modal */}
                <motion.div
                    className={`
            relative w-full max-w-2xl max-h-[90vh] overflow-y-auto hide-scrollbar 
            bg-secondary-dark rounded-2xl shadow-2xl border-2 ${getBorderColor()}
            z-10 flex flex-col
          `}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors"
                    >
                        <X size={24} />
                    </button>

                    {/* Top Image Section */}
                    <div className="relative h-[250px] md:h-[350px] w-full shrink-0">
                        <RarityBadge rarity={rarity} className="top-4 left-4" />

                        <img
                            src={imageUrl}
                            alt={name}
                            onError={handleImageError}
                            className="w-full h-full object-cover opacity-90"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-secondary-dark via-secondary-dark/40 to-transparent" />

                        <div className="absolute bottom-0 left-0 w-full p-6 pb-2 text-center">
                            <h2 className={`font-cinzel text-3xl md:text-5xl font-bold ${['Legendary', 'Mythic'].includes(rarity) ? 'text-gold text-glow' : 'text-white text-glow-purple'
                                }`}>
                                {name}
                            </h2>
                        </div>
                    </div>

                    {/* Body Section */}
                    <div className="p-6 md:p-8 pt-0 flex flex-col gap-6">

                        <div className="flex flex-wrap justify-center gap-2">
                            <span className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-inter border border-gray-700">{race}</span>
                            <span className="px-3 py-1 bg-red-900/40 text-red-200 rounded-full text-xs font-inter border border-red-900/60">Power: {power}</span>
                            <span className="px-3 py-1 bg-cyan-900/40 text-cyan-200 rounded-full text-xs font-inter border border-cyan-900/60">Weapon: {weapon}</span>
                            <span className="px-3 py-1 bg-gray-700/50 text-gray-400 rounded-full text-xs font-inter border border-gray-600/50">Weak: {weakness}</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                            <StatBar label="Attack" value={stats.attack} icon="⚔️" />
                            <StatBar label="Defense" value={stats.defense} icon="🛡️" />
                            <StatBar label="Speed" value={stats.speed} icon="⚡" />
                            <StatBar label="Intelligence" value={stats.intelligence} icon="🧠" />
                        </div>

                        <div className="p-4 bg-gray-900/60 rounded-lg border border-gray-800 mt-2">
                            <p className="font-inter text-gray-300 italic text-sm md:text-base leading-relaxed text-center">
                                "{lore}"
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CardModal;

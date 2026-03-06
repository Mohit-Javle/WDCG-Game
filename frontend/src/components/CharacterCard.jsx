import React, { useEffect, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RefreshCcw, Sparkles, Shield, Sword, Brain, Zap, AlertCircle } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import StatBar from './StatBar';
import RarityBadge from './RarityBadge';

const CharacterCard = () => {
    const { generatedCharacter, saveToGallery, resetWheels, gallery, forgeDestiny, updateCharacterImage } = useGameStore();
    const isSaved = generatedCharacter ? gallery.some(c => c.id === generatedCharacter.id) : false;
    const [showSpecialBurst, setShowSpecialBurst] = useState(false);
    const [imageState, setImageState] = useState('loading'); // 'loading' | 'loaded' | 'error'
    const [imageVisible, setImageVisible] = useState(false);

    useEffect(() => {
        if (generatedCharacter) {
            // Reset for new character
            setImageState('loading');
            setImageVisible(false);

            if (['Legendary', 'Mythic'].includes(generatedCharacter.rarity)) {
                setShowSpecialBurst(true);
                setTimeout(() => setShowSpecialBurst(false), 3500);
            }
        }
    }, [generatedCharacter?.id]);

    // Handle case where image URL arrives AFTER initial card render
    useEffect(() => {
        if (generatedCharacter?.imageUrl && imageState === 'loading') {
            // Browser will detect update and trigger onLoad/onError
        }
    }, [generatedCharacter?.imageUrl]);

    if (!generatedCharacter) return null;

    const { name, race, power, weakness, weapon, rarity, stats, lore, imageUrl } = generatedCharacter;

    const getRarityStyles = () => {
        switch (rarity) {
            case 'Mythic': return {
                border: 'border-white/40 shadow-[0_0_50px_rgba(255,255,255,0.2)]',
                bg: 'bg-gradient-to-br from-indigo-950 via-gray-950 to-purple-950',
                glow: 'text-glow-mythic',
                accent: 'text-white'
            };
            case 'Legendary': return {
                border: 'border-gold/50 shadow-[0_0_40px_rgba(255,215,0,0.3)]',
                bg: 'bg-gradient-to-br from-amber-950 via-gray-950 to-orange-950',
                glow: 'text-glow',
                accent: 'text-gold'
            };
            case 'Epic': return {
                border: 'border-purple-500/50 shadow-[0_0_30px_rgba(168,85,247,0.2)]',
                bg: 'bg-gradient-to-br from-purple-950 via-gray-900 to-indigo-950',
                glow: 'text-glow-purple',
                accent: 'text-purple-400'
            };
            default: return {
                border: 'border-gray-700 shadow-xl',
                bg: 'bg-gray-900/95',
                glow: '',
                accent: 'text-gray-300'
            };
        }
    };

    const styles = getRarityStyles();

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
        // If it's already an unsplash image and it failed, then show error state
        if (currentUrl.includes('unsplash.com')) {
            setImageState('error');
        } else {
            // First time it fails (Gemini/Pollinations), switch to Stable Unsplash Fallback
            const race = generatedCharacter.race;
            const seed = generatedCharacter.seed || 0;
            const fallbackList = STABLE_FALLBACKS[race] || STABLE_FALLBACKS['Human'];
            const deterministicIndex = seed % fallbackList.length;
            const stableFallback = fallbackList[deterministicIndex];

            console.log("[Card] AI image failed, switching to stable fallback for:", race);
            e.target.src = stableFallback;
            updateCharacterImage(stableFallback);
        }
    };

    const handleImageLoad = () => {
        setImageState('loaded');
        setTimeout(() => setImageVisible(true), 150);
    };

    const handleRegenerate = (e) => {
        e.stopPropagation();
        // If we already have a character but just need a new image
        if (generatedCharacter) {
            // We can just trigger the image generation again
            setImageState('loading');
            setImageVisible(false);

            // This is a bit hacky but we can trigger the image fetch in the store
            // Let's modify the store to support this properly
            forgeDestiny();
        } else {
            forgeDestiny();
        }
    };

    return (
        <div className="relative w-full max-w-sm mx-auto flex flex-col items-center my-4 px-4" id="card">

            <AnimatePresence>
                {showSpecialBurst && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />
                        <motion.div
                            initial={{ scale: 0.1, rotate: -20, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            exit={{ scale: 2, opacity: 0 }}
                            className="relative z-10 flex flex-col items-center gap-6"
                        >
                            <Sparkles className="w-24 h-24 text-gold animate-pulse shadow-glow" />
                            <h2 className="font-cinzel-dec text-5xl md:text-8xl text-gold text-glow text-center uppercase tracking-tighter">
                                {rarity} FORGED
                            </h2>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Tilt
                tiltMaxAngleX={6}
                tiltMaxAngleY={6}
                perspective={1500}
                scale={1.02}
                transitionSpeed={1000}
                className="w-full relative z-10"
            >
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={`relative rounded-3xl overflow-hidden backdrop-blur-md border-2 ${styles.border} ${styles.bg}`}
                >
                    {/* Character Image Section */}
                    <div className="relative h-64 md:h-72 w-full overflow-hidden shrink-0 bg-black flex items-center justify-center">

                        {/* Loading Shimmer */}
                        {imageState === 'loading' && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-gray-950">
                                <div className="w-16 h-16 border-4 border-gold/10 border-t-gold rounded-full animate-spin mb-4" />
                                <p className="font-cinzel text-gold/60 tracking-[0.3em] text-xs animate-pulse">Materializing Essence...</p>
                                <div className="absolute inset-0 animate-inner-shimmer opacity-30" />
                            </div>
                        )}

                        {/* Error State */}
                        {imageState === 'error' && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-gray-900 px-6 text-center">
                                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                                <h3 className="font-cinzel text-white text-lg mb-2 uppercase">Manifestation Blocked</h3>
                                <p className="font-inter text-gray-400 text-sm mb-6">The magical currents are flickering. Try refocusing your destiny.</p>
                                <button
                                    onClick={handleRegenerate}
                                    className="flex items-center gap-2 px-6 py-2 bg-red-950/40 border border-red-500/50 text-red-400 rounded-full hover:bg-red-500 hover:text-white transition-all font-bold text-xs font-cinzel tracking-widest"
                                >
                                    <RefreshCcw size={14} />
                                    RE-FORGE VISION
                                </button>
                            </div>
                        )}

                        {/* Re-Forge Overlay (Visible on Hover after load) */}
                        {imageState === 'loaded' && (
                            <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={handleRegenerate}
                                    title="Re-forge Vision"
                                    className="p-2 bg-black/60 border border-white/10 rounded-full text-gold hover:bg-gold hover:text-black transition-all"
                                >
                                    <RefreshCcw size={16} />
                                </button>
                            </div>
                        )}

                        {/* Crystal Overlay */}
                        <div className="absolute inset-0 z-[5] opacity-20 pointer-events-none mix-blend-overlay bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_70%)]" />

                        {imageUrl && (
                            <img
                                src={imageUrl}
                                alt={name}
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                                className={`
                                    w-full h-full object-cover transition-all duration-[1s] ease-out
                                    ${imageVisible ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}
                                `}
                            />
                        )}

                        {/* Overlays */}
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/20" />

                        <RarityBadge rarity={rarity} className="top-6 right-6" />

                        {/* Character Designation */}
                        <div className="absolute top-6 left-6">
                            <div className="px-4 py-1.5 rounded-lg bg-black/60 border border-white/10 backdrop-blur-md">
                                <span className={`font-cinzel text-[10px] tracking-[0.3em] font-bold uppercase ${styles.accent}`}>
                                    {race} HERO
                                </span>
                            </div>
                        </div>

                        {/* Name Section */}
                        <div className="absolute bottom-8 left-0 w-full px-8 text-center flex flex-col items-center gap-2 z-10">
                            <motion.h2
                                className={`font-cinzel text-lg md:text-xl font-black uppercase tracking-tighter ${styles.glow || 'text-white'}`}
                                style={{
                                    textShadow: '0 4px 12px rgba(0,0,0,1), 0 0 8px rgba(0,0,0,0.5)'
                                }}
                            >
                                {name}
                            </motion.h2>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="p-2 space-y-2 bg-black/30 border-t border-white/5 relative">

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
                            {[
                                { label: 'Aura', value: power, color: 'text-purple-400' },
                                { label: 'Armament', value: weapon, color: 'text-red-400' },
                                { label: 'Ancestry', value: race, color: 'text-cyan-400' },
                                { label: 'Flaw', value: weakness, color: 'text-gray-400' }
                            ].map((trait, i) => (
                                <div key={i} className="flex flex-col items-center p-1 rounded bg-black/40 border border-white/5">
                                    <span className="text-[8px] uppercase tracking-tighter text-gray-500">{trait.label}</span>
                                    <span className={`text-[10px] font-bold truncate w-full text-center ${trait.color}`}>{trait.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                            <StatBar label="Attack" value={stats.attack} icon={<Sword className="w-4 h-4 text-red-500" />} color="bg-red-500" />
                            <StatBar label="Defense" value={stats.defense} icon={<Shield className="w-4 h-4 text-blue-500" />} color="bg-blue-500" />
                            <StatBar label="Speed" value={stats.speed} icon={<Zap className="w-4 h-4 text-yellow-500" />} color="bg-yellow-500" />
                            <StatBar label="Wisdom" value={stats.intelligence} icon={<Brain className="w-4 h-4 text-purple-500" />} color="bg-purple-500" />
                        </div>

                        {/* Lore Section */}
                        <div className="p-2 bg-black/40 rounded border border-white/5">
                            <span className="block text-center text-[8px] font-cinzel text-gold/50 uppercase tracking-[0.2em] mb-1">Chronicle</span>
                            <p className="font-inter text-gray-400 italic text-[10px] md:text-xs leading-relaxed text-center px-2 line-clamp-3">
                                "{lore}"
                            </p>
                        </div>
                    </div>
                </motion.div>
            </Tilt>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-14 w-full z-20">
                <button
                    onClick={saveToGallery}
                    disabled={isSaved || !imageUrl}
                    className={`
                        relative group overflow-hidden px-8 py-4 rounded-full 
                        font-cinzel text-base font-bold tracking-widest 
                        transition-all duration-500 flex items-center gap-3
                        ${isSaved
                            ? 'bg-green-900/40 text-green-400 border border-green-800/50 cursor-not-allowed'
                            : !imageUrl
                                ? 'bg-gray-800 text-gray-500 border border-white/5 cursor-not-allowed'
                                : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                        }
                    `}
                >
                    <Download className="w-5 h-5" />
                    <span>{isSaved ? 'SAVED TO GALLERY' : 'SAVE TO GALLERY'}</span>
                </button>

                <button
                    onClick={() => {
                        resetWheels();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="
                        group relative flex items-center gap-3 px-8 py-4 rounded-full 
                        font-cinzel text-base font-bold tracking-widest text-white/80
                        bg-white/5 border border-white/10
                        hover:bg-white/10 hover:border-white/20 hover:text-white
                        transition-all duration-500
                    "
                >
                    <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                    <span>SPIN NEW FATE</span>
                </button>
            </div>
        </div>
    );
};

export default CharacterCard;

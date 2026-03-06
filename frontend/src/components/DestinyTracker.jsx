import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Sword, Zap, Shield, User, Gem } from 'lucide-react';

const icons = {
    race: <User className="w-5 h-5 text-cyan-400" />,
    power: <Zap className="w-5 h-5 text-purple-400" />,
    weakness: <Shield className="w-5 h-5 text-gray-400" />,
    weapon: <Sword className="w-5 h-5 text-red-400" />,
    rarity: <Gem className="w-5 h-5 text-gold shadow-glow" />
};

const DestinyTracker = ({ spunValues, currentStepIndex }) => {
    const categories = [
        { id: 'race', label: 'Race' },
        { id: 'power', label: 'Power' },
        { id: 'weakness', label: 'Weakness' },
        { id: 'weapon', label: 'Weapon' },
        { id: 'rarity', label: 'Rarity' }
    ];

    return (
        <div className="flex flex-wrap lg:flex-col gap-4 w-full lg:w-48">
            <AnimatePresence>
                {categories.map((cat, index) => {
                    const val = spunValues[cat.id];
                    const isActive = index === currentStepIndex;
                    const isCompleted = !!val;

                    return (
                        <motion.div
                            key={cat.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                scale: isActive ? 1.05 : 1
                            }}
                            className={`
                                relative p-3 rounded-xl border transition-all duration-500 flex-1 lg:w-full
                                ${isActive
                                    ? 'bg-purple-900/30 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                                    : isCompleted
                                        ? 'bg-gray-950/60 border-gold/30'
                                        : 'bg-black/20 border-white/5 opacity-50'}
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg ${isCompleted ? 'bg-black/40' : 'bg-transparent'}`}>
                                    {icons[cat.id]}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-cinzel text-gray-500 uppercase tracking-widest">
                                        {cat.label}
                                    </span>
                                    <span className={`text-xs font-bold font-inter truncate ${isCompleted ? 'text-white' : 'text-gray-600'}`}>
                                        {isCompleted ? val : 'Awaiting...'}
                                    </span>
                                </div>
                            </div>

                            {isCompleted && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1"
                                >
                                    <Sparkles className="w-4 h-4 text-gold" />
                                </motion.div>
                            )}
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};

export default DestinyTracker;

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Wheel from './Wheel';
import DestinyTracker from './DestinyTracker';
import { spinWheelCategories } from '../utils/wheelData';
import useGameStore from '../store/useGameStore';

const WheelBoard = () => {
    const { currentStepIndex, forgeDestiny, isGenerating, spunValues } = useGameStore();

    const totalSteps = spinWheelCategories.length;
    const isAllSpun = Object.values(spunValues).every(v => v !== null);
    const currentCategory = spinWheelCategories[currentStepIndex];

    return (
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center z-10 mt-2 mb-8 relative px-4">

            {/* Step Indicator (Mobile/Small screens) */}
            {!isAllSpun && (
                <div className="flex lg:hidden flex-col items-center mb-8 w-full">
                    <div className="flex justify-between w-full max-w-md mb-2">
                        {spinWheelCategories.map((cat, idx) => (
                            <div
                                key={cat.id}
                                className={`h-1.5 flex-1 mx-1 rounded-full transition-all duration-500 ${idx < currentStepIndex
                                    ? 'bg-gold shadow-[0_0_10px_rgba(255,215,0,0.5)]'
                                    : idx === currentStepIndex
                                        ? 'bg-purple-500 animate-pulse'
                                        : 'bg-gray-800'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            )}

            <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
                {/* Tracker Side */}
                {!isAllSpun && (
                    <div className="w-full lg:w-auto order-2 lg:order-1">
                        <DestinyTracker spunValues={spunValues} currentStepIndex={currentStepIndex} />
                    </div>
                )}

                {/* The Current Wheel or Forge Button */}
                <div className="w-full lg:flex-1 relative min-h-[350px] flex items-center justify-center order-1 lg:order-2">
                    <AnimatePresence mode="wait">
                        {!isAllSpun ? (
                            <motion.div
                                key={currentCategory.id}
                                initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                exit={{ opacity: 0, scale: 1.1, rotateY: 30 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                className="w-full"
                            >
                                <Wheel category={currentCategory} />
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col items-center text-center py-12"
                            >
                                <div className="mb-8 relative text-center flex flex-col items-center">
                                    <motion.div
                                        className="absolute inset-0 bg-gold/20 blur-3xl rounded-full"
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    />
                                    <h2 className="font-cinzel-dec text-4xl md:text-6xl text-gold text-glow mb-4 relative z-10 leading-relaxed uppercase">
                                        The Fates Are Aligned
                                    </h2>
                                </div>

                                <p className="font-cinzel text-purple-200 text-lg md:text-xl tracking-widest mb-12 max-w-2xl px-4">
                                    Your essence has been gathered. Now, forge your legendary vessel.
                                </p>

                                <button
                                    onClick={forgeDestiny}
                                    disabled={isGenerating}
                                    className={`
                                        relative group overflow-hidden px-12 py-6 rounded-full 
                                        font-cinzel-dec text-2xl md:text-3xl font-bold tracking-[0.2em] text-white 
                                        shadow-[0_0_30px_rgba(255,215,0,0.4)] border-2 border-gold/80
                                        transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,215,0,0.8)]
                                        hover:-translate-y-2 hover:border-gold
                                        ${isGenerating ? 'opacity-80 cursor-wait bg-gray-900' : 'bg-gradient-to-b from-purple-900 to-black'}
                                    `}
                                >
                                    {isGenerating ? (
                                        <span className="animate-pulse">WEAVING DESTINY...</span>
                                    ) : (
                                        <span className="relative z-10 flex items-center gap-4">
                                            <span className="text-gold">✦</span>
                                            FORGE YOUR DESTINY
                                            <span className="text-gold">✦</span>
                                        </span>
                                    )}
                                    {!isGenerating && (
                                        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_ease-out_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0" />
                                    )}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default WheelBoard;

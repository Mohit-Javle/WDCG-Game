import React, { useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import useGameStore from '../store/useGameStore';
import { generateRarity } from '../utils/wheelData';

const Wheel = ({ category }) => {
    const { setSpunValue, isSpinning, setIsSpinning, spunValues } = useGameStore();
    const [rotation, setRotation] = useState(0);
    const controls = useAnimation();

    const isRarity = category.isWeighted;
    const options = isRarity
        ? ["Common", "Uncommon", "Rare", "Epic", "Legendary", "Mythic", "Legendary", "Epic"]
        : category.options;

    const segmentAngle = 360 / options.length;

    const spin = async () => {
        if (isSpinning) return;

        setIsSpinning(true);

        // Determine winning value
        let winningValue;
        let winningIndex;

        if (isRarity) {
            winningValue = generateRarity();
            // Find first index of the winning value for visual landing
            winningIndex = options.indexOf(winningValue);
            if (winningIndex === -1) winningIndex = 0;
        } else {
            winningIndex = Math.floor(Math.random() * options.length);
            winningValue = options[winningIndex];
        }

        // Calculate rotation
        const extraSpins = 360 * (6 + Math.floor(Math.random() * 4));
        const targetBaseAngle = 360 - ((winningIndex + 0.5) * segmentAngle);
        const finalRotation = rotation + extraSpins + targetBaseAngle - (rotation % 360);

        setRotation(finalRotation);

        await controls.start({
            rotate: finalRotation,
            transition: { duration: 4, ease: [0.15, 0, 0.15, 1] }
        });

        setIsSpinning(false);
        setSpunValue(category.id, winningValue);
    };

    // SVG parameters
    const size = 500;
    const center = size / 2;
    const radius = center - 10;

    return (
        <div className="flex flex-col items-center w-full max-w-2xl mx-auto py-0">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-4"
            >
                <h3 className="font-cinzel text-3xl md:text-5xl text-gold mb-2 text-glow uppercase tracking-widest">
                    {category.title}
                </h3>
                <p className="font-inter text-purple-300/80 italic tracking-widest text-sm">
                    Wheel of {category.title} awaits your command
                </p>
            </motion.div>

            <div className="relative w-[260px] h-[260px] md:w-[360px] md:h-[360px]">
                {/* Pointer (Top) */}
                <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-30 w-0 h-0 
                        border-l-[12px] border-r-[12px] border-t-[24px] 
                        border-l-transparent border-r-transparent border-t-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]" />

                {/* The Wheel SVG */}
                <motion.div
                    className="w-full h-full rounded-full shadow-[0_0_60px_rgba(0,0,0,0.9)] relative"
                    animate={controls}
                    initial={{ rotate: 0 }}
                >
                    <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full drop-shadow-2xl">
                        {options.map((opt, i) => {
                            const startAngle = i * segmentAngle - 90;
                            const endAngle = (i + 1) * segmentAngle - 90;
                            const x1 = center + radius * Math.cos(startAngle * Math.PI / 180);
                            const y1 = center + radius * Math.sin(startAngle * Math.PI / 180);
                            const x2 = center + radius * Math.cos(endAngle * Math.PI / 180);
                            const y2 = center + radius * Math.sin(endAngle * Math.PI / 180);

                            const largeArcFlag = segmentAngle > 180 ? 1 : 0;
                            const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

                            // Gold/Purple/Blue theme colors
                            const colors = ['#1a1a2e', '#16213e', '#1a0b2e', '#0f3460', '#2a1a2e', '#1a2e1a', '#2e1a1a', '#1a2a2a'];

                            return (
                                <g key={i}>
                                    <path
                                        d={pathData}
                                        fill={colors[i % colors.length]}
                                        stroke="#b1965a"
                                        strokeWidth="2"
                                        className="transition-colors duration-300"
                                    />
                                    {/* Visible Text */}
                                    <text
                                        x="50%"
                                        y="50%"
                                        transform={`rotate(${i * segmentAngle + segmentAngle / 2}, ${center}, ${center}) translate(0, -${radius * 0.7})`}
                                        textAnchor="middle"
                                        fill="#e2e8f0"
                                        className="font-cinzel text-[9px] md:text-xs font-bold uppercase tracking-tighter"
                                        style={{ pointerEvents: 'none' }}
                                    >
                                        {opt}
                                    </text>
                                </g>
                            );
                        })}
                        {/* Decorative Rings */}
                        <circle cx={center} cy={center} r={radius} fill="none" stroke="#b1965a" strokeWidth="8" opacity="0.3" />
                        <circle cx={center} cy={center} r={radius - 15} fill="none" stroke="#b1965a" strokeWidth="1" opacity="0.2" />

                        {/* Center Hub */}
                        <circle cx={center} cy={center} r="45" fill="#111827" stroke="#b1965a" strokeWidth="4" />
                        <circle cx={center} cy={center} r="35" fill="none" stroke="#b1965a" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                        <circle cx={center} cy={center} r="12" fill="#b1965a" className="drop-shadow-[0_0_5px_rgba(177,150,90,0.8)]" />
                    </svg>
                </motion.div>
            </div>

            <div className="mt-12 flex flex-col items-center gap-6">
                <button
                    onClick={spin}
                    disabled={isSpinning}
                    className={`group relative overflow-hidden px-16 py-3 rounded-full font-cinzel text-lg md:text-xl font-bold tracking-[0.3em] transition-all duration-500
                        ${isSpinning
                            ? 'bg-gray-900 border-gray-700 text-gray-500 cursor-wait'
                            : 'bg-gradient-to-b from-purple-800 to-black text-white border-2 border-gold/40 hover:border-gold hover:shadow-[0_0_35px_rgba(255,215,0,0.35)] hover:-translate-y-1'
                        }`}
                >
                    <span className="relative z-10 flex items-center gap-3">
                        {isSpinning ? (
                            <span className="animate-pulse">SPINNING...</span>
                        ) : (
                            <>
                                <span className="text-gold text-sm animate-pulse">✦</span>
                                TAP TO SPIN
                                <span className="text-gold text-sm animate-pulse">✦</span>
                            </>
                        )}
                    </span>
                    {!isSpinning && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-out_infinite]" />
                    )}
                </button>

                <p className="font-cinzel text-gray-600 text-[10px] md:text-xs tracking-[0.2em] uppercase">
                    Step {spunValues[category.id] ? 'Completed' : 'Awaiting Spin'}
                </p>
            </div>

        </div>
    );
};

export default Wheel;

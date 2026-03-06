import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sword, Shield, Zap, Wand2 } from 'lucide-react';

const LandingPage = ({ onStart }) => {
    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050510]">
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full animate-pulse delay-700" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full hero-gradient pointer-events-none" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="mb-8"
                >
                    <div className="relative inline-block">
                        <Sparkles className="absolute -top-12 -right-12 text-gold w-12 h-12 animate-pulse" />
                        <Sparkles className="absolute -bottom-8 -left-12 text-purple-400 w-8 h-8 animate-pulse delay-500" />

                        <motion.h1
                            className="font-cinzel-dec text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-gold via-yellow-500 to-yellow-800 drop-shadow-[0_0_30px_rgba(255,215,0,0.3)] tracking-tighter"
                            animate={{
                                textShadow: [
                                    "0 0 20px rgba(255,215,0,0.2)",
                                    "0 0 40px rgba(255,215,0,0.4)",
                                    "0 0 20px rgba(255,215,0,0.2)"
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            DESTINY
                        </motion.h1>
                    </div>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1, duration: 1.5 }}
                        className="h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent my-4"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="font-cinzel text-xl md:text-3xl text-purple-200 tracking-[0.4em] uppercase"
                    >
                        Forge Your Legend
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="flex gap-8 mb-16"
                >
                    {[Sword, Shield, Zap, Wand2].map((Icon, i) => (
                        <motion.div
                            key={i}
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                            className="p-4 rounded-full glass-premium-accent border-gold/10"
                        >
                            <Icon className="text-gold/40 w-6 h-6" />
                        </motion.div>
                    ))}
                </motion.div>

                <motion.button
                    onClick={onStart}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-12 py-5 overflow-hidden rounded-full font-cinzel text-2xl font-bold tracking-[0.3em] text-white transition-all duration-500"
                >
                    {/* Glowing Aura Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 animate-border-glow opacity-80" />
                    <div className="absolute inset-0 bg-black scale-95 rounded-full group-hover:scale-90 transition-transform duration-500" />

                    <span className="relative z-10 flex items-center gap-4">
                        ENTER THE REALM
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            →
                        </motion.span>
                    </span>

                    {/* Sparkle effects on hover */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute top-2 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
                        <div className="absolute bottom-2 right-1/4 w-1 h-1 bg-white rounded-full animate-ping delay-300" />
                    </div>
                </motion.button>
            </div>

            {/* Bottom Decor */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 3, duration: 2 }}
                className="absolute bottom-8 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-gold/50 to-transparent" />
                <span className="font-cinzel text-[10px] text-gold/50 tracking-[0.5em] uppercase">Scroll to explore</span>
            </motion.div>
        </div>
    );
};

export default LandingPage;

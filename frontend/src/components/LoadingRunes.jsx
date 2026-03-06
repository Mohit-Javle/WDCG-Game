import { motion } from 'framer-motion';

const LoadingRunes = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] w-full text-center p-8 space-y-12">
            <div className="relative w-40 h-40">
                {/* Outer Ring */}
                <motion.div
                    className="absolute inset-0 rounded-full border-t-2 border-l-2 border-purple-500 opacity-70"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                {/* Middle Ring */}
                <motion.div
                    className="absolute inset-2 rounded-full border-b-2 border-r-2 border-gold opacity-80"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                {/* Inner Ring */}
                <motion.div
                    className="absolute inset-5 rounded-full border-2 border-dashed border-blue-400 opacity-60"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />

                {/* Center Rune */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center text-4xl font-cinzel text-gold text-glow"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    ✧
                </motion.div>
            </div>

            <motion.div
                className="font-cinzel text-2xl md:text-3xl text-gold-light tracking-wider text-glow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    The fates are weaving your destiny...
                </motion.span>
            </motion.div>
        </div>
    );
};

export default LoadingRunes;

import { motion } from 'framer-motion';

const StatBar = ({ label, value, icon, color = 'bg-blue-500', delay = 0 }) => {
    return (
        <div className="flex flex-col mb-4 group">
            <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2.5">
                    <div className="p-1 px-1.5 rounded-lg bg-white/5 border border-white/5 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/10">
                        {icon}
                    </div>
                    <span className="text-xs font-cinzel text-gray-400 tracking-[0.2em] font-bold group-hover:text-white transition-colors">
                        {label}
                    </span>
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-lg font-cinzel text-white leading-none">{value}</span>
                    <span className="text-[10px] font-inter text-gray-500 uppercase tracking-tighter">/ 100</span>
                </div>
            </div>

            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
                {/* Glow layer for high stats */}
                {value > 80 && (
                    <div className={`absolute inset-0 opacity-20 blur-sm ${color} animate-pulse`} />
                )}

                <motion.div
                    className={`h-full rounded-full relative z-10 ${color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
                >
                    {/* Inner Shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer scale-x-[500%] origin-left" />
                </motion.div>
            </div>
        </div>
    );
};

export default StatBar;

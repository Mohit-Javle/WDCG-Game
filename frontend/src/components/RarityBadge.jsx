import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for merging tailwind classes safely
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const RarityBadge = ({ rarity, className }) => {
    const getColors = () => {
        switch (rarity) {
            case 'Mythic':
                return 'bg-black text-white border-2 border-transparent rarity-mythic font-bold shadow-[0_0_15px_rgba(255,255,255,0.5)]';
            case 'Legendary':
                return 'bg-yellow-900/80 text-yellow-300 border-yellow-400 rarity-legendary font-bold';
            case 'Epic':
                return 'bg-purple-900/80 text-purple-300 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)]';
            case 'Rare':
                return 'bg-blue-900/80 text-blue-300 border-blue-400';
            case 'Uncommon':
                return 'bg-green-900/80 text-green-300 border-green-500';
            case 'Common':
            default:
                return 'bg-gray-800 text-gray-300 border-gray-500';
        }
    };

    return (
        <div
            className={cn(
                "px-3 py-1 text-xs md:text-sm uppercase tracking-widest font-cinzel rounded border absolute z-10 backdrop-blur-sm",
                getColors(),
                className
            )}
        >
            {rarity}
        </div>
    );
};

export default RarityBadge;

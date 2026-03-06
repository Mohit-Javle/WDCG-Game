import React, { useState } from 'react';
import useGameStore from '../store/useGameStore';
import MiniCard from './MiniCard';
import CardModal from './CardModal';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Gallery = () => {
    const { gallery, clearGallery } = useGameStore();
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [filterRarity, setFilterRarity] = useState('All');
    const [filterRace, setFilterRace] = useState('All');

    const rarities = ['All', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
    const races = ['All', 'Human', 'Demon', 'God', 'Alien', 'Dragon', 'Undead', 'Fae', 'Machine'];

    const filteredGallery = gallery.filter(char => {
        const matchRarity = filterRarity === 'All' || char.rarity === filterRarity;
        const matchRace = filterRace === 'All' || char.race === filterRace;
        return matchRarity && matchRace;
    });

    if (gallery.length === 0) {
        return (
            <div className="w-full max-w-7xl mx-auto px-4 py-16 text-center border-t border-gray-800" id="gallery">
                <h2 className="font-cinzel text-3xl md:text-5xl text-gray-500 mb-6">Gallery of Legends</h2>
                <p className="font-inter text-gray-400 italic text-lg">
                    No cards yet — spin the wheels to forge your first champion!
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-16 md:py-24 border-t border-gray-800/50" id="gallery">

            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-800 pb-6 gap-6">
                <div>
                    <h2 className="font-cinzel text-4xl md:text-6xl text-gold text-glow mb-4">
                        Gallery of Legends
                    </h2>
                    <p className="font-inter text-gray-400 text-lg">
                        You have forged <span className="text-purple-400 font-bold">{gallery.length}</span> characters.
                    </p>
                </div>

                <button
                    onClick={() => clearGallery()}
                    className="flex items-center gap-2 px-4 py-2 text-red-400 border border-red-900/50 rounded hover:bg-red-900/20 transition-colors"
                >
                    <Trash2 size={16} />
                    Clear All
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-6 mb-10 bg-secondary-dark p-6 rounded-xl border border-gray-800">
                <div className="flex-1 min-w-[200px]">
                    <label className="block font-cinzel text-gray-400 mb-2">Filter by Rarity</label>
                    <select
                        value={filterRarity}
                        onChange={(e) => setFilterRarity(e.target.value)}
                        className="w-full bg-primary-dark border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:border-purple-500 font-inter"
                    >
                        {rarities.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
                <div className="flex-1 min-w-[200px]">
                    <label className="block font-cinzel text-gray-400 mb-2">Filter by Race</label>
                    <select
                        value={filterRace}
                        onChange={(e) => setFilterRace(e.target.value)}
                        className="w-full bg-primary-dark border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:border-purple-500 font-inter"
                    >
                        {races.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
            </div>

            {/* Grid */}
            {filteredGallery.length > 0 ? (
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    layout
                >
                    {filteredGallery.map((char) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            key={char.id}
                        >
                            <MiniCard character={char} onClick={() => setSelectedCharacter(char)} />
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="text-center py-20 text-gray-500 italic font-inter">
                    No characters match your current filters.
                </div>
            )}

            {/* Modal */}
            {selectedCharacter && (
                <CardModal
                    character={selectedCharacter}
                    onClose={() => setSelectedCharacter(null)}
                />
            )}
        </div>
    );
};

export default Gallery;

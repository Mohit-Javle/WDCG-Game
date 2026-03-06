import { create } from 'zustand';
import { generateName } from '../utils/nameGenerator';
import { calculateStats } from '../utils/statCalculator';
import { generateLore } from '../utils/loreGenerator';
import { generateCharacterImage } from '../utils/nanobanana';

const initialState = {
    spunValues: {
        race: null,
        power: null,
        weakness: null,
        weapon: null,
        rarity: null
    },
    currentStepIndex: 0,
    isSpinning: false,
    isGenerating: false,
    generatedCharacter: null,
    gallery: (JSON.parse(localStorage.getItem('wheelOfDestinyGallery')) || []).filter(char => {
        // Sanity check: Filter out broken placeholder URLs from previous versions
        return char.imageUrl &&
            char.imageUrl.startsWith('http') ||
            char.imageUrl.startsWith('data:');
    })
};

const useGameStore = create((set, get) => ({
    ...initialState,

    setSpunValue: (category, value) => set(state => {
        const nextStepIndex = state.currentStepIndex + 1;
        return {
            spunValues: { ...state.spunValues, [category]: value },
            currentStepIndex: nextStepIndex
        };
    }),

    setIsSpinning: (isSpinning) => set({ isSpinning }),

    resetWheels: () => set({
        spunValues: { race: null, power: null, weakness: null, weapon: null, rarity: null },
        currentStepIndex: 0,
        generatedCharacter: null
    }),

    forgeDestiny: async () => {
        const { spunValues } = get();

        const allSpun = Object.values(spunValues).every(val => val !== null);
        if (!allSpun) return;

        set({ isGenerating: true });

        try {
            // 1. Generate Metadata IMMEDIATELY
            const name = generateName(spunValues.race, spunValues.power);
            const stats = calculateStats(spunValues.race, spunValues.rarity, spunValues.power);
            const lore = generateLore(
                name,
                spunValues.race,
                spunValues.power,
                spunValues.weakness,
                spunValues.weapon,
                spunValues.rarity
            );
            const seed = Math.floor(Math.random() * 100000000);

            // Create preliminary character object so the UI can show the card
            const partialCharacter = {
                id: Date.now().toString(),
                ...spunValues,
                name,
                stats,
                lore,
                seed,
                imageUrl: null, // Loading initially
                dateCreated: new Date().toISOString()
            };

            // Set immediately to reveal the card!
            set({ generatedCharacter: partialCharacter, isGenerating: false });

            // Smooth scroll to card
            setTimeout(() => {
                document.getElementById('card')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);

            // 2. Fetch Image asynchronously
            try {
                const imageUrl = await generateCharacterImage(
                    spunValues.race,
                    spunValues.power,
                    spunValues.weakness,
                    spunValues.weapon,
                    spunValues.rarity,
                    seed
                );

                // Update character with image
                set(state => ({
                    generatedCharacter: state.generatedCharacter ? { ...state.generatedCharacter, imageUrl } : null
                }));
            } catch (imageError) {
                console.error("Image generation failed:", imageError);
                // We keep imageURL null, the CharacterCard already handles error state
            }

        } catch (error) {
            console.error("Failed to forge destiny metadata:", error);
            set({ isGenerating: false });
        }
    },

    updateCharacterImage: (imageUrl) => set(state => ({
        generatedCharacter: state.generatedCharacter ? { ...state.generatedCharacter, imageUrl } : null
    })),

    saveToGallery: async () => {
        const { generatedCharacter, gallery } = get();
        if (!generatedCharacter || !generatedCharacter.imageUrl) return;

        const exists = gallery.some(c => c.id === generatedCharacter.id);
        if (exists) return;

        const newGallery = [generatedCharacter, ...gallery];
        set({ gallery: newGallery });
        localStorage.setItem('wheelOfDestinyGallery', JSON.stringify(newGallery));

        // Backend Sync
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const { default: api } = await import('../utils/api');
                await api.post('/cards', generatedCharacter);
            } catch (err) {
                console.error("Failed to sync card to backend:", err);
            }
        }
    },

    clearGallery: async () => {
        console.log("clearGallery triggered");
        const token = localStorage.getItem('token');
        if (token) {
            console.log("Token found, confirming with user...");
            if (!window.confirm("This will clear your cloud gallery too. Proceed?")) return;

            try {
                console.log("Calling DELETE /api/cards...");
                const { default: api } = await import('../utils/api');
                const res = await api.delete('/cards');
                console.log("Backend response:", res.data);
            } catch (err) {
                console.error("Failed to clear backend gallery:", err);
            }
        } else {
            console.log("No token found, clearing local only.");
        }

        set({ gallery: [] });
        localStorage.removeItem('wheelOfDestinyGallery');
    },

    syncWithBackend: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const { default: api } = await import('../utils/api');
            const res = await api.get('/cards');
            set({ gallery: res.data });
            localStorage.setItem('wheelOfDestinyGallery', JSON.stringify(res.data));
        } catch (err) {
            console.error("Failed to fetch gallery from backend:", err);
        }
    }
}));

export default useGameStore;

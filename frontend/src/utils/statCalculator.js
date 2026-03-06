const baseStats = {
    God: { attack: 70, defense: 80, speed: 60, intelligence: 90 },
    Demon: { attack: 90, defense: 60, speed: 85, intelligence: 65 },
    Dragon: { attack: 85, defense: 85, speed: 70, intelligence: 70 },
    Machine: { attack: 65, defense: 95, speed: 55, intelligence: 88 },
    Alien: { attack: 72, defense: 68, speed: 92, intelligence: 85 },
    Undead: { attack: 78, defense: 75, speed: 50, intelligence: 72 },
    Fae: { attack: 55, defense: 60, speed: 95, intelligence: 90 },
    Human: { attack: 65, defense: 65, speed: 65, intelligence: 65 },
};

const rarityMultiplier = {
    Common: 0.6,
    Uncommon: 0.75,
    Rare: 0.9,
    Epic: 1.1,
    Legendary: 1.35,
    Mythic: 1.6
};

const powerBoost = {
    "Fire Manipulation": { attack: 15 },
    "Time Control": { speed: 15 },
    "Healing": { defense: 15 },
    "Mind Control": { intelligence: 15 },
    "Telekinesis": { speed: 5, attack: 10 },
    "Shadow Cloning": { speed: 10, defense: 5 },
    "Lightning Strike": { attack: 12, speed: 8 },
    "Void Absorption": { defense: 10, intelligence: 10 }
};

export const calculateStats = (race, rarity, power) => {
    const base = baseStats[race] || { attack: 50, defense: 50, speed: 50, intelligence: 50 };
    const multi = rarityMultiplier[rarity] || 1.0;
    const boost = powerBoost[power] || {};

    const calculateWithCap = (baseVal, boostVal = 0) => {
        return Math.min(100, Math.round((baseVal * multi) + boostVal));
    };

    return {
        attack: calculateWithCap(base.attack, boost.attack),
        defense: calculateWithCap(base.defense, boost.defense),
        speed: calculateWithCap(base.speed, boost.speed),
        intelligence: calculateWithCap(base.intelligence, boost.intelligence)
    };
};

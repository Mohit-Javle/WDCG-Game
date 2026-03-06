export const wheelsInfo = {
    race: ["Human", "Demon", "God", "Alien", "Dragon", "Undead", "Fae", "Machine"],
    power: [
        "Telekinesis", "Fire Manipulation", "Time Control", "Shadow Cloning",
        "Healing", "Lightning Strike", "Void Absorption", "Mind Control"
    ],
    weakness: [
        "Silver", "Sunlight", "Cold Iron", "Loud Sound",
        "Holy Water", "Pure Emotion", "Salt", "Mirror Reflection"
    ],
    weapon: [
        "Ancient Sword", "Dual Daggers", "Magic Staff", "Cursed Bow",
        "Bare Hands", "Chain Scythe", "Forbidden Tome", "Energy Gauntlets"
    ]
};

const rarityOptions = [
    { value: "Common", weight: 40 },
    { value: "Uncommon", weight: 25 },
    { value: "Rare", weight: 20 },
    { value: "Epic", weight: 10 },
    { value: "Legendary", weight: 4 },
    { value: "Mythic", weight: 1 }
];

export const generateRarity = () => {
    const totalWeight = rarityOptions.reduce((acc, curr) => acc + curr.weight, 0);
    let random = Math.random() * totalWeight;

    for (const option of rarityOptions) {
        if (random < option.weight) {
            return option.value;
        }
        random -= option.weight;
    }
    return "Common"; // Fallback
};

export const spinWheelCategories = [
    { id: "race", title: "Race", options: wheelsInfo.race },
    { id: "power", title: "Power", options: wheelsInfo.power },
    { id: "weakness", title: "Weakness", options: wheelsInfo.weakness },
    { id: "weapon", title: "Weapon", options: wheelsInfo.weapon },
    { id: "rarity", title: "Rarity", isWeighted: true }
];

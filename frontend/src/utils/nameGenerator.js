export const nameMap = {
    // Demons
    "Demon+Fire Manipulation": "Zareth, the Burning Doom",
    "Demon+Shadow Cloning": "Malakai, the Unseen Legion",
    "Demon+Void Absorption": "Xylos, Devourer of Light",
    "Demon+Mind Control": "Lilith, the Puppeteer",

    // Gods
    "God+Time Control": "Aethos, Warden of Eternity",
    "God+Healing": "Solaria, the Lightbringer",
    "God+Lightning Strike": "Zephyros, Thunder Lord",
    "God+Telekinesis": "Omnis, the Mover of Worlds",

    // Aliens
    "Alien+Void Absorption": "Xyn-9, the Hollow Devourer",
    "Alien+Telekinesis": "Zalor, the Mind Bender",
    "Alien+Time Control": "Vortex-Prime, Reality Weaver",

    // Dragons
    "Dragon+Lightning Strike": "Vorrakh, Storm Ancient",
    "Dragon+Fire Manipulation": "Ignis, the World Burner",
    "Dragon+Healing": "Aura, the Lifeblood Wyrm",

    // Fae
    "Fae+Mind Control": "Sylphi, Queen of Illusions",
    "Fae+Time Control": "Oberon, the Timeless Trickster",
    "Fae+Healing": "Lyra, the Forest Whisper",

    // Machine
    "Machine+Lightning Strike": "Unit-73, the Overloader",
    "Machine+Void Absorption": "Nexus, the Energy Siphon",
    "Machine+Shadow Cloning": "Swarm-X, the Replicator",

    // Undead
    "Undead+Shadow Cloning": "Morbus, Lord of the Horde",
    "Undead+Time Control": "Kharon, the Time Walker",
    "Undead+Void Absorption": "Nihil, the Soul Drinker",

    // Human
    "Human+Telekinesis": "Aria, the Awakened",
    "Human+Healing": "Elara, the Saint of Hope",
    "Human+Fire Manipulation": "Kael, the Ember Knight"
};

const prefixes = ["The Great", "Lord", "Lady", "Master", "Warden", "Herald", "Seeker", "Champion"];
const suffixes = ["of the Abyss", "the Resolute", "the Mighty", "of the Stars", "the Cursed", "the Blessed", "the Eternal"];

export const generateName = (race, power) => {
    const key = `${race}+${power}`;
    if (nameMap[key]) return nameMap[key];

    // Fallback generation
    const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randomSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];

    // Random base names if we need them
    const names = ["Aelion", "Brant", "Caelum", "Darius", "Eryx", "Fenris", "Gael", "Hektor", "Icarus", "Jorun", "Kaelen", "Lycus", "Mael", "Nero", "Orion", "Pax", "Quintus", "Ronin", "Soren", "Tariq", "Urien", "Vane", "Wren", "Xander", "Ymiron", "Zane"];
    const randomName = names[Math.floor(Math.random() * names.length)];

    const layouts = [
        `${randomName}, ${randomPrefix} ${race}`,
        `${randomName}, the ${power} ${race}`,
        `${randomName} ${randomSuffix}`
    ];

    return layouts[Math.floor(Math.random() * layouts.length)];
};

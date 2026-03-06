const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const RACE_DESCRIPTORS = {
    'Human': 'realistic human features, battle-worn steel armor, heroic adventurer stance, cinematic fantasy portrait',
    'Demon': 'terrifying demonic entity, massive curved horns, glowing red eyes, obsidian skin, hellfire smoke, jagged hellish armor',
    'God': 'divine celestial deity, ethereal golden halo, transcendent glowing eyes, flowing white silk robes, blinding divine light',
    'Alien': 'extra-terrestrial grey being, bioluminescent blue skin patterns, large solid black eyes, sleek futuristic cyber-armor',
    'Dragon': 'humanoid dragon warrior, realistic dragon scales, massive wings, reptilian vertical pupils, ancient draconic plate armor',
    'Undead': 'ghastly liche warrior, skeletal features, spectral green soul-fire eyes, tattered regal rags, rusted ancient necromancer armor',
    'Fae': 'mystical forest spirit, translucent shimmering wings, sharp pointed ears, leaf-patterned emerald armor, glowing nature aura',
    'Machine': 'high-tech advanced android, brushed chrome plating, glowing blue circuitry, mechanical joints, sleek futuristic tactical suit'
};

const POWER_DESCRIPTORS = {
    'Fire Manipulation': 'surrounded by raging orange fire, crackling embers, hands engulfed in intense flames',
    'Time Control': 'shimmering blue temporal distortions, hovering clockwork gears, chronal energy ripples',
    'Healing': 'shimmering holy light, cascading green sparkles, restorative divine energy aura',
    'Mind Control': 'purple psychic energy waves, glowing hypnotic eyes, radiating mental pressure',
    'Telekinesis': 'objects floating in mid-air, blue psychic ripples, invisible mental force',
    'Shadow Cloning': 'surrounded by shadowy misty clones, dark ninja aesthetic, void-like silhouettes',
    'Lightning Strike': 'crackling electric arcs, storm clouds, glowing blue lightning sparks everywhere',
    'Void Absorption': 'dark circular energy void, black hole effect, light-consuming absolute darkness'
};

async function tryGemini(model, prompt) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
    const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    });

    if (!response.ok) throw new Error(`Gemini ${response.status}`);
    const data = await response.json();
    const base64 = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data ||
        data.candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;

    if (!base64) throw new Error("No image data");
    return `data:image/jpeg;base64,${base64}`;
}

export const generateCharacterImage = async (race, power, weakness, weapon, rarity, seed) => {
    const raceVisual = RACE_DESCRIPTORS[race] || RACE_DESCRIPTORS['Human'];
    const powerVisual = POWER_DESCRIPTORS[power] || '';
    const uniqueSeed = seed || Math.floor(Math.random() * 100000000);

    // Construct a MASTERPIECE prompt
    const prompt = `Extreme quality close-up fantasy portrait of a ${race} ${rarity} character. 
    APPEARANCE: ${raceVisual}. 
    POWER: ${powerVisual}. 
    EQUIPMENT: wielding a mythical ${weapon}. 
    STYLE: cinematic fantasy masterpiece, realistic oil painting, sharp focus, volumetric lighting, dark atmospheric background, 8k resolution, award-winning illustration.
    UNIQUE ID: [${uniqueSeed}]`.trim();

    console.log(`[Nanobanana] Forge Vision for: ${race} x ${power}`);

    // Tier 1: Gemini (Pro Quality)
    if (API_KEY && API_KEY.startsWith('AIza')) {
        try {
            return await tryGemini("gemini-2.0-flash-exp-image-generation", prompt);
        } catch (e) {
            console.log("[Nanobanana] Gemini failed -> Falling back to Pollinations.");
        }
    }

    // Tier 2: Pollinations (Reliable Dynamic AI)
    const pollinationsUrl = `https://pollinations.ai/p/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=${uniqueSeed}&model=turbo&nologo=true`;

    return pollinationsUrl;
};


export const generateLore = (name, race, power, weakness, weapon, rarity) => {
    const templates = [
        `Born from the depths of ${race} lineage, ${name} commands ${power} with terrifying precision. Their only known weakness — ${weakness} — is a secret few have lived to tell. Armed with the ${weapon}, they seek their true destiny.`,

        `Legends speak of ${name}, a ${rarity} ${race} whose ${weapon} has ended a thousand battles before they began. The ancient power of ${power} flows through their very blood, though they must forever guard against ${weakness}.`,

        `An anomaly among the ${race}, ${name} awakened to the chaotic force of ${power} during the great sundering. Wielding the fabled ${weapon}, their tale is one of conquest—if their fatal flaw of ${weakness} doesn't claim them first.`,

        `Forged in the ethereal realms, the ${rarity} warrior known as ${name} bears the unstoppable blessing of ${power}. They stride into the abyss clutching their ${weapon}, hoping none discover their crippling vulnerability to ${weakness}.`,

        `Once a mere outcast, ${name} rose to prominence within the ${race} hierarchy by mastering ${power}. Though the ${weapon} they carry hums with lethal intent, whispered rumors suggest ${weakness} could be their undoing.`
    ];

    return templates[Math.floor(Math.random() * templates.length)];
};

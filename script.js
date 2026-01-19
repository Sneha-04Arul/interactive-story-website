const storyData = {
    start: {
        text: "You wake up in a mysterious forest. Two paths lie ahead.",
        choices: [
            { text: "Take the left path", next: "scene3" },
            { text: "Take the right path", next: "scene5" }
        ]
    },

    scene3: {
        text: "You find an abandoned house.",
        choices: [
            { text: "Enter the house", next: "ending2" },
            { text: "Run away", next: "ending1" }
        ]
    },

    scene5: {
        text: "A river blocks your way.",
        choices: [
            { text: "Swim across", next: "ending3" },
            { text: "Follow the river", next: "scene6" }
        ]
    },

    scene6: {
        text: "You hear strange whispers from the trees.",
        choices: [
            { text: "Investigate the sound", next: "scene7" },
            { text: "Ignore and move on", next: "scene8" }
        ]
    },

    scene7: {
        text: "A wounded traveler asks for help.",
        choices: [
            { text: "Help the traveler", next: "scene9" },
            { text: "Leave silently", next: "ending6" }
        ]
    },

    scene8: {
        text: "You find a glowing stone on the ground.",
        choices: [
            { text: "Pick it up", next: "scene15" },
            { text: "Walk away", next: "ending4" }
        ]
    },

    scene9: {
        text: "The traveler reveals a hidden cave nearby.",
        choices: [
            { text: "Enter the cave", next: "scene10" },
            { text: "Ignore the cave", next: "ending8" }
        ]
    },

    scene10: {
        text: "Ancient symbols glow on the cave walls.",
        choices: [
            { text: "Touch the symbols", next: "scene11" },
            { text: "Walk deeper", next: "scene12" }
        ]
    },

    scene11: {
        text: "An ancient guardian awakens.",
        choices: [
            { text: "Bow respectfully", next: "ending9" },
            { text: "Fight", next: "scene13" }
        ]
    },

    scene12: {
        text: "Two weapons lie before you.",
        choices: [
            { text: "Take the sword", next: "scene13" },
            { text: "Take the staff", next: "scene14" }
        ]
    },

    scene13: {
        text: "The guardian challenges your courage.",
        choices: [
            { text: "Stand firm", next: "ending10" },
            { text: "Retreat", next: "ending1" }
        ]
    },

    scene14: {
        text: "The staff grants magical protection.",
        choices: [
            { text: "Face the guardian", next: "ending11" },
            { text: "Leave safely", next: "ending4" }
        ]
    },

    scene15: {
        text: "The stone reveals a glowing map to a mountain.",
        choices: [
            { text: "Follow the map", next: "scene21" },
            { text: "Ignore it", next: "ending7" }
        ]
    },

    scene21: {
        text: "You reach a frozen mountain pass.",
        choices: [
            { text: "Climb higher", next: "scene22" },
            { text: "Search for a cave", next: "scene23" }
        ]
    },

    scene22: {
        text: "The climb drains your strength.",
        choices: [
            { text: "Push forward", next: "scene24" },
            { text: "Turn back", next: "ending13" }
        ]
    },

    scene23: {
        text: "Ancient markings glow inside the cave.",
        choices: [
            { text: "Touch them", next: "scene25" },
            { text: "Rest", next: "scene26" }
        ]
    },

    scene24: {
        text: "A crystal altar stands at the peak.",
        choices: [
            { text: "Place the relic", next: "ending14" },
            { text: "Destroy the relic", next: "ending15" }
        ]
    },

    scene25: {
        text: "A spirit emerges.",
        choices: [
            { text: "Speak calmly", next: "ending16" },
            { text: "Attack", next: "ending17" }
        ]
    },

    scene26: {
        text: "Visions of the future overwhelm you.",
        choices: [
            { text: "Accept them", next: "ending18" },
            { text: "Resist", next: "ending19" }
        ]
    },

    // ENDINGS
    ending1: { text: "You escape safely but never learn the truth. (Ending 1)", choices: [] },
    ending2: { text: "You discover hidden treasure. (Ending 2)", choices: [] },
    ending3: { text: "You survive the river. (Ending 3)", choices: [] },
    ending4: { text: "You live peacefully in a village. (Ending 4)", choices: [] },
    ending5: { text: "Wisdom rewards your kindness. (Ending 5)", choices: [] },
    ending6: { text: "Guilt haunts you forever. (Ending 6)", choices: [] },
    ending7: { text: "The stone grants mysterious power. (Ending 7)", choices: [] },
    ending8: { text: "You choose a quiet life. (Ending 8)", choices: [] },
    ending9: { text: "The guardian blesses you. (Ending 9)", choices: [] },
    ending10:{ text: "You become a legend. (Ending 10)", choices: [] },
    ending11:{ text: "The relic calls you onward. (Ending 11)", choices: [] },
    ending13:{ text: "You abandon the mountain secret. (Ending 13)", choices: [] },
    ending14:{ text: "You become the realm’s guardian. (Ending 14)", choices: [] },
    ending15:{ text: "Magic fades from the world. (Ending 15)", choices: [] },
    ending16:{ text: "Eternal knowledge is yours. (Ending 16)", choices: [] },
    ending17:{ text: "Your legend ends abruptly. (Ending 17)", choices: [] },
    ending18:{ text: "You master destiny itself. (Ending 18)", choices: [] },
    ending19:{ text: "You are lost between realities. (Ending 19)", choices: [] }
};

const storyText = document.getElementById("story-text");
const choicesDiv = document.getElementById("choices");

function showScene(key) {
    const scene = storyData[key];
    storyText.classList.toggle("ending", scene.choices.length === 0);
    storyText.innerText = scene.text;
    choicesDiv.innerHTML = "";

    if (scene.choices.length === 0) {
        const btn = document.createElement("button");
        btn.innerText = "Restart Story";
        btn.onclick = () => showScene("start");
        choicesDiv.appendChild(btn);
        return;
    }

    scene.choices.forEach(c => {
        const btn = document.createElement("button");
        btn.innerText = c.text;
        btn.onclick = () => showScene(c.next);
        choicesDiv.appendChild(btn);
    });
}

showScene("start");

const keyboard = document.getElementById("keyboard");
const textOutput = document.getElementById("textOutput");

let selectedMei = null;


// =====================================================
// UYIR VOWEL MARKERS
// =====================================================

const uyirMarkers = {
    "அ": "",
    "ஆ": "𑀸",
    "இ": "𑀺",
    "ஈ": "𑀻",
    "உ": "𑀼",
    "ஊ": "𑀽",
    "எ": "𑁂",
    "ஏ": "𑁂",
    "ஐ": "𑁃",
    "ஒ": "𑁄",
    "ஓ": "𑁄",
    "ஔ": "𑁅"
};


// =====================================================
// LOAD CHARACTERS FROM JSON
// =====================================================

async function loadCharacters() {

    try {

        const response = await fetch("data/characters.json");

        if (!response.ok) {
            throw new Error(
                `Could not load characters.json. Status: ${response.status}`
            );
        }

        const characters = await response.json();

        console.log("Characters loaded:", characters);
        console.log("Number of characters:", characters.length);


        // Create keyboard buttons
        characters.forEach(character => {

            const button = document.createElement("button");

            button.className = "key";
            button.type = "button";


            // Button display
            button.innerHTML = `
                <span class="glyph">${character.tamizhi}</span>
                <span class="reference">${character.tamil}</span>
                <span class="sound">${character.sound}</span>
            `;


            // =================================================
            // BUTTON CLICK
            // =================================================

            button.addEventListener("click", () => {


                // ---------------------------------------------
                // MEI Ezhuththu
                // ---------------------------------------------

                if (character.category === "Mei Ezhuththu") {

                    selectedMei = character;

                    console.log(
                        "Selected Mei:",
                        character.tamil,
                        character.tamizhi
                    );

                    return;
                }


                // ---------------------------------------------
                // UYIR Ezhuththu
                // ---------------------------------------------

                if (character.category === "Uyir Ezhuththu") {


                    // If no Mei is selected
                    if (selectedMei === null) {

                        textOutput.value += character.tamizhi;

                        console.log(
                            "Uyir:",
                            character.tamil,
                            "→",
                            character.tamizhi
                        );

                        return;
                    }


                    // Get the vowel marker
                    const marker = uyirMarkers[character.tamil];


                    // Safety check
                    if (marker === undefined) {

                        console.error(
                            "No marker found for:",
                            character.tamil
                        );

                        return;
                    }


                    // -----------------------------------------
                    // COMBINE MEI + UYIR
                    // -----------------------------------------

                    const combined =
                        selectedMei.tamizhi + marker;


                    // Add combined character to output
                    textOutput.value += combined;


                    console.log(
                        "Combination:",
                        selectedMei.tamil,
                        "+",
                        character.tamil,
                        "=",
                        combined
                    );


                    // Reset selected Mei
                    selectedMei = null;

                }

            });


            // Add button to keyboard
            keyboard.appendChild(button);

        });

    }

    catch (error) {

        console.error(
            "Keyboard loading error:",
            error
        );

    }

}


// =====================================================
// SPACE
// =====================================================

document.getElementById("space").addEventListener("click", () => {

    textOutput.value += " ";

    selectedMei = null;

});


// =====================================================
// BACKSPACE
// =====================================================

document.getElementById("backspace").addEventListener("click", () => {

    textOutput.value =
        textOutput.value.slice(0, -1);

    selectedMei = null;

});


// =====================================================
// CLEAR
// =====================================================

document.getElementById("clear").addEventListener("click", () => {

    textOutput.value = "";

    selectedMei = null;

});


// =====================================================
// START KEYBOARD
// =====================================================

loadCharacters();
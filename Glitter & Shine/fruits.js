// --- CONFIGURE CORRECT COMBINATION HERE ---
// Order is LEFT → RIGHT in #chosen
const correctCombo = ["coconut.png", "peach.png", "cherry.png"];

// Selectors
const fruits = document.querySelectorAll("#fruits img");
const chosenSlots = document.querySelectorAll("#chosen div");
const dialog = document.getElementById('feed');
const fruit_div = document.getElementById('fruits');
const cake = document.createElement("img");
cake.src = "images/cake.png";
cake.style.width = "5vw";
cake.style.height = "5vw";

// Add click behavior to fruits
fruits.forEach(fruit => {
    fruit.addEventListener("click", () => {
        placeFruit(fruit);
    });
});

function placeFruit(fruit) {
    // Find first empty slot FROM RIGHT → LEFT
    for (let i = chosenSlots.length - 1; i >= 0; i--) {
        if (chosenSlots[i].children.length === 0) {

            // Clone for chosen slot
            const clone = fruit.cloneNode();

            // Place clone into chosen
            chosenSlots[i].appendChild(clone);

            // Hide the original fruit
            fruit.style.visibility = "hidden";

            break;
        }
    }

    checkIfFull();
}

function checkIfFull() {
    const allFilled = [...chosenSlots].every(slot => slot.children.length > 0);
    if (!allFilled) return;

    const playerCombo = [...chosenSlots].map(slot =>
        slot.children[0].src.split("/").pop()
    );

    const isCorrect = playerCombo.every((val, index) => val === correctCombo[index]);

    if (isCorrect) {
        dialog.innerHTML = "Thank you!<br> Here is a cake for all your trouble.";
        fruit_div.innerHTML = "";
        fruit_div.appendChild(cake);
    } else {
        dialog.innerHTML = "It doesn't seem they're all liking it..<br>Try again.";

        // Wait 2 seconds then clear + restore fruits
        setTimeout(() => {
            clearChosenSlots();
            restoreFruitVisibility();
        }, 2000);

    }
}

function clearChosenSlots() {
    chosenSlots.forEach(slot => {
        slot.innerHTML = "";
    });
}

function restoreFruitVisibility() {
    fruits.forEach(fruit => {
        fruit.style.visibility = "visible";
    });
    dialog.innerHTML = "Can you help me feed my cats? I forgot what they like to eat but I'm sure you can find it somewhere around here.";
}


const cakeDiv = document.getElementById("cake_div");

// Add click event to move cake to #cake_div
cake.addEventListener("click", () => {
    // Clear the cakeDiv first (optional)
    cakeDiv.innerHTML = "";

    // Move the cake into cakeDiv
    cakeDiv.appendChild(cake);

    // Optionally, reset its size for the new container
    cake.style.width = "7vw";
    cake.style.height = "7vw";

    // Optionally, remove it from fruits container
    fruit_div.innerHTML = "";
});
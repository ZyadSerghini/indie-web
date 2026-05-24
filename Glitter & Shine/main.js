const audio = document.getElementById('music');
audio.volume = 0.40;

document.addEventListener("click", function() {
	audio.play();
});

// --- collectibles.js ---

// Containers where items appear
const bobaSlot = document.getElementById("boba_div");
const cakeSlot = document.getElementById("cake_div");
const diamondSlot = document.getElementById("diamond_div");

const help = document.getElementById("help");
const door = document.getElementById("anime");
const siteContent = document.getElementById("site-content");
const enterGate = document.getElementById("enter-gate");
const greetings = document.getElementById("greetings");
const lyinDiv = document.getElementById("lyin");

function revealSiteContent() {
    if (!siteContent || !enterGate) {
        return;
    }

    siteContent.classList.remove("content-hidden");
    enterGate.classList.add("hidden");

    if (siteContent.classList.contains("awaiting-reveal")) {
        requestAnimationFrame(() => {
            siteContent.classList.remove("awaiting-reveal");
        });
    }

    if (greetings) {
        greetings.classList.add("fade-out");
        const removeGreetings = () => greetings.remove();
        greetings.addEventListener("transitionend", removeGreetings, { once: true });
        setTimeout(removeGreetings, 700);
    }
}

if (enterGate) {
    enterGate.addEventListener("click", revealSiteContent);
    enterGate.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            revealSiteContent();
        }
    });
}

if (lyinDiv) {
    lyinDiv.addEventListener("click", () => {
        window.location.href = "https://www.youtube.com/watch?v=udfqWBYNW8E";
    });
}

// Function to check if all three items are collected
function checkAllCollected() {
    const hasBoba = bobaSlot.children.length > 0;
    const hasCake = cakeSlot.children.length > 0;
    const hasDiamond = diamondSlot.children.length > 0;

    if (hasBoba && hasCake && hasDiamond) {
        onAllItemsCollected();
    }
}

// Mutation observer watches changes inside each slot
const observer = new MutationObserver(checkAllCollected);

observer.observe(bobaSlot, { childList: true });
observer.observe(cakeSlot, { childList: true });
observer.observe(diamondSlot, { childList: true });

// ✨ This is the function executed when everything is collected
function onAllItemsCollected() {

    // Your custom action here:
    help.innerHTML = "Thank you so much for gathering my items!<br>Click on me to go to the next page.";

    const link = document.createElement("a");
    link.href = "path.html";   // your URL

    // Insert the link before the image, then move the image inside it
    door.parentNode.insertBefore(link, door);
    link.appendChild(door);

}

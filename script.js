
let cards = [];
let currentIndex = 0;
let showingAnswer = false;

let knownCards = [];
let reviewCards = [];

// Hent begrepene fra Python
async function loadCards() {

    try {
        const response = await fetch("/api/cards");

        cards = await response.json();

        cards.sort(() => Math.random() - 0.5);

        showCard();

    } catch (error) {
        document.getElementById("card-content").textContent =
            "Kunne ikke hente begrepene. Start Python-serveren først.";
    }
}


// Vis flashcard
function showCard() {

    if (currentIndex >= cards.length) {
        finishSession();
        return;
    }
    document.getElementById("flip-button").textContent =
    "VIS FORKLARING";
    

    document.getElementById("card-label").textContent =
        "BEGREP";

    document.getElementById("card-content").textContent =
        cards[currentIndex].question;

    

    updateProgress();
}


// Snu kortet
function flipCard() {

    if (!cards.length || currentIndex >= cards.length) return;

    showingAnswer = !showingAnswer;

    if (showingAnswer) {

        document.getElementById("card-label").textContent = "FORKLARING";

        document.getElementById("card-content").textContent =
            cards[currentIndex].answer;

        document.getElementById("flip-button").textContent =
            "VIS BEGREP";

    } else {

        document.getElementById("card-label").textContent = "BEGREP";

        document.getElementById("card-content").textContent =
            cards[currentIndex].question;

        document.getElementById("flip-button").textContent =
            "VIS FORKLARING";
    }
}




function markKnown() {
    knownCards.push(cards[currentIndex]);
    nextCard();
}

function markReview() {
    reviewCards.push(cards[currentIndex]);
    nextCard();
}
// Gå til neste kort
function nextCard() {
    currentIndex++;
    showCard();
}

// Oppdater fremdrift
function updateProgress() {

    let progress = (currentIndex / cards.length) * 100;

    document.getElementById("progress-fill").style.width =
        progress + "%";

    document.getElementById("progress-text").textContent =
        `KORT ${currentIndex + 1} AV ${cards.length}`;

    document.getElementById("percentage").textContent =
        Math.round(progress) + "%";

    document.getElementById("remaining").textContent =
        `${cards.length - currentIndex} kort gjenstår`;
}


// Når økten er ferdig
function finishSession() {

    document.getElementById("card-label").textContent = "FERDIG!";

    document.getElementById("card-content").textContent =
        `Du kunne ${knownCards.length} av ${cards.length} kort!`;

    document.getElementById("flip-button").textContent =
        "ØV PÅ VANSKELIGE KORT";

    document.getElementById("flip-button").onclick = startReview;

    document.getElementById("progress-text").textContent =
        "ØKT FULLFØRT";

    document.getElementById("percentage").textContent = "100%";

    document.getElementById("progress-fill").style.width = "100%";

    document.getElementById("remaining").textContent =
        `${reviewCards.length} kort trenger mer øving`;
}


// Start repetisjon
function startReview() {

    if (reviewCards.length === 0) {
        restartSession();
        return;
    }

    cards = [...reviewCards];
    cards.sort(() => Math.random() - 0.5);

    currentIndex = 0;
    knownCards = [];
    reviewCards = [];

    document.getElementById("flip-button").onclick = flipCard;

    showCard();
}


// Start på nytt
function restartSession() {

    currentIndex = 0;
    knownCards = [];
    reviewCards = [];

    cards.sort(() => Math.random() - 0.5);

    document.getElementById("flip-button").onclick = flipCard;

    showCard();
}


// Koble knapper til funksjonene
document.getElementById("flip-button").onclick = flipCard;

document.getElementById("correct-button").onclick = markKnown;

document.getElementById("wrong-button").onclick = markReview;


// Start programmet
loadCards();

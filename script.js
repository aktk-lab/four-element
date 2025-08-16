const elements = ["火", "水", "風", "土"];
let playerHand = [];
let lanes = [null, null, null];
let log = document.getElementById("log");

function createCard(element) {
    return { element: element, hp: 5, atk: 2 };
}

function renderHand() {
    const handDiv = document.getElementById("player-hand");
    handDiv.innerHTML = "";
    playerHand.forEach((card, index) => {
        let cardDiv = document.createElement("div");
        cardDiv.className = "card";
        cardDiv.textContent = card.element + " (" + card.hp + ")";
        cardDiv.onclick = () => selectLane(index);
        handDiv.appendChild(cardDiv);
    });
}

function renderBoard() {
    const lanesDiv = document.getElementById("lanes");
    lanesDiv.innerHTML = "";
    lanes.forEach((card, index) => {
        let laneDiv = document.createElement("div");
        laneDiv.className = "lane";
        if (card) {
            let cardDiv = document.createElement("div");
            cardDiv.className = "card";
            cardDiv.textContent = card.element + " (" + card.hp + ")";
            laneDiv.appendChild(cardDiv);
        }
        laneDiv.onclick = () => placeCard(index);
        lanesDiv.appendChild(laneDiv);
    });
}

let selectedCardIndex = null;
function selectLane(handIndex) {
    selectedCardIndex = handIndex;
    logMessage("カードを選択: " + playerHand[handIndex].element);
}

function placeCard(laneIndex) {
    if (selectedCardIndex === null) {
        logMessage("先にカードを選択してください。");
        return;
    }
    if (lanes[laneIndex]) {
        logMessage("このレーンはすでに埋まっています。");
        return;
    }
    lanes[laneIndex] = playerHand[selectedCardIndex];
    logMessage("カードを配置: " + lanes[laneIndex].element + " レーン " + (laneIndex+1));
    playerHand.splice(selectedCardIndex, 1);
    selectedCardIndex = null;
    renderHand();
    renderBoard();
}

function logMessage(message) {
    let p = document.createElement("p");
    p.textContent = message;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
}

function initGame() {
    playerHand = [];
    for (let i = 0; i < 5; i++) {
        playerHand.push(createCard(elements[Math.floor(Math.random() * elements.length)]));
    }
    renderHand();
    renderBoard();
}

document.getElementById("end-turn").onclick = () => {
    logMessage("ターン終了");
};

initGame();

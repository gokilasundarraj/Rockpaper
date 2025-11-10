const username = localStorage.getItem("currentUser");
let points = parseInt(localStorage.getItem("userPoints")) || 0;
document.getElementById("username").innerText = `Player: ${username}`;
document.getElementById("points").innerText = `⭐ Points: ${points}`;

const choices = ["rock", "paper", "scissors"];
const handIcons = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

function play(userChoice) {
    const playerHand = document.getElementById("playerHand");
    const computerHand = document.getElementById("computerHand");
    const resultDiv = document.getElementById("result");

    resultDiv.innerText = "🤜🤛 Shuffling...";
    resultDiv.style.color = "#ffeb3b";
    document.getElementById("points").innerText = `⭐ Points: ${points}`;

    playerHand.style.animation = "shake 0.6s linear infinite";
    computerHand.style.animation = "shake 0.6s linear infinite";

    setTimeout(() => {
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        playerHand.style.animation = "none";
        computerHand.style.animation = "none";

        playerHand.innerText = handIcons[userChoice];
        computerHand.innerText = handIcons[computerChoice];

        let resultText = "";

        if (userChoice === computerChoice) {
            resultText = "😐 It's a Draw!";
            resultDiv.style.color = "#ffeb3b";
        } else if (
            (userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")
        ) {
            points++;
            resultText = "🎉 Congrats, You Won!";
            resultDiv.style.color = "#00ff88";
            localStorage.setItem("userPoints", points);
        } else {
            resultText = "💀 You Lost!";
            resultDiv.style.color = "#ff4444";
            saveHistory(username, points);
            localStorage.removeItem("userPoints");
            setTimeout(() => {
                alert("Let’s play again!");
                points = 0
            }, 1800);
        }
        resultDiv.innerText = resultText;
        document.getElementById("points").innerText = `⭐ Points: ${points}`;
    }, 1500);
}

function saveHistory(name, score) {
    let history = JSON.parse(localStorage.getItem("gameHistory")) || [];
    history.push({
        name,
        score
    });
    localStorage.setItem("gameHistory", JSON.stringify(history));
}

var sec = document.querySelectorAll(".sec")

function scorllevent() {
    var trigger = window.innerHeight * 0.8
    sec.forEach((sec) => {
        var boxtop = sec.getBoundingClientRect().top
        var boxbottom = sec.getBoundingClientRect().bottom

        if (boxtop < trigger && boxbottom > 0) {
            sec.classList.add("active")
        } else {
            sec.classList.remove("active")
        }
    })
}

window.addEventListener("scroll", scorllevent)
scorllevent()
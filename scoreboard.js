let homeScore = 12;
let guestScore = 5;

const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");
const buttons = document.querySelectorAll(".score-btn");

function updateDisplay() {
    homeScoreEl.textContent = homeScore;
    guestScoreEl.textContent = guestScore;
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const team = button.dataset.team;
        const points = Number(button.dataset.points);

        if (team === "home") {
            homeScore += points;
        } else {
            guestScore += points;
        }

        updateDisplay();
    });
});

updateDisplay();

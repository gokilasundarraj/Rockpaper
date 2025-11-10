const history = JSON.parse(localStorage.getItem("gameHistory")) || [];
const table = document.getElementById("historyTable");
if (history.length === 0) {
    table.innerHTML = `<tr><td colspan="2">No history found</td></tr>`;
} else {
    history.forEach(item => {
        const row = `<tr><td>${item.name}</td><td>${item.score}</td></tr>`;
        table.innerHTML += row;
    });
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
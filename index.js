        const input = document.getElementById("username");
        const img = document.getElementById("img");

        img.style.transform = "rotateY(0deg)";
        img.style.transition = "0.5s";
        input.addEventListener("focus", () => {
            img.style.transition = "0.5s"
            img.style.transform = "rotateY(360deg)"
        })
       input.addEventListener("blur", () => {
            img.style.transition = "0.5s"
            img.style.transform = "rotateY(-360deg)"
        })
        document.getElementById("startBtn").addEventListener("click", () => {
            const username = document.getElementById("username").value.trim();
            if (username === "") {
                alert("Please enter your name!");
                return;
            }
            localStorage.setItem("currentUser", username);
            localStorage.setItem("userPoints", 0);
            window.location.href = "game.html";
        });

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
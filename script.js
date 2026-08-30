/* ==================================================
   MUSIC
================================================== */

let musicPlaying = false;


function toggleMusic() {

    const music =
        document.getElementById("bgMusic");


    if (!music) {

        return;
    }


    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

    } else {

        music.play().catch(() => {

            console.log(
                "Music needs user interaction."
            );

        });

        musicPlaying = true;
    }
}


/* ==================================================
   OPEN MESSAGE PAGE
================================================== */

function openMessage() {

    window.location.href =
        "envelope.html";
}


/* ==================================================
   FLOATING HEARTS
================================================== */

function createHeart() {

    const container =
        document.getElementById(
            "hearts-container"
        );


    if (!container) {

        return;
    }


    const heart =
        document.createElement("div");


    heart.classList.add(
        "floating-heart"
    );


    heart.innerHTML =
        Math.random() > 0.5
            ? "❤️"
            : "♥";


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";


    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";


    container.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);
}


/* CREATE HEARTS CONTINUOUSLY */

setInterval(
    createHeart,
    500
);


/* ==================================================
   OPEN ENVELOPE
================================================== */

function openEnvelope() {

    const envelope =
        document.getElementById(
            "envelope"
        );


    const clickText =
        document.getElementById(
            "clickText"
        );


    const surprise =
        document.getElementById(
            "surprise"
        );


    if (!envelope) {

        return;
    }


    envelope.classList.toggle(
        "open"
    );


    if (
        envelope.classList.contains(
            "open"
        )
    ) {


        clickText.innerHTML =
            "❤️ A letter from my heart to yours ❤️";


        setTimeout(() => {

            if (surprise) {

                surprise.classList.add(
                    "show"
                );

            }

        }, 1500);


        /* PLAY MUSIC */

        const music =
            document.getElementById(
                "bgMusic"
            );


        if (music) {

            music.play().catch(() => {

                console.log(
                    "Click music button to play."
                );

            });


            musicPlaying = true;
        }


    } else {


        clickText.innerHTML =
            "Click the envelope ❤️";


        if (surprise) {

            surprise.classList.remove(
                "show"
            );

        }
    }
}


/* ==================================================
   CELEBRATION
================================================== */

function startCelebration() {

    createFireworks();

    createBalloons();


    /* EXTRA HEARTS */

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        setTimeout(() => {

            createHeart();

        }, i * 100);

    }
}


/* ==================================================
   FIREWORKS
================================================== */

function createFireworks() {

    const container =
        document.getElementById(
            "fireworks"
        );


    if (!container) {

        return;
    }


    for (
        let i = 0;
        i < 20;
        i++
    ) {


        setTimeout(() => {


            const firework =
                document.createElement(
                    "div"
                );


            firework.classList.add(
                "firework"
            );


            firework.innerHTML =
                "✨";


            firework.style.left =
                Math.random() * 90 + "%";


            firework.style.top =
                Math.random() * 70 + "%";


            container.appendChild(
                firework
            );


            setTimeout(() => {

                firework.remove();

            }, 1500);


        }, i * 150);

    }
}


/* ==================================================
   BALLOONS
================================================== */

function createBalloons() {


    for (
        let i = 0;
        i < 20;
        i++
    ) {


        const balloon =
            document.createElement(
                "div"
            );


        balloon.innerHTML =
            "🎈";


        balloon.style.position =
            "fixed";


        balloon.style.left =
            Math.random() * 100 + "%";


        balloon.style.bottom =
            "-50px";


        balloon.style.fontSize =
            (25 + Math.random() * 35)
            + "px";


        balloon.style.zIndex =
            "90";


        balloon.style.transition =
            "transform 5s linear, opacity 5s";


        document.body.appendChild(
            balloon
        );


        setTimeout(() => {


            balloon.style.transform =
                `translateY(-110vh)
                 rotate(${Math.random() * 60 - 30}deg)`;


            balloon.style.opacity =
                "0";


        }, 100);


        setTimeout(() => {

            balloon.remove();

        }, 5500);

    }
}


/* ==================================================
   BACK TO LETTER
================================================== */

function goBack() {

    window.location.href =
        "envelope.html";
}


/* ==================================================
   INITIAL HEARTS
================================================== */

for (
    let i = 0;
    i < 10;
    i++
) {

    setTimeout(() => {

        createHeart();

    }, i * 300);

}
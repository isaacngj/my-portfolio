
/* FEATURED VIDEO */

const video = document.querySelector(".featured-video");

if (video) {

    video.muted = true;

    video.play().catch(error => {
        console.log("Video playback:", error);
    });

}


/* EXPANDING VIDEO ON SCROLL */

const intro = document.querySelector(".intro");

if (intro) {

    let ticking = false;

    function updateVideo() {

        const scrollPosition = window.scrollY;

        const progress = Math.min(scrollPosition / 500, 1);

        const scale = 1 + progress * 0.5;

        intro.style.transform = `scale(${scale})`;

        ticking = false;

    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(updateVideo);

            ticking = true;

        }

    }, { passive: true });

    updateVideo();

}

document.addEventListener("DOMContentLoaded", () => {
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        interactivity: {
            events: { onHover: { enable: true, mode: "grab" } },
            modes: { grab: { distance: 200, links: { opacity: 0.5 } } }
        },
        particles: {
            color: { value: "#3f88eb" },
            links: { color: "#3f88eb", distance: 150, enable: true, opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1 },
            number: { value: 70 },
            size: { value: { min: 1, max: 2 } },
            opacity: { value: 0.3 }
        }
    });

});
const swiper = new Swiper(".mySwiper", {
    loop: true, // Зацикливание
    autoplay: {
        delay: 3000, // Автопереключение каждые 3 секунды
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});
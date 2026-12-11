// CLOUDSPHERE - WEBSITE JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to CloudSphere!");

    // Navigation link interaction
    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.style.color = "#c5c9da";
            });

            this.style.color = "#a58aff";
        });
    });

    // Explore button interaction
    const exploreButton = document.querySelector(".btn");

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            console.log("Exploring CloudSphere services!");
        });
    }

    // Service cards animation
    const cards = document.querySelectorAll(".card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        cards.forEach(function (card) {
            card.style.opacity = "0";
            card.style.transform = "translateY(30px)";
            card.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            observer.observe(card);
        });
    }

    console.log("CloudSphere is running successfully!");
});
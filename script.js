const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            primaryNav.classList.remove("is-open");
        }
    });
}

const revealElements = document.querySelectorAll(".reveal");
const timeline = document.querySelector(".timeline");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));

    if (timeline) {
        const timelineObserver = new IntersectionObserver((entries, observer) => {
            if (entries[0].isIntersecting) {
                timeline.classList.add("is-visible");
                observer.disconnect();
            }
        }, { threshold: 0.18 });
        timelineObserver.observe(timeline);
    }
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    timeline?.classList.add("is-visible");
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
});

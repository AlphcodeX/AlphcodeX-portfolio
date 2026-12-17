// =================================
// ALPHCODEX PORTFOLIO
// JAVASCRIPT
// =================================

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

navLinks.classList.toggle("active");

const isOpen = navLinks.classList.contains("active");

menuToggle.textContent = isOpen ? "✕" : "☰";

menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

link.addEventListener("click", () => {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

});

});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
new Date().getFullYear();

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
".section-heading, .about-content, .skill-card, .project-card, .experience-card, .education-card"
);

const observer = new IntersectionObserver((entries) => {

entries.forEach(entry => {

    if (entry.isIntersecting) {

        entry.target.classList.add("show");

        observer.unobserve(entry.target);

    }

});

}, {
threshold: 0.12
});

revealElements.forEach(element => {

element.classList.add("reveal");

observer.observe(element);

});

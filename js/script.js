// ========================================
// ETERNAL Automobile - JavaScript
// ========================================


// 01. Mobile navigation

const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");

if (menuToggle && navList) {

    // Open and close mobile navigation

    menuToggle.addEventListener("click", function () {
        navList.classList.toggle("open");

        const isOpen = navList.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile navigation with Escape

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" &&
            navList.classList.contains("open")) {

            navList.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        }
    });
}


// 02. Contact form demonstration

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent =
            "Form validated successfully. No information was transmitted.";

        contactForm.reset();
    });
}

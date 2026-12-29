
// ======================================
// 1. SELECT HTML ELEMENTS
// ======================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

const year = document.getElementById("year");


// ======================================
// 2. MOBILE NAVIGATION
// ======================================

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close navigation after clicking a link

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    });

});


// ======================================
// 3. AUTOMATIC COPYRIGHT YEAR
// ======================================

year.textContent = new Date().getFullYear();


// ======================================
// 4. WELCOME MESSAGE
// ======================================

console.log("Welcome to CampusConnect!");

console.log("Day 1 development successfully loaded.");


document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (!menuButton || !navMenu) {
        console.error("Navbar elements not found!");
        return;
    }

    menuButton.addEventListener("click", function () {

        navMenu.classList.toggle("is-open");

        const isOpen = navMenu.classList.contains("is-open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

});

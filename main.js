
// ===== Typed.js Animation =====

document.addEventListener("DOMContentLoaded", () => {

    const typedElement = document.querySelector("#element");

    if (typedElement && window.Typed) {

        new Typed("#element", {

            strings: [
                "Web Developer.",
                "Web Designer.",
                "Front-End Developer."
            ],

            typeSpeed: 45,

            backSpeed: 25,

            backDelay: 1200,

            loop: true

        });

    }

});

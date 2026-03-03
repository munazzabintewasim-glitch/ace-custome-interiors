// Micro-animations on scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Trigger once on load
window.addEventListener("scroll", reveal);
reveal();

// Smooth scroll logic for nav anchors is handled by CSS scroll-behavior: smooth, 
// but we can add navbar styling on scroll here:
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.boxShadow = '0 1px 15px rgba(0, 0, 0, 0.05)';
        navbar.style.padding = '1rem 0';
    }
});

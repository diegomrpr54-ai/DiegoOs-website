// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Fade-in animation when sections appear
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
});

// Button click animation
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mousedown", () => {
        btn.classList.add("active");
    });
    btn.addEventListener("mouseup", () => {
        btn.classList.remove("active");
    });
});

// Console message (for fun)
console.log("%cDiegoOS Loaded", "color: #00c853; font-size: 16px; font-weight: bold;");

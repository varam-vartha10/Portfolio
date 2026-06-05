// ======================================
// PORTFOLIO SCRIPT - PROFESSIONAL VERSION
// ======================================

console.log("Portfolio Loaded Successfully 🚀");

// ======================================
// ACTIVE NAVBAR LINK HIGHLIGHT
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// ======================================
// SMOOTH SCROLLING (NAV LINKS)
// ======================================

navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: "smooth"
        });
    });
});

// ======================================
// SCROLL ANIMATION (REVEAL EFFECT)
// ======================================

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll("section").forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields before submitting!");
            return;
        }

        alert(`Thank you ${name}! Your message has been sent successfully 🚀`);

        form.reset();
    });
}

// ======================================
// TYPEWRITER EFFECT (ROLE TEXT)
// ======================================

const roleText = document.querySelector(".hero-text h3");

if (roleText) {
    const roles = [
        "Aspiring Full Stack Web Developer",
        "Frontend Developer",
        "React.js Enthusiast",
        "UI/UX Learner",
        "Future Interns Trainee"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            roleText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            roleText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, isDeleting ? 60 : 100);
    }

    typeEffect();
}

// ======================================
// SCROLL TO TOP BUTTON
// ======================================

const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "↑";
scrollBtn.classList.add("scroll-top-btn");
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
    scrollBtn.style.display =
        window.scrollY > 500 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ======================================
// SKILL HOVER EFFECT
// ======================================

document.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

// ======================================
// PROJECT HOVER EFFECT
// ======================================

document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow =
            "0 15px 40px rgba(59,130,246,0.4)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow =
            "0 8px 30px rgba(0,0,0,0.25)";
    });
});

// ======================================
// FOOTER YEAR AUTO UPDATE
// ======================================

document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Varalakshmi Vartha | All Rights Reserved`;

// ======================================
// PAGE READY STATE
// ======================================

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// ======================================
// END
// ======================================

console.log("All Features Initialized Successfully ✅");

// ======================================
// ABINAYA B - PORTFOLIO JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        "section, .skill-card, .internship-card, .project-card, .certification-card, .achievement-card"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    // 2. TYPING ANIMATION
    const typingElement = document.querySelector(".typing-text");

    if (typingElement) {
        const words = [
            "Software Developer",
            "Java Developer",
            "Full Stack Developer"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            typingElement.textContent = currentWord.substring(0, charIndex);

            if (!deleting) {
                charIndex++;

                if (charIndex > currentWord.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1200);
                    return;
                }
            } else {
                charIndex--;

                if (charIndex < 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    charIndex = 0;
                }
            }

            setTimeout(typeEffect, deleting ? 50 : 100);
        }

        typeEffect();
    }


    // 3. BACK TO TOP BUTTON
    const backToTop = document.querySelector("#backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle("show", window.scrollY > 400);
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 4. ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a[href^='#']");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active-link");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active-link");
            }
        });
    });


    // 5. SKILL CARD HOVER EFFECT
    document.querySelectorAll(".skill-card").forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-8px)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });


    // 6. SMOOTH NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});

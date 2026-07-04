/* ==========================================================
   scripts.js
   Portfolio Website Interactions
   Author: ChatGPT
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
        Mobile Navigation
    ====================================================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            menuBtn.innerHTML = navLinks.classList.contains("active")
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

            });

        });

    }

    /* ======================================================
        Smooth Scroll
    ====================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    /* ======================================================
        Sticky Navbar
    ====================================================== */

    const header = document.getElementById("header");

    function handleNavbar() {

        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    }

    window.addEventListener("scroll", handleNavbar);

    handleNavbar();

    /* ======================================================
        Active Navigation
    ====================================================== */

    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    function updateActiveNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNav);

    updateActiveNav();

    /* ======================================================
        Typing Effect
    ====================================================== */

    const typingText = document.getElementById("typing-text");

    const words = [
        "BSIT 3rd Year Student",
        "Future Software Engineer",
        "Frontend Developer",
        "Technology Enthusiast",
        "UI / UX Learner"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typingText) return;

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingText.textContent = currentWord.substring(0, charIndex++);

            if (charIndex > currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1800);

                return;

            }

        } else {

            typingText.textContent = currentWord.substring(0, charIndex--);

            if (charIndex < 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length)
                    wordIndex = 0;

            }

        }

        setTimeout(typeEffect, deleting ? 40 : 90);

    }

    typeEffect();

    /* ======================================================
        Scroll Reveal
    ====================================================== */

    const revealItems = document.querySelectorAll(
        ".about-card, .skill-card, .project-card, .contact-card, .section-title"
    );

    function revealOnScroll() {

        const trigger = window.innerHeight * 0.88;

        revealItems.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < trigger) {

                item.classList.add("show");

            }

        });

    }

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    /* ======================================================
        Back To Top
    ====================================================== */

    const backToTop = document.getElementById("backToTop");

    function toggleTopButton() {

        if (!backToTop) return;

        if (window.scrollY > 400) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    }

    window.addEventListener("scroll", toggleTopButton);

    toggleTopButton();

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* ======================================================
        Floating Background Animation
    ====================================================== */

    const floatingShapes = document.querySelectorAll(".background span");

    floatingShapes.forEach((shape, index) => {

        let angle = Math.random() * 360;

        setInterval(() => {

            angle += 0.2 + (index * 0.05);

            shape.style.transform = `
                translateY(${Math.sin(angle * Math.PI / 180) * 25}px)
                translateX(${Math.cos(angle * Math.PI / 180) * 20}px)
                rotate(${angle}deg)
            `;

        }, 30);

    });

    /* ======================================================
        Project Card Hover Glow
    ====================================================== */

    document.addEventListener("mousemove", (e) => {

        document.querySelectorAll(".project-card").forEach(card => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            if (
                x >= 0 &&
                x <= rect.width &&
                y >= 0 &&
                y <= rect.height
            ) {

                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);

            }

        });

    });

    /* ======================================================
        Button Ripple Effect
    ====================================================== */

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(this.clientWidth, this.clientHeight);

            circle.style.width = circle.style.height = `${diameter}px`;

            circle.classList.add("ripple");

            const rect = this.getBoundingClientRect();

            circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
            circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;

            const existingRipple = this.querySelector(".ripple");

            if (existingRipple) {

                existingRipple.remove();

            }

            this.appendChild(circle);

        });

    });

    /* ======================================================
        Footer Year
    ====================================================== */

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        copyright.innerHTML =
            `© ${new Date().getFullYear()} Rongeline Megan B. Cajuelan. All Rights Reserved.`;

    }

});
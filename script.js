// ==========================================
// HARSHINI N — DEVELOPER PORTFOLIO
// Interactive Functionality
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // DOM ELEMENTS
    // ======================================

    const header = document.querySelector(".site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navItems = document.querySelectorAll(".nav-link");
    const yearElement = document.getElementById("current-year");

    const sections = document.querySelectorAll(
        "main section[id]"
    );


    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    function openMenu() {
        navLinks.classList.add("open");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        document.body.classList.add("menu-open");
    }

    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        // Close menu when clicking outside

        document.addEventListener("click", event => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

        // Close menu using Escape key

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        // Reset navigation when returning to desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 800) {
                closeMenu();
            }

        });

    }


    // ======================================
    // HEADER SCROLL EFFECT
    // ======================================

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // ======================================
    // ACTIVE NAVIGATION
    // ======================================

    function updateActiveNavigation() {

        let currentSection = "home";

        const scrollPosition = window.scrollY + 160;

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        // Handle the bottom of the page

        if (
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5
        ) {
            currentSection = "contact";
        }

        navItems.forEach(link => {

            const target = link.getAttribute("href");

            link.classList.toggle(
                "active",
                target === `#${currentSection}`
            );

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    // ======================================
    // SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll(`
        .section-label,
        .section-heading,
        .about-layout,
        .about-stats,
        .skill-card,
        .project-card,
        .journey-column,
        .certification-item,
        .contact-content,
        .contact-details
    `);

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("reveal");
        });

        if ("IntersectionObserver" in window) {

            const revealObserver = new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -35px 0px"
                }
            );

            revealElements.forEach(element => {
                revealObserver.observe(element);
            });

        } else {

            revealElements.forEach(element => {
                element.classList.add("visible");
            });

        }

    }


    // ======================================
    // SKILL CARD STAGGER EFFECT
    // ======================================

    const skillCards = document.querySelectorAll(".skill-card");

    skillCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 70}ms`;

    });


    // ======================================
    // PROJECT CARD INTERACTIONS
    // ======================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        const projectLink = card.querySelector(".project-link");

        if (!projectLink) return;

        projectLink.addEventListener("click", event => {

            const destination = projectLink.getAttribute("href");

            if (!destination || destination === "#") {

                event.preventDefault();

                console.warn("Project destination has not been configured.");

            }

        });

    });


    // ======================================
    // EXTERNAL LINK SECURITY
    // ======================================

    document.querySelectorAll('a[target="_blank"]').forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");

    });


    // ======================================
    // DYNAMIC COPYRIGHT YEAR
    // ======================================

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // ======================================
    // INITIALIZATION
    // ======================================

    console.log(
        "%c HARSHINI N — PORTFOLIO ",
        "background: #91aefb; color: #0b0c0e; padding: 8px 12px; font-weight: bold;"
    );

    console.log("Portfolio initialized successfully.");

});
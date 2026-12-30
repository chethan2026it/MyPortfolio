
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. TYPING ANIMATION
    // =====================================

    const typingText = document.getElementById("typing-text");

    const roles = [
        "MCA Student",
        "Data Science Enthusiast",
        "Python Learner",
        "Technology Explorer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!deleting) {
            charIndex++;
        } else {
            charIndex--;
        }

        typingText.textContent = currentRole.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentRole.length) {
            deleting = true;
            speed = 1500;
        }

        if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    if (typingText) {
        typeEffect();
    }


    // =====================================
    // 2. DARK / LIGHT MODE
    // =====================================

    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle.querySelector("i");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    function updateThemeIcon() {

        if (document.body.classList.contains("light-mode")) {
            themeIcon.className = "fas fa-moon";
            themeToggle.title = "Switch to dark mode";
        } else {
            themeIcon.className = "fas fa-sun";
            themeToggle.title = "Switch to light mode";
        }
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const currentTheme =
            document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeIcon();

    });


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

        });

    });


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // =====================================
    // 5. ANIMATED STATISTICS
    // =====================================

    const counters = document.querySelectorAll(".counter");

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target) || target < 0) {
            return;
        }

        const duration = 1400;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth ease-out effect
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const value = Math.floor(target * easedProgress);

            counter.textContent = value;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }

        }

        requestAnimationFrame(updateCounter);

    }

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });


    // =====================================
    // 6. PRESENTATION MODE
    // =====================================

    const presentationToggle =
        document.getElementById("presentation-toggle");

    function setPresentationMode(enabled) {

        document.body.classList.toggle(
            "presentation-mode",
            enabled
        );

        presentationToggle.innerHTML = enabled
            ? '<i class="fas fa-compress"></i>'
            : '<i class="fas fa-display"></i>';

        presentationToggle.title = enabled
            ? "Exit presentation mode (Esc)"
            : "Enter presentation mode";

    }

    presentationToggle.addEventListener("click", () => {

        const enabled =
            !document.body.classList.contains("presentation-mode");

        setPresentationMode(enabled);

        if (enabled && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => {
                // Presentation layout still works without fullscreen.
            });
        } else if (!enabled && document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }

    });

    // Escape exits presentation mode.
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            if (document.body.classList.contains("presentation-mode")) {
                setPresentationMode(false);
            }

        }

    });

    // If the user exits browser fullscreen using browser controls,
    // also restore the normal layout.
    document.addEventListener("fullscreenchange", () => {

        if (!document.fullscreenElement) {
            setPresentationMode(false);
        }

    });


    // =====================================
    // 7. BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // 8. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    document.getElementById("year").textContent =
        new Date().getFullYear();


    // =====================================
    // 9. ACTIVE NAVIGATION LINK
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    const navItems = document.querySelectorAll(".nav-links a");

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

});

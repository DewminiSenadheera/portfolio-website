
/* =====================================================
   DEWMINI SENADHEERA | PORTFOLIO JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       01. PRELOADER
    ========================================= */

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hide");
        }
    }

    window.addEventListener("load", hidePreloader);

    // Backup: prevent the preloader from blocking the page
    setTimeout(hidePreloader, 1500);


    /* =========================================
       02. MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }

            const isOpen = navbar.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    /* =========================================
       03. HEADER SCROLL EFFECT
    ========================================= */

    const header = document.getElementById("header");

    function updateHeader() {

        if (header) {
            header.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );
        }

    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    /* =========================================
       04. BACK TO TOP BUTTON
    ========================================= */

    const backToTop = document.getElementById("back-to-top");

    function updateBackToTop() {

        if (backToTop) {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );
        }

    }

    window.addEventListener("scroll", updateBackToTop);
    updateBackToTop();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =========================================
       05. GALLERY FILTER
    ========================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active state from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Activate clicked button
            button.classList.add("active");

            const selectedFilter = button.dataset.filter;

            // Filter gallery items
            galleryItems.forEach(function (item) {

                const category = item.dataset.category;

                if (
                    selectedFilter === "all" ||
                    selectedFilter === category
                ) {

                    item.classList.remove("hide");

                } else {

                    item.classList.add("hide");

                }

            });

        });

    });


    /* =========================================
       06. IMAGE LIGHTBOX
    ========================================= */

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxClose = document.getElementById("lightbox-close");

    function closeLightbox() {

        if (lightbox) {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }

    }

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const image = item.querySelector("img");

            if (image && lightbox && lightboxImage) {

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                lightbox.classList.add("active");

                document.body.style.overflow = "hidden";

            }

        });

    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });


    /* =========================================
       07. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-text, " +
        ".about-details, " +
        ".education-card, " +
        ".skill-card, " +
        ".project-card, " +
        ".gallery-item, " +
        ".timeline-item, " +
        ".leadership-card, " +
        ".certificate-card, " +
        ".interest-item, " +
        ".contact-info, " +
        ".contact-message"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }


    /* =========================================
       08. ACTIVE NAVIGATION LINK
    ========================================= */

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navLinks.forEach(function (link) {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -65% 0px"
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }


    /* =========================================
       09. CURRENT YEAR
    ========================================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =========================================
       10. HERO NAME
    ========================================= */

    const animatedName = document.getElementById("animated-name");

    if (animatedName) {

        animatedName.setAttribute(
            "aria-label",
            "Dewmini Senadheera"
        );

    }


    /* =========================================
       11. SMOOTH SCROLL FOR INTERNAL LINKS
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =========================================
       12. IMAGE FALLBACK
    ========================================= */

    document.querySelectorAll(".gallery-item img").forEach(function (img) {

        img.addEventListener("error", function () {

            this.style.opacity = "0";

            const parent = this.parentElement;

            if (parent) {
                parent.style.background = "#e8e3d8";
            }

        });

    });


    /* =========================================
       13. CONSOLE MESSAGE
    ========================================= */

    console.log(
        "%c Welcome to Dewmini's Portfolio! ",
        "background: #292820; color: #908b83; padding: 10px;"
    );

});

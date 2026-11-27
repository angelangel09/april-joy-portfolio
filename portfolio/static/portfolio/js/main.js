/* ==========================================================================
   APRIL JOY R. COMING — LIQUID GLASS INTERACTION ENGINE (Vanilla JS)
   ========================================================================== */

(() => {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    /* ----------------------------------------------------------------------
       1. Refined Loading Reveal
       ---------------------------------------------------------------------- */
    window.addEventListener("load", () => {
        setTimeout(() => {
            document.body.classList.remove("is-loading");
        }, 220);
    });

    // Safety fallback in case load event already fired
    if (document.readyState === "complete") {
        document.body.classList.remove("is-loading");
    }

    /* ----------------------------------------------------------------------
       2. Floating Capsule Navbar — Active Pill Indicator & Scroll Spy
       ---------------------------------------------------------------------- */
    const siteHeader = document.getElementById("siteHeader");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
    const activePill = document.getElementById("navActivePill");
    const navContainer = document.getElementById("navLinksContainer");

    const sectionIds = ["home", "about", "work", "toolkit", "contact"];
    const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    function positionActivePill(linkEl) {
        if (!activePill || !navContainer || !linkEl) return;
        const containerRect = navContainer.getBoundingClientRect();
        const linkRect = linkEl.getBoundingClientRect();
        if (linkRect.width === 0) return;

        activePill.style.width = `${linkRect.width}px`;
        activePill.style.transform = `translateX(${linkRect.left - containerRect.left}px)`;
        activePill.style.opacity = "1";
    }

    function setActiveSection(sectionId) {
        let activeDesktopLink = null;
        navLinks.forEach((link) => {
            const isMatch = link.dataset.section === sectionId;
            link.classList.toggle("active", isMatch);
            if (isMatch) activeDesktopLink = link;
        });

        mobileNavLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === sectionId);
        });

        if (activeDesktopLink) {
            positionActivePill(activeDesktopLink);
        }
    }

    // Initialize pill position once fonts/layout settle
    requestAnimationFrame(() => {
        const initial = document.querySelector(".nav-link.active") || navLinks[0];
        positionActivePill(initial);
    });

    window.addEventListener("resize", () => {
        const current = document.querySelector(".nav-link.active") || navLinks[0];
        positionActivePill(current);
    });

    // Scroll spy + header elevation
    function handleScroll() {
        const scrollY = window.scrollY;
        if (siteHeader) {
            siteHeader.classList.toggle("scrolled", scrollY > 28);
        }

        const triggerPoint = scrollY + window.innerHeight * 0.36;
        let currentId = "home";

        for (const sec of sections) {
            if (sec.offsetTop <= triggerPoint) {
                currentId = sec.id;
            }
        }

        // Handle bottom of page cleanly
        if (window.innerHeight + scrollY >= document.body.offsetHeight - 60) {
            currentId = "contact";
        }

        setActiveSection(currentId);
    }

    let scrollTicking = false;
    window.addEventListener(
        "scroll",
        () => {
            if (!scrollTicking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    if (!prefersReducedMotion && !isTouchDevice) {
                        updateParallax();
                    }
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        },
        { passive: true }
    );

    /* ----------------------------------------------------------------------
       3. Mobile Hamburger Menu Drawer
       ---------------------------------------------------------------------- */
    const hamburger = document.getElementById("navHamburger");
    const mobileDrawer = document.getElementById("mobileNavDrawer");

    function closeMobileMenu() {
        if (!hamburger || !mobileDrawer) return;
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
        mobileDrawer.setAttribute("aria-hidden", "true");
    }

    if (hamburger && mobileDrawer) {
        hamburger.addEventListener("click", () => {
            const isOpen = hamburger.classList.toggle("is-open");
            hamburger.setAttribute("aria-expanded", String(isOpen));
            mobileDrawer.classList.toggle("is-open", isOpen);
            mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
        });

        mobileNavLinks.forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("click", (e) => {
            if (!siteHeader.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }

    /* ----------------------------------------------------------------------
       4. Scroll-Triggered Reveal Animations (IntersectionObserver)
       ---------------------------------------------------------------------- */
    const revealEls = document.querySelectorAll(".reveal-up, .reveal-scale");

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* ----------------------------------------------------------------------
       5. Subtle Parallax & Cursor-Responsive Specular Glass Lighting
       ---------------------------------------------------------------------- */
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

    function updateParallax() {
        const viewportMid = window.innerHeight / 2;
        parallaxEls.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax) || 0;
            const rect = el.getBoundingClientRect();
            const offset = (rect.top + rect.height / 2 - viewportMid) * speed;
            const clamped = Math.max(-28, Math.min(28, offset));
            el.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
        });
    }

    if (!prefersReducedMotion && !isTouchDevice) {
        const cursorAura = document.getElementById("cursorAura");
        const specularCards = document.querySelectorAll(".glass-specular");

        window.addEventListener(
            "mousemove",
            (e) => {
                if (cursorAura) {
                    cursorAura.style.opacity = "0.75";
                    cursorAura.style.left = `${e.clientX}px`;
                    cursorAura.style.top = `${e.clientY}px`;
                }
            },
            { passive: true }
        );

        specularCards.forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty("--mx", `${x.toFixed(1)}%`);
                card.style.setProperty("--my", `${y.toFixed(1)}%`);
            });
        });
    }

    /* ----------------------------------------------------------------------
       6. Toolkit Category Filter (All / Design / Development)
       ---------------------------------------------------------------------- */
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const toolkitGroups = Array.from(document.querySelectorAll(".toolkit-group"));

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-selected", String(active));
            });

            toolkitGroups.forEach((group) => {
                const show = filter === "all" || group.dataset.category === filter;
                group.classList.toggle("is-hidden", !show);
            });
        });
    });

    /* ----------------------------------------------------------------------
       7. Django Contact Form — Progressive AJAX Submission + Validation
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitBtn");

    function clearFormErrors() {
        document.querySelectorAll(".field-error").forEach((el) => {
            el.textContent = "";
        });
        document.querySelectorAll(".glass-input.has-error").forEach((el) => {
            el.classList.remove("has-error");
        });
    }

    function showFeedback(type, message) {
        if (!formFeedback) return;
        formFeedback.innerHTML = `<div class="alert-glass alert-${type}">${message}</div>`;
    }

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            clearFormErrors();

            const formData = new FormData(contactForm);
            const btnLabel = submitBtn?.querySelector(".btn-label");
            const originalText = btnLabel ? btnLabel.textContent : "Send Message";

            if (submitBtn) {
                submitBtn.disabled = true;
                if (btnLabel) btnLabel.textContent = "Sending...";
            }

            try {
                const response = await fetch(contactForm.getAttribute("action").split("#")[0] || "/", {
                    method: "POST",
                    body: formData,
                    headers: {
                        "X-Requested-With": "XMLHttpRequest",
                    },
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    showFeedback("success", data.message);
                    contactForm.reset();
                } else {
                    showFeedback("error", data.message || "Please check the fields below.");
                    if (data.errors) {
                        Object.entries(data.errors).forEach(([field, msgs]) => {
                            const errorSpan = document.querySelector(`[data-error-for="${field}"]`);
                            const inputEl = contactForm.querySelector(`[name="${field}"]`);
                            if (errorSpan && msgs.length) {
                                errorSpan.textContent = msgs[0];
                            }
                            if (inputEl) {
                                inputEl.classList.add("has-error");
                            }
                        });
                    }
                }
            } catch (err) {
                showFeedback(
                    "error",
                    "Unable to send right now. Please try again in a moment."
                );
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    if (btnLabel) btnLabel.textContent = originalText;
                }
            }
        });
    }
})();

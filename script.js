// FIXPOINT - MAIN JAVASCRIPT
document.addEventListener("DOMContentLoaded", () => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedMotion = () => motionQuery.matches;
    const scrollBehavior = () => (reducedMotion() ? "auto" : "smooth");

    // 1. Scroll reveal
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.05 });

        document.querySelectorAll("main section").forEach((section) => {
            section.classList.add("reveal");
            observer.observe(section);
        });
    }

    // 2. Navbar scroll effect
    const navbar = document.querySelector(".navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        }, { passive: true });
    }

    // 3. Mobile navigation and active links
    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const links = document.querySelectorAll(".nav-link");

    function setMenu(open) {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label",
            open ? "Close navigation menu" : "Open navigation menu");
    }

    menuToggle?.addEventListener("click", () => {
        setMenu(!navLinks?.classList.contains("menu-open"));
    });

    links.forEach((link) => {
        link.addEventListener("click", () => {
            links.forEach((item) => {
                item.classList.toggle("active", item === link);
                item.removeAttribute("aria-current");
            });
            link.setAttribute("aria-current", "location");
            setMenu(false);
        });
    });

    // 4. Service search
    const searchToggle = document.querySelector("#search-toggle");
    const searchBox = document.querySelector(".search-box");
    const searchInput = document.querySelector("#site-search");
    const cards = document.querySelectorAll(".service-card");

    function filterServices(query) {
        const term = query.trim().toLowerCase();
        cards.forEach((card) => {
            card.style.display =
                card.textContent.toLowerCase().includes(term) ? "" : "none";
        });
    }

    function setSearch(open) {
        if (!searchToggle || !searchBox || !searchInput) return;
        searchBox.classList.toggle("open", open);
        searchToggle.setAttribute("aria-expanded", String(open));
        searchToggle.setAttribute("aria-label", open ? "Close search" : "Open search");
        if (open) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            filterServices("");
        }
    }

    searchToggle?.setAttribute("aria-expanded", "false");
    searchToggle?.addEventListener("click", () => {
        setSearch(!searchBox?.classList.contains("open"));
    });
    searchInput?.addEventListener("input", () => filterServices(searchInput.value));

    // 5. Escape closes whatever is open
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        if (navLinks?.classList.contains("menu-open")) {
            setMenu(false);
            menuToggle?.focus();
        }
        if (searchBox?.classList.contains("open")) {
            setSearch(false);
            searchToggle?.focus();
        }
    });

    // 6. Magnetic buttons
    document.querySelectorAll(".primary-button, .nav-button, .secondary-button")
        .forEach((button) => {
            button.addEventListener("pointermove", (event) => {
                if (event.pointerType !== "mouse" || reducedMotion()) return;
                const rect = button.getBoundingClientRect();
                const x = event.clientX - (rect.left + rect.width / 2);
                const y = event.clientY - (rect.top + rect.height / 2);
                button.style.translate = `${x * 0.15}px ${y * 0.15 - 3}px`;
            });
            button.addEventListener("pointerleave", () => {
                button.style.translate = "";
            });
        });

    // 7. Service card tilt
    cards.forEach((card) => {
        const setTilt = (x, y) => {
            card.style.setProperty("--tilt-x", `${x}deg`);
            card.style.setProperty("--tilt-y", `${y}deg`);
        };
        card.addEventListener("pointermove", (event) => {
            if (event.pointerType !== "mouse" || reducedMotion()) return;
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            setTilt(y * -10, x * 10);
        });
        card.addEventListener("pointerleave", () => setTilt(0, 0));
    });

    // 8. Hero button scrolls to the booking section
    const contact = document.querySelector("#contact");
    document.querySelector(".hero .primary-button")?.addEventListener("click", (event) => {
        if (!contact) return;
        event.preventDefault();
        contact.scrollIntoView({ behavior: scrollBehavior() });
        contact.setAttribute("tabindex", "-1");
        contact.focus({ preventScroll: true });
    });

    // 9. Success animation
    let removeTimer;

    function showSuccess() {
        clearTimeout(removeTimer);
        document.querySelector(".success-overlay")?.remove();

        const overlay = document.createElement("div");
        overlay.className = "success-overlay";
        overlay.setAttribute("aria-hidden", "true");
        overlay.innerHTML = `
            <div class="success-badge">
                <span class="ripple"></span>
                <span class="ripple"></span>
                <span class="ripple"></span>
                <div class="success-check">
                    <svg viewBox="0 0 52 52">
                        <path pathLength="100" d="M14 27 L23 36 L39 17"></path>
                    </svg>
                </div>
            </div>`;

        // Remove when the CSS fade-out ends (the last animation)
        overlay.addEventListener("animationend", (event) => {
            if (event.animationName === "overlayOut") overlay.remove();
        });
        document.body.appendChild(overlay);

        // Reduced motion has no animation; otherwise this is only a safety net
        removeTimer = setTimeout(() => overlay.remove(), reducedMotion() ? 1800 : 4500);
    }

    // 10. Booking form (demo only: nothing is sent or stored)
    const form = document.querySelector("#booking-form");
    const message = document.querySelector("#form-message");
    const fields = ["#customer-name", "#customer-phone", "#device-type",
        "#device-model", "#problem-description"]
        .map((selector) => document.querySelector(selector));

    if (!form || !message || fields.includes(null)) return;

    // textContent is used, so user input is never treated as HTML
    function addElement(parent, tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text) element.textContent = text;
        parent.appendChild(element);
        return element;
    }

    function showError(text, field) {
        message.className = "form-message error";
        message.textContent = text;
        field.focus();
    }

    const submitButton = form.querySelector('[type="submit"]');
    const buttonText = submitButton.textContent;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (submitButton.disabled) return; // already submitting

        const values = fields.map((field) => field.value.trim());
        const emptyIndex = values.indexOf("");
        if (emptyIndex !== -1) {
            showError("Please fill in every field.", fields[emptyIndex]);
            return;
        }
        if (!/^[0-9]{10}$/.test(values[1])) {
            showError("Please enter a valid 10-digit phone number.", fields[1]);
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";
        message.textContent = "";

        // Short simulated delay so the loading state is visible (demo only)
        setTimeout(() => showConfirmation(values), 800);
    });

    function showConfirmation(values) {
        message.className = "form-message success";
        message.textContent = "";
        addElement(message, "div", "confirmation-icon", "✓").setAttribute("aria-hidden", "true");
        addElement(message, "div", "confirmation-title", "Demo Request Preview");
        addElement(message, "p", "confirmation-text",
            `Thank you, ${values[0]}. This preview was created in your browser.`);
        addElement(message, "h3", "confirmation-details-heading", "Demo Submission Summary");

        const details = addElement(message, "div", "confirmation-details");
        ["Customer Name", "Phone Number", "Device Type", "Device Model", "Reported Problem"]
            .forEach((label, index) => {
                const row = addElement(details, "p");
                addElement(row, "strong", "", `${label}: `);
                row.append(values[index]);
            });

        addElement(message, "p", "confirmation-note",
            "Demo only: no real booking was created. Your information was not sent to a repair shop or stored on a server.");

        showSuccess();
        form.reset();
        submitButton.disabled = false;
        submitButton.textContent = buttonText;
        message.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
    }
});
// ==========================================
// FIXPOINT - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// 1. SCROLL REVEAL
// ==========================================

const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {

    section.classList.add("reveal");

    observer.observe(section);

});


// ==========================================
// 2. NAVBAR SCROLL EFFECT
// ==========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    navbar.classList.toggle("scrolled", window.scrollY > 50);

});


// ==========================================
// 3. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

document.querySelectorAll(".nav-link").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// ==========================================
// 4. SEARCH ELEMENTS
// ==========================================

const searchToggle = document.querySelector("#search-toggle");
const searchBox = document.querySelector(".search-box");
const searchInput = document.querySelector("#site-search");
const serviceCards = document.querySelectorAll(".service-card");


// ==========================================
// 5. SEARCH FUNCTION
// ==========================================

function filterServices(query) {

    serviceCards.forEach((card) => {

        const serviceName = card.textContent.toLowerCase();
        const searchTerm = query.toLowerCase();

        card.style.display = serviceName.includes(searchTerm)
            ? ""
            : "none";

    });

}


// ==========================================
// 6. SEARCH BUTTON INTERACTION
// ==========================================

searchToggle.addEventListener("click", () => {

    const isOpen = searchBox.classList.toggle("open");

    if (isOpen) {

        searchInput.focus();

        searchToggle.setAttribute("aria-label", "Close search");

    } else {

        searchInput.value = "";

        filterServices("");

        searchToggle.setAttribute("aria-label", "Open search");

    }

});


// ==========================================
// 7. SEARCH INPUT
// ==========================================

searchInput.addEventListener("input", () => {

    filterServices(searchInput.value.trim());

});


// ==========================================
// 8. CLOSE SEARCH WITH ESCAPE
// ==========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        searchBox.classList.remove("open");

        searchInput.value = "";

        filterServices("");

        searchToggle.setAttribute("aria-label", "Open search");

    }

});


// ==========================================
// 9. ACTIVE NAVIGATION LINK
// ==========================================

const navLinksList = document.querySelectorAll(".nav-link");

navLinksList.forEach((link) => {

    link.addEventListener("click", () => {

        navLinksList.forEach((item) => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// ==========================================
// 10. MAGNETIC BUTTON EFFECT
// ==========================================

const magneticButtons = document.querySelectorAll(
    ".primary-button, .nav-button, .secondary-button"
);

magneticButtons.forEach((button) => {

    button.addEventListener("pointermove", (event) => {

        if (event.pointerType !== "mouse") return;

        const rect = button.getBoundingClientRect();

        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);

        button.style.translate =
            `${x * 0.15}px ${y * 0.15 - 3}px`;

    });

    button.addEventListener("pointerleave", () => {

        button.style.translate = "";

    });

});


// ==========================================
// 11. 3D SERVICE CARD TILT
// ==========================================

const tiltCards = document.querySelectorAll(".service-card");

tiltCards.forEach((card) => {

    card.addEventListener("pointermove", (event) => {

        if (event.pointerType !== "mouse") return;

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((centerY - y) / centerY) * 5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.setProperty("--tilt-x", `${rotateX}deg`);
        card.style.setProperty("--tilt-y", `${rotateY}deg`);

    });

    card.addEventListener("pointerleave", () => {

        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");

    });

});


// ==========================================
// 12. SMOOTH BOOKING NAVIGATION
// ==========================================

document.querySelector(".hero .primary-button").addEventListener("click", (event) => {

    event.preventDefault();
    const submitButton = bookingForm.querySelector(
    'button[type="submit"]'
);

submitButton.disabled = true;
submitButton.textContent = "Processing...";

    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });

});


// ==========================================
// 13. REPAIR BOOKING FORM
// ==========================================

const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // GET FORM DETAILS

        const customerName =
            document.querySelector("#customer-name").value.trim();

        const phone =
            document.querySelector("#customer-phone").value.trim();

        const deviceType =
            document.querySelector("#device-type").value;

        const deviceModel =
            document.querySelector("#device-model").value.trim();

        const problem =
            document.querySelector("#problem-description").value.trim();

        const formMessage =
            document.querySelector("#form-message");


        // VALIDATE PHONE NUMBER

        if (!/^[0-9]{10}$/.test(phone)) {

            formMessage.className = "form-message error";

            formMessage.textContent =
                "Please enter a valid 10-digit phone number.";

            return;
        }


        // CREATE ANIMATED SUCCESS TICK

        const successOverlay = document.createElement("div");

        successOverlay.className = "success-overlay";

        successOverlay.innerHTML = `
            <div class="success-check">
                <svg viewBox="0 0 52 52" aria-hidden="true">
                    <path d="M14 27 L23 36 L39 17"></path>
                </svg>
            </div>
        `;

        document.body.appendChild(successOverlay);

        setTimeout(() => {
            successOverlay.remove();
        }, 1600);


        // SHOW COMPLETE CONFIRMATION

        const escapeHTML = (value) =>
            value.replace(/[&<>"']/g, (char) => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]);

        formMessage.className = "form-message success";

        formMessage.innerHTML = `
            <div class="confirmation-icon">✓</div>

            <div class="confirmation-title">
                Repair Request Confirmed!
            </div>

            <p class="confirmation-text">
                Thank you, ${escapeHTML(customerName)}.
                Your repair request details have been submitted
                successfully on this demo page.
            </p>

            <h3 class="confirmation-details-heading">
                Submission Summary
            </h3>

            <div class="confirmation-details">

                <p><strong>Customer Name:</strong>
                ${escapeHTML(customerName)}</p>

                <p><strong>Phone Number:</strong>
                ${escapeHTML(phone)}</p>

                <p><strong>Device Type:</strong>
                ${escapeHTML(deviceType)}</p>

                <p><strong>Device Model:</strong>
                ${escapeHTML(deviceModel)}</p>

                <p><strong>Reported Problem:</strong>
                ${escapeHTML(problem)}</p>

            </div>

            <p class="confirmation-note">
                Please note: This is a demo website.
                Your information has not been sent to an actual
                repair shop or stored on a server.
            </p>
        `;


        // RESET FORM

        bookingForm.reset();
        submitButton.disabled = false;
submitButton.textContent = "Submit Repair Request";

        formMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

}
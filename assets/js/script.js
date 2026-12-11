const preloader = document.getElementById("preloader");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const typedTargets = document.querySelectorAll(".typed-text");
const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const submitBtn = document.getElementById("submit-btn");
const btnText = document.querySelector(".btn-text");
const btnLoader = document.querySelector(".btn-loader");
const revealItems = document.querySelectorAll(".reveal-up");
const heroPortrait = document.querySelector(".hero-photo-wrap.portrait-style");

window.addEventListener("load", () => {
    preloader.classList.add("hidden");
});

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navAnchors.forEach((anchor) => {
        anchor.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

function runTypedText(target) {
    const words = (target.dataset.words || "")
        .split(",")
        .map((word) => word.trim())
        .filter(Boolean);

    if (!words.length) {
        return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const currentWord = words[wordIndex];

        target.textContent = deleting
            ? currentWord.slice(0, charIndex--)
            : currentWord.slice(0, charIndex++);

        let delay = deleting ? 45 : 85;

        if (!deleting && charIndex > currentWord.length) {
            deleting = true;
            delay = 1200;
            charIndex = currentWord.length;
        } else if (deleting && charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
            delay = 260;
        }

        window.setTimeout(tick, delay);
    }

    tick();
}

typedTargets.forEach(runTypedText);

if (revealItems.length) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16
    });

    revealItems.forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
        revealObserver.observe(item);
    });
}

if (heroPortrait && window.matchMedia("(min-width: 900px)").matches) {
    window.addEventListener("mousemove", (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 10;
        const y = (event.clientY / window.innerHeight - 0.5) * 10;
        heroPortrait.style.setProperty("--float-y", `${-y * 0.35}px`);
        heroPortrait.style.setProperty("--tilt-x", `${y * 0.3}deg`);
        heroPortrait.style.setProperty("--tilt-y", `${x * 0.45}deg`);
    });
}

function updateActiveNav() {
    const sections = document.querySelectorAll("main section[id]");
    const offset = window.scrollY + 140;

    sections.forEach((section) => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute("id");
        const anchor = document.querySelector(`.nav-links a[href="#${id}"]`);

        if (!anchor) {
            return;
        }

        if (offset >= top && offset < bottom) {
            navAnchors.forEach((link) => link.classList.remove("active"));
            anchor.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav();

if (form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const data = new FormData(form);

        submitBtn.disabled = true;
        btnText.hidden = true;
        btnLoader.hidden = false;
        formMessage.hidden = true;
        formMessage.className = "form-message";

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            form.reset();
            formMessage.textContent = "Thank you for your message. I will get back to you soon.";
            formMessage.classList.add("success");
            formMessage.hidden = false;
        } catch (error) {
            formMessage.textContent = "An error occurred while sending your message. Please try again later.";
            formMessage.classList.add("error");
            formMessage.hidden = false;
        } finally {
            submitBtn.disabled = false;
            btnText.hidden = false;
            btnLoader.hidden = true;
        }
    });
}

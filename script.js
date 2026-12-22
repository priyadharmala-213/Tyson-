/* =====================================
   COSMIC ORBIT PORTFOLIO
   Main JavaScript
===================================== */

// =====================================
// 1. PERSONAL DETAILS
// =====================================

const portfolioData = {
    email: "",

    phone: "",

    linkedin: "",

    github: "https://github.com/priyadharmala-213",

    profilePhoto: "assets/profile.jpg",

    resume: "assets/resume.pdf"
};


// =====================================
// 2. CREATE BACKGROUND STARS
// =====================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}


// =====================================
// 3. TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typingText");

const titles = [
    "CSM Student",
    "Python Developer",
    "Aspiring Software Developer",
    "AI/ML Enthusiast"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeAnimation() {

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        characterIndex++;

        typingText.textContent =
            currentTitle.substring(0, characterIndex);

        if (characterIndex === currentTitle.length) {

            deleting = true;

            setTimeout(typeAnimation, 1400);

            return;
        }

    } else {

        characterIndex--;

        typingText.textContent =
            currentTitle.substring(0, characterIndex);

        if (characterIndex === 0) {

            deleting = false;

            titleIndex = (titleIndex + 1) % titles.length;
        }
    }

    setTimeout(
        typeAnimation,
        deleting ? 45 : 85
    );
}

if (reducedMotion) {

    typingText.textContent = titles[0];

} else {

    typeAnimation();

}


// =====================================
// 4. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after selecting a section

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// =====================================
// 5. DARK / LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

}

function updateThemeIcon() {

    themeToggle.textContent =
        document.body.classList.contains("light-theme")
            ? "☾"
            : "☀";

    themeToggle.setAttribute(
        "aria-label",
        document.body.classList.contains("light-theme")
            ? "Switch to dark theme"
            : "Switch to light theme"
    );

}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const theme = document.body.classList.contains("light-theme")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", theme);

    updateThemeIcon();

});


// =====================================
// 6. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


// =====================================
// 7. PROFILE PHOTO
// =====================================

const profileImage = document.getElementById("profileImage");

const photoPlaceholder = document.getElementById("photoPlaceholder");

profileImage.src = portfolioData.profilePhoto;

profileImage.addEventListener("load", () => {

    photoPlaceholder.style.display = "none";

});

profileImage.addEventListener("error", () => {

    profileImage.style.display = "none";

    photoPlaceholder.style.display = "flex";

});


// =====================================
// 8. RESUME AVAILABILITY
// =====================================

const viewResume = document.getElementById("viewResume");

const downloadResume = document.getElementById("downloadResume");

const resumeNote = document.getElementById("resumeNote");

viewResume.href = portfolioData.resume;

downloadResume.href = portfolioData.resume;

// Check whether the actual PDF exists.

fetch(portfolioData.resume, { method: "HEAD" })
    .then(response => {

        if (!response.ok) {
            throw new Error("Resume not found");
        }

        resumeNote.textContent = "Your resume is available to view and download.";

    })
    .catch(() => {

        viewResume.hidden = true;

        downloadResume.hidden = true;

        resumeNote.textContent =
            "Add your actual resume.pdf file inside the assets folder to activate these buttons.";

    });


// =====================================
// 9. CONTACT DETAILS
// =====================================

const emailText = document.getElementById("emailText");

const emailCard = document.getElementById("emailCard");

const phoneText = document.getElementById("phoneText");

if (portfolioData.email.trim()) {

    emailText.textContent = portfolioData.email;

    emailCard.href = "mailto:" + portfolioData.email;

} else {

    emailText.textContent = "Add your email";

    emailCard.removeAttribute("href");

    emailCard.style.cursor = "default";

}

if (portfolioData.phone.trim()) {

    phoneText.textContent = portfolioData.phone;

} else {

    phoneText.textContent = "Add your phone number";

}


// =====================================
// 10. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }

    if (!portfolioData.email.trim()) {

        formStatus.textContent =
            "The portfolio owner's email is not configured yet.";

        return;

    }

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(

        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message

    );

    const mailtoLink =
        "mailto:" + portfolioData.email +
        "?subject=" + mailSubject +
        "&body=" + mailBody;

    formStatus.textContent =
        "Opening your email application. Please send the prepared message.";

    window.location.href = mailtoLink;

});


// =====================================
// 11. SHARE PORTFOLIO
// =====================================

const shareButton = document.getElementById("shareButton");

shareButton.addEventListener("click", async () => {

    const shareData = {

        title: "Dharmala Pravallika Priya | Portfolio",

        text: "Explore my personal portfolio and projects.",

        url: window.location.href

    };

    if (navigator.share && navigator.canShare?.(shareData)) {

        try {

            await navigator.share(shareData);

        } catch (error) {

            if (error.name !== "AbortError") {

                console.error("Sharing failed:", error);

            }

        }

    } else {

        try {

            await navigator.clipboard.writeText(window.location.href);

            shareButton.textContent = "✓ Portfolio link copied!";

            setTimeout(() => {

                shareButton.textContent = "↗ Share Portfolio";

            }, 2500);

        } catch (error) {

            shareButton.textContent = "Copy this page URL from your browser.";

        }

    }

});


// =====================================
// 12. CURRENT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// 13. ACTIVE NAVIGATION LINK
// =====================================

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.toggle(

                            "active-link",

                            link.getAttribute("href") ===
                            "#" + entry.target.id

                        );

                    });

                }

            });

        },

        {
            rootMargin: "-30% 0px -60% 0px"
        }

    );

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}
// The Cake Studio - gentle scroll reveal animations
document.addEventListener("DOMContentLoaded", () => {
    const revealTargets = document.querySelectorAll(
        "main section, body > section, .category-card, .product-card, .birthday-card, .wedding-card, .gallery-card, .review-card, .about-content, .contact-info, .contact-form"
    );

    revealTargets.forEach((element) => element.classList.add("reveal-on-scroll"));

    // Fallback for browsers without IntersectionObserver
    if (!("IntersectionObserver" in window)) {
        revealTargets.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach((element) => observer.observe(element));
});

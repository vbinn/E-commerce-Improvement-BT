const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && "animate" in Element.prototype) {
    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) {
                continue;
            }

            const section = entry.target;
            observer.unobserve(section);

            if (!reducedMotion.matches) {
                section.animate(
                    [
                        { opacity: 0.65, transform: "translateY(8px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    { duration: 240, easing: "ease-out" }
                );
            }
        }
    });

    for (const section of document.querySelectorAll(".cv > section")) {
        observer.observe(section);
    }
}

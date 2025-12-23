
// scroll animation
document.addEventListener("DOMContentLoaded", () => {

    function animateOnScroll(
        selector,
        classToAdd = "show",
        options = { threshold: 0.2 },
        stagger = 0
    ) {
        const elements = document.querySelectorAll(selector);
        if (!elements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    if (stagger > 0) {
                        elements.forEach((el, index) => {
                            setTimeout(() => {
                                if (el === entry.target) {
                                    el.classList.add(classToAdd);
                                }
                            }, index * stagger);
                        });
                    } else {
                        entry.target.classList.add(classToAdd);
                    }
                } else {
                    // ðŸ”¥ REMOVE when leaving viewport
                    entry.target.classList.remove(classToAdd);
                }

            });
        }, options);

        elements.forEach(el => observer.observe(el));
    }

    // Slide animations
    animateOnScroll(".slide-left", "show", { threshold: 0.3 });
    animateOnScroll(".slide-right", "show", { threshold: 0.3 });
    animateOnScroll(".slide-bottom", "show", { threshold: 0.3 });
    animateOnScroll(".slide-top", "show", { threshold: 0.3 });

    // Staggered items
    animateOnScroll(".check-item", "show", { threshold: 0.1 }, 150);
    animateOnScroll(".check-item-right", "show", { threshold: 0.1 }, 150);

    // Scale animation
    animateOnScroll(".scale-in", "show", { threshold: 0.2 });

});







const tabs = document.querySelectorAll('.genre-tab');
const panes = document.querySelectorAll('.tab-pane-custom');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {

        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});
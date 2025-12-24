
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



// Book Journey Slider Start
const books = [
    {
        image: "assets/images/journey.webp",
        title: "Book Publishing Services that Cover Every Step of the Journey",
        author: "JK Rowling",
        intro: "Our complete set of self-publishing services for authors handles every detail with care.",
        descriptions: [
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.naeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
        ]
    },
    {
        image: "assets/images/journey.webp",
        title: "Perspectives of the Cross",
        author: "Evangelist Marvellita Kirk",
        intro: "A revelatory exposition bringing deeper understanding.",
        descriptions: [
           "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.naeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
        ]
    },
    {
        image: "assets/images/journey.webp",
        title: "Another Publishing Masterpiece",
        author: "John Doe",
        intro: "Helping authors bring stories to life.",
        descriptions: [
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.naeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
        ]
    }
];

let index = 0;

function updateBook() {
    document.getElementById("bookImage").src = books[index].image;
    document.getElementById("bookTitle").innerText = books[index].title;
    document.getElementById("bookAuthor").innerText = books[index].author;
    document.getElementById("bookIntro").innerText = books[index].intro;
   document.getElementById("desc1").innerText = books[index].descriptions[0];
    document.getElementById("desc2").innerText = books[index].descriptions[1];
    document.getElementById("desc3").innerText = books[index].descriptions[2];
}

function nextBook() {
    index = (index + 1) % books.length;
    updateBook();
}

function prevBook() {
    index = (index - 1 + books.length) % books.length;
    updateBook();
}
// Book Journey Slider End
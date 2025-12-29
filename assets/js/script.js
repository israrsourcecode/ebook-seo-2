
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
        image: "assets/images/journey-slide1.webp",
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
        image: "assets/images/journey-slide2.webp",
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
        image: "assets/images/journey-slide3.webp",
        title: "Another Publishing Masterpiece",
        author: "John Doe",
        intro: "Helping authors bring stories to life.",
        descriptions: [
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.naeos.",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
        ]
    },
    {
        image: "assets/images/journey-slide4.webp",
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



// // Pop UP Start 
// window.addEventListener('load', function () {
//     setTimeout(function () {
//         var modal = new bootstrap.Modal(document.querySelector('.modal'), {
//             backdrop: 'static', // optional: disable click outside
//             keyboard: false     // optional: disable ESC close
//         });
//         modal.show();
//     }, 3000); // ⏱ 3 seconds delay
// });

// let totalSeconds = 1 * 3600 + 41 * 60 + 51;

// function updateTimer() {
//     let hours = Math.floor(totalSeconds / 3600);
//     let minutes = Math.floor((totalSeconds % 3600) / 60);
//     let seconds = totalSeconds % 60;

//     document.getElementById("h1").textContent = String(hours).padStart(2, '0')[0];
//     document.getElementById("h2").textContent = String(hours).padStart(2, '0')[1];

//     document.getElementById("m1").textContent = String(minutes).padStart(2, '0')[0];
//     document.getElementById("m2").textContent = String(minutes).padStart(2, '0')[1];

//     document.getElementById("s1").textContent = String(seconds).padStart(2, '0')[0];
//     document.getElementById("s2").textContent = String(seconds).padStart(2, '0')[1];

//     if (totalSeconds > 0) totalSeconds--;
// }

// setInterval(updateTimer, 1000);
// updateTimer();

// // Pop UP End







new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 10,

    /* 🔑 REQUIRED FOR INFINITE */
    loop: true,
    loopAdditionalSlides: 6,
    loopedSlides: 6,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    breakpoints: {

        0: {
            slidesPerView: 1,
        },
        500: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 4,
        },
        1200: {
            slidesPerView: 6
        }
    }
});







const testimonials = [
    {
        para: `"I cannot express how grateful I am for the legal expertise and support provided by your law firm. Facing criminal charges was a nightmare, but their team was a beacon of hope in my darkest."`,
        name: "Ben Stokes",
        title: "Owner Taxfirm",
        image: "assets/images/testimonial1.webp"
    },
    {
        para: `"Their professionalism and commitment helped me regain confidence and peace of mind. Truly outstanding service."`,
        name: "Emma Watson",
        title: "Author",
        image: "assets/images/testimonial2.webp"
    },
    {
        para: `"Exceptional guidance throughout my publishing journey. I highly recommend their services."`,
        name: "John Carter",
        title: "Entrepreneur",
        image: "assets/images/testimonial3.webp"
    },
    {
        para: `"They transformed my manuscript into a bestseller. Could not be happier with the results!"`,
        name: "Sophia Lee",
        title: "Writer",
        image: "assets/images/testimonial4.webp"
    }
];

// Elements
const menuItems = document.querySelectorAll(".testimonial-slide-menu-img");
const para = document.querySelector(".testimonial-para");
const name = document.querySelector(".testimonial-name");
const title = document.querySelector(".testimonial-title");
const userImg = document.querySelector(".testimonial-img");
const prevBtn = document.querySelector(".js-prev");
const nextBtn = document.querySelector(".js-next");

let currentIndex = 0;

// Update UI Function
function updateTestimonial(index) {
    const data = testimonials[index];

    para.textContent = data.para;
    name.textContent = data.name;
    title.textContent = data.title;
    userImg.src = data.image;

    menuItems.forEach(i => i.classList.remove("active"));
    menuItems[index].classList.add("active");

    currentIndex = index;
}

// Avatar click
menuItems.forEach(item => {
    item.addEventListener("click", () => {
        const index = parseInt(item.dataset.index);
        updateTestimonial(index);
    });
});

// Next arrow
nextBtn.addEventListener("click", () => {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= testimonials.length) nextIndex = 0;
    updateTestimonial(nextIndex);
});

// Prev arrow
prevBtn.addEventListener("click", () => {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = testimonials.length - 1;
    updateTestimonial(prevIndex);
});

// Initialize first testimonial
updateTestimonial(0);
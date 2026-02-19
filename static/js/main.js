let currentSlide = 0;

function moveCarousel(direction) {
    const track = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const slideWidth = slides[0].getBoundingClientRect().width;
    const trackContainer = document.querySelector('.carousel-track-container');
    const containerWidth = trackContainer.getBoundingClientRect().width;

    // Calculate max slides visible
    const slidesVisible = Math.floor(containerWidth / slideWidth);
    const maxSlide = slides.length - slidesVisible;

    currentSlide += direction;

    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide > maxSlide) {
        currentSlide = maxSlide;
    }

    const amountToMove = slideWidth * currentSlide;
    track.style.transform = 'translateX(-' + amountToMove + 'px)';
}

// Handle window resize to reset carousel or adjust
// Handle window resize to reset carousel or adjust
window.addEventListener('resize', () => {
    // Optional: Reset to 0 on resize to avoid alignment issues
    currentSlide = 0;
    const track = document.querySelector('.carousel-track');
    if (track) track.style.transform = 'translateX(0px)';
});

const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger) {
        burger.addEventListener('click', () => {
            // Toggle Nav
            nav.classList.toggle('nav-active');

            // Animate Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Burger Animation
            burger.classList.toggle('toggle');
        });
    }
}

navSlide();

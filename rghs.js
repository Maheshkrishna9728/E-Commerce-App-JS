const carousel = document.getElementById('carousel');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let index = 0;

// Total slides count
const slides = carousel.children.length;

// Update carousel transform
function updateCarousel() {
  const slideWidth = carousel.children[0].offsetWidth;
  carousel.style.transform = `translateX(-${slideWidth * index}px)`;
}

// Next slide
next.addEventListener('click', () => {
  index = (index + 1) % slides;
  updateCarousel();
});

// Previous slide
prev.addEventListener('click', () => {
  index = (index - 1 + slides) % slides;
  updateCarousel();
});

// Auto slide
let autoSlide = setInterval(() => {
  index = (index + 1) % slides;
  updateCarousel();
}, 3000);

// Stop auto-slide on hover
carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
carousel.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    index = (index + 1) % slides;
    updateCarousel();
  }, 3000);
});
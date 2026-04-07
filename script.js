/* ══════════════════════════════════
   HERO SLIDER
══════════════════════════════════ */
let current = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
  slides[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
}

function nextSlide() {
  showSlide(current + 1);
}

function prevSlide() {
  showSlide(current - 1);
}

// Auto-advance every 5 seconds
const autoSlide = setInterval(nextSlide, 5000);

// Pause auto-slide on manual arrow click
document.querySelector('.slider-arrow.prev').addEventListener('click', function () {
  clearInterval(autoSlide);
  prevSlide();
});
document.querySelector('.slider-arrow.next').addEventListener('click', function () {
  clearInterval(autoSlide);
  nextSlide();
});

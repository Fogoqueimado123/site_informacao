// Menu hambúrguer
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Carrossel
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const carouselImages = document.getElementById('carousel-images');

let index = 0;

function showImage() {
  const width = carouselImages.clientWidth;
  carouselImages.style.transform = `translateX(${-index * width}px)`;
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % carouselImages.children.length;
  showImage();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + carouselImages.children.length) % carouselImages.children.length;
  showImage();
});

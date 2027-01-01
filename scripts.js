// ========================================
// VISUALS BY JOSHUA - EDITORIAL INTERACTIONS
// ========================================

// Rotating Hero Background
(function() {
  const heroImages = document.querySelectorAll('.hero-image');
  if (heroImages.length > 0) {
    let currentIndex = 0;
    const rotateInterval = 8000; // 8 seconds

    function rotateHero() {
      heroImages[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % heroImages.length;
      heroImages[currentIndex].classList.add('active');
    }

    setInterval(rotateHero, rotateInterval);
  }
})();

// Smooth scroll for anchor links
// (a bare "#" is the back-to-top button, which each page handles itself)
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Mobile nav toggle
document.querySelectorAll('.nav-toggle').forEach(function(btn) {
  const menu = document.getElementById(btn.getAttribute('aria-controls'));
  if (!menu) return;

  btn.addEventListener('click', function() {
    const isOpen = menu.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  menu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      menu.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
});

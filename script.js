// Darken the fixed header once the page is scrolled.
const header = document.getElementById('site-header');

function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu: toggle the nav links open/closed.
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile menu after choosing a link, and mark it active.
const links = document.querySelectorAll('.nav-link');

links.forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    links.forEach(function (other) {
      other.classList.remove('active');
    });
    link.classList.add('active');
  });
});

// Keep the footer year current.
document.getElementById('year').textContent = new Date().getFullYear();

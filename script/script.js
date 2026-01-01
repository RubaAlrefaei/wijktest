(function () {
  const body = document.body;
  const nav = document.getElementById('site-nav');
  const toggle = document.querySelector('.nav-toggle');
  const toggleIcon = toggle ? toggle.querySelector('.nav-toggle__icon') : null;
  const backdrop = document.querySelector('.nav-backdrop');
  const menuIconPath = 'images/menu.png';
  const closeIconPath = 'images/x.png';

  if (!nav || !toggle || !toggleIcon || !backdrop) return;

  const navLinks = nav.querySelectorAll('a');

  function openMenu() {
    body.classList.add('is-menu-open');
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggleIcon.setAttribute('src', closeIconPath);
  }

  function closeMenu() {
    body.classList.remove('is-menu-open');
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggleIcon.setAttribute('src', menuIconPath);
  }

  function isMenuOpen() {
    return body.classList.contains('is-menu-open');
  }

  // Toggle on button click
  toggle.addEventListener('click', function () {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when clicking backdrop
  backdrop.addEventListener('click', function () {
    if (isMenuOpen()) {
      closeMenu();
    }
  });

  // Close when clicking a nav link
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (isMenuOpen()) {
        closeMenu();
      }
    });
  });

  // Close on ESC
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu();
      toggle.focus();
    }
  });
})();

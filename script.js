/* ==========================================================================
   LTO Philippines — Redesign
   js/script.js — lightweight, dependency-free interactions
   (Bootstrap 5 JS bundle handles navbar toggle & tab/collapse primitives;
   this file adds the small custom touches on top of it.)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------------------------------------------------------
     1. Sticky navbar shadow on scroll
  --------------------------------------------------------- */
  var navbar = document.querySelector('.navbar-lto');
  if (navbar) {
    var toggleNavShadow = function () {
      if (window.scrollY > 8) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    };
    toggleNavShadow();
    window.addEventListener('scroll', toggleNavShadow, { passive: true });
  }

  /* ---------------------------------------------------------
     2. Highlight the active nav link based on current page
  --------------------------------------------------------- */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-lto .nav-link').forEach(function (link) {
    var linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ---------------------------------------------------------
     3. Auto-collapse mobile nav after a link is tapped
  --------------------------------------------------------- */
  var navCollapseEl = document.getElementById('mainNav');
  if (navCollapseEl && window.bootstrap) {
    var bsCollapse = new bootstrap.Collapse(navCollapseEl, { toggle: false });
    navCollapseEl.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapseEl.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  /* ---------------------------------------------------------
     4. Custom FAQ accordion (accessible, no Bootstrap JS needed)
        Markup: .faq-item > button.faq-question + div.faq-answer
  --------------------------------------------------------- */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = document.getElementById(btn.getAttribute('aria-controls'));

      // Close all other items in the same FAQ group for a clean single-open accordion
      var group = btn.closest('.faq-accordion');
      if (group) {
        group.querySelectorAll('.faq-question').forEach(function (otherBtn) {
          if (otherBtn !== btn) {
            otherBtn.setAttribute('aria-expanded', 'false');
            var otherAnswer = document.getElementById(otherBtn.getAttribute('aria-controls'));
            if (otherAnswer) { otherAnswer.style.maxHeight = null; }
          }
        });
      }

      btn.setAttribute('aria-expanded', String(!expanded));
      if (!expanded) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = null;
      }
    });
  });

  /* ---------------------------------------------------------
     5. Service finder (hero quick-search) — routes the visitor
        to the relevant anchor on the Services page
  --------------------------------------------------------- */
  var finderForm = document.getElementById('serviceFinderForm');
  if (finderForm) {
    finderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var select = document.getElementById('serviceFinderSelect');
      var target = select && select.value ? select.value : 'services.html';
      window.location.href = target;
    });
  }

  /* ---------------------------------------------------------
     6. Services page — simple category tab filter
        Cards carry data-category; tabs carry data-filter
  --------------------------------------------------------- */
  var filterTabs = document.querySelectorAll('[data-filter]');
  var filterCards = document.querySelectorAll('[data-category]');
  if (filterTabs.length && filterCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        e.preventDefault();
        filterTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var filter = tab.getAttribute('data-filter');

        filterCards.forEach(function (card) {
          var show = filter === 'all' || card.getAttribute('data-category') === filter;
          card.closest('.filter-item').style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------------------------------------------------------
     7. Back-to-top button
  --------------------------------------------------------- */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    var toggleBackToTop = function () {
      if (window.scrollY > 480) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    };
    toggleBackToTop();
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     8. Scroll-reveal for elements marked .reveal
        Lightweight IntersectionObserver, no external library
  --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------------------------------------------------------
     9. Basic client-side validation feedback for the
        (illustrative) contact / feedback form on the site
  --------------------------------------------------------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
      }
      var successBox = document.getElementById('contactFormSuccess');
      contactForm.classList.add('d-none');
      if (successBox) { successBox.classList.remove('d-none'); }
    });
  }

  /* ---------------------------------------------------------
     10. Current year in footer
  --------------------------------------------------------- */
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});

// main script

document.addEventListener('DOMContentLoaded', function () {

  // navbar shadow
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

  // active link
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-lto .nav-link').forEach(function (link) {
    var linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // collapse nav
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

  // faq accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = document.getElementById(btn.getAttribute('aria-controls'));

      // close others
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

  // service finder
  var finderForm = document.getElementById('serviceFinderForm');
  if (finderForm) {
    finderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var select = document.getElementById('serviceFinderSelect');
      var target = select && select.value ? select.value : 'services.html';
      window.location.href = target;
    });
  }

  // category filter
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

  // back to top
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

  // scroll reveal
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
    // show all
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // contact form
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

  // current year
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});

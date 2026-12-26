document.addEventListener("DOMContentLoaded", function() {
  'use strict';

  const html = document.documentElement,
    globalWrap = document.querySelector('.global-wrap'),
    body = document.body,
    menuToggle = document.querySelector(".hamburger"),
    menuList = document.querySelector(".main-nav"),
    searchOpenIcon = document.querySelector(".icon__search"),
    searchCloseIcon = document.querySelector(".search__close"),
    searchOverlay = document.querySelector(".search__overlay"),
    searchInput = document.querySelector(".search__text"),
    search = document.querySelector(".search"),
    toggleTheme = document.querySelector(".toggle-theme"),
    btnScrollToTop = document.querySelector(".top"),
    progressBar = document.querySelector(".reading-progress__bar");

  /* =======================================================
  // Menu + Search + Theme Switcher
  ======================================================= */
  if (menuToggle && menuList) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.classList.toggle("is-open");
      menuList.classList.toggle("is-visible", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function searchOpen() {
    if (!search) return;
    search.classList.add("is-visible");
    search.setAttribute("aria-hidden", "false");
    body.classList.add("search-is-visible");
    if (globalWrap) globalWrap.classList.add("is-active");
    if (menuToggle) {
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
    if (menuList) menuList.classList.remove("is-visible");
    if (searchOpenIcon) searchOpenIcon.setAttribute("aria-expanded", "true");
    setTimeout(function () {
      if (searchInput) searchInput.focus();
    }, 200);
  }

  function searchClose() {
    if (!search || !search.classList.contains("is-visible")) return;
    search.classList.remove("is-visible");
    search.setAttribute("aria-hidden", "true");
    body.classList.remove("search-is-visible");
    if (globalWrap) globalWrap.classList.remove("is-active");
    if (searchOpenIcon) {
      searchOpenIcon.setAttribute("aria-expanded", "false");
      searchOpenIcon.focus();
    }
  }

  if (searchOpenIcon) {
    searchOpenIcon.addEventListener("click", searchOpen);
  }

  if (searchCloseIcon) {
    searchCloseIcon.addEventListener("click", searchClose);
  }

  if (searchOverlay) {
    searchOverlay.addEventListener("click", searchClose);
  }

  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
      searchClose();
    }
  });

  // Theme Switcher
  if (toggleTheme) {
    const syncThemeAria = () => {
      toggleTheme.setAttribute("aria-pressed", String(html.classList.contains("dark-mode")));
    };
    syncThemeAria();

    toggleTheme.addEventListener("click", () => {
      if (html.classList.contains("dark-mode")) {
        html.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
        html.removeAttribute("dark");
      } else {
        html.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
        html.setAttribute("dark", "");
      }
      syncThemeAria();
    });
  }

  /* ================================================================
  // Stop Animations During Window Resizing and Switching Theme Modes
  ================================================================ */
  let disableTransition;

  if (toggleTheme) {
    toggleTheme.addEventListener("click", stopAnimation);
  }

  window.addEventListener("resize", stopAnimation);

  function stopAnimation() {
    document.body.classList.add("disable-animation");
    clearTimeout(disableTransition);
    disableTransition = setTimeout(() => {
      document.body.classList.remove("disable-animation");
    }, 100);
  }

  /* =======================
  // Responsive Videos
  ======================= */
  if (typeof reframe === "function") {
    reframe(".post__content iframe:not(.reframe-off), .page__content iframe:not(.reframe-off)");
  }

  /* =======================
  // Zoom Image
  ======================= */
  const lightense = document.querySelector(".page__content img, .post__content img, .gallery__image img"),
    imageLink = document.querySelectorAll(".page__content a img, .post__content a img, .gallery__image a img");

  if (imageLink.length) {
    for (let i = 0; i < imageLink.length; i++) {
      imageLink[i].parentNode.classList.add("image-link");
      imageLink[i].classList.add("no-lightense");
    }
  }

  if (lightense && typeof Lightense === "function") {
    Lightense(".page__content img:not(.no-lightense), .post__content img:not(.no-lightense), .gallery__image img:not(.no-lightense)", {
      padding: 60,
      offset: 30
    });
  }

  /* =======================
  // Convert Hex to RGBA
  ======================= */
  const hex2rgba = (hex, alpha = 0.15) => {
    const [r, g, b] = hex.match(/\w\w/g).map(x => parseInt(x, 16));
    return `rgba(${r},${g},${b},${alpha})`;
  };
  const imageCover = document.querySelectorAll('.tag-color-js');

  for (let i = 0; i < imageCover.length; i++) {
    const accent = imageCover[i].getAttribute('data-accent');
    if (accent) {
      imageCover[i].style.background = hex2rgba(accent);
    }
  }

  /* =======================
  // Reading Progress Bar
  ======================= */
  if (progressBar) {
    const postEl = document.querySelector(".post");
    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      if (!postEl) return;
      const rect = postEl.getBoundingClientRect();
      const total = postEl.offsetHeight - window.innerHeight;
      if (total <= 0) {
        progressBar.style.transform = "scaleX(1)";
        return;
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      progressBar.style.transform = `scaleX(${(scrolled / total).toFixed(4)})`;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
    updateProgress();
  }

  /* =======================
  // Scroll Top Button
  ======================= */
  if (btnScrollToTop) {
    btnScrollToTop.addEventListener("click", function () {
      if (window.scrollY !== 0) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth"
        });
      }
    });
  }

});

/* Scroll-spy nav, reveal-on-scroll, mobile menu, scroll-to-top. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------------------------------- scroll spy */

  function initScrollSpy() {
    var sections = [].slice.call(document.querySelectorAll("section[id]"));
    var links = [].slice.call(document.querySelectorAll("[data-nav]"));
    if (!sections.length || !links.length) return;

    function setActive(id) {
      links.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + id);
      });
    }

    function onScroll() {
      // The section whose top has passed just below the navbar wins.
      var probe = window.scrollY + 100;
      var current = sections[0].id;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= probe) current = sections[i].id;
      }
      // Pin the last section once we hit the bottom of the page.
      if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 2
      ) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ----------------------------------------------------- reveal on scroll */

  function initReveal() {
    var items = [].slice.call(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          // Stagger siblings so a grid cascades in rather than popping at once.
          var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
          setTimeout(function () {
            el.classList.add("in");
          }, delay);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* Assign a stagger delay to each item within its own grid/group. */
  function assignStagger() {
    var groups = [].slice.call(document.querySelectorAll("[data-stagger]"));
    groups.forEach(function (group) {
      var kids = [].slice.call(group.querySelectorAll(":scope > .reveal"));
      kids.forEach(function (el, i) {
        el.setAttribute("data-delay", String(Math.min(i * 90, 540)));
      });
    });
  }

  /* --------------------------------------------------------- mobile nav */

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("nav-mobile");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    // Close after picking a destination.
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------ scroll to top */

  function initScrollTop() {
    var btn = document.getElementById("scroll-top");
    if (!btn) return;

    function onScroll() {
      btn.classList.toggle("visible", window.scrollY > 400);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });
    onScroll();
  }

  /* ----------------------------------------------------------- year */

  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function init() {
    assignStagger();
    initReveal();
    initScrollSpy();
    initMobileNav();
    initScrollTop();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var label = toggle ? toggle.querySelector(".nav-toggle-label") : null;

  function setOpen(open, restoreFocus) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    if (label) label.textContent = open ? "Close" : "Menu";
    if (!open && restoreFocus) toggle.focus();
  }

  if (toggle && nav && header) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open, false);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false, false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false, true);
      }
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (header.contains(event.target)) return;
      setOpen(false, false);
    });

    header.addEventListener("focusout", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      var next = event.relatedTarget;
      if (next && header.contains(next)) return;
      setOpen(false, false);
    });
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) {
    reduce = false;
  }

  var reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!reduce && reveals.length) {
    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add("is-in");
      } else {
        el.classList.add("is-pending");
      }
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove("is-pending");
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      reveals.forEach(function (el) {
        if (el.classList.contains("is-pending")) io.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.remove("is-pending");
        el.classList.add("is-in");
      });
    }
  }

  var navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  var pairs = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      return section ? { link: link, section: section } : null;
    })
    .filter(Boolean);

  if (pairs.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          pairs.forEach(function (pair) {
            pair.link.removeAttribute("aria-current");
          });
          var match = pairs.find(function (pair) {
            return pair.section === entry.target;
          });
          if (match) match.link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    pairs.forEach(function (pair) {
      spy.observe(pair.section);
    });
  }
})();

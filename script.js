(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", navLinks.classList.contains("is-open"));
    });

    // Close menu when clicking a link (anchor)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Optional: highlight nav link for current section on scroll
  var sections = document.querySelectorAll("section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a");

  function updateActiveNav() {
    var scrollY = window.scrollY;
    var innerHeight = window.innerHeight * 0.4;

    sections.forEach(function (section) {
      var id = section.getAttribute("id");
      if (!id) return;
      var top = section.offsetTop;
      var height = section.offsetHeight;
      if (scrollY >= top - innerHeight && scrollY < top + height - innerHeight) {
        navAnchors.forEach(function (a) {
          if (a.getAttribute("href") === "#" + id) {
            a.style.color = "var(--text)";
            a.setAttribute("aria-current", "true");
          } else {
            a.style.color = "";
            a.removeAttribute("aria-current");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", function () {
    requestAnimationFrame(updateActiveNav);
  });
  updateActiveNav();
})();

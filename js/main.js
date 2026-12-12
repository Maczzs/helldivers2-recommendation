// Active nav link highlighting + footer year. No dependencies.
(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      var match = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", match);
      if (match) {
        a.setAttribute("aria-current", "true");
        // keep the active link visible in the horizontally scrolling mobile nav
        // (sets scrollLeft directly so it never interrupts the page's smooth scroll)
        var list = a.closest(".nav-links");
        if (list && list.scrollWidth > list.clientWidth) {
          list.scrollLeft = a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2;
        }
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // When scrolled to the very bottom, Contact may be too short to cross the middle line.
  window.addEventListener("scroll", function () {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      setActive("contact");
    }
  }, { passive: true });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

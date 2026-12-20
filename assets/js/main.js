!(function ($) {
  "use strict";

  // Mark JS as available so reveal-on-scroll can hide elements safely
  document.documentElement.classList.add("js");

  // Theme toggle (dark by default, remembered per browser)
  $(document).on("click", ".theme-toggle", function () {
    var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile navigation
  $(document).on("click", ".mobile-menu-btn", function () {
    $(".site-navbar .nav-links").toggleClass("open");
  });

  $(document).ready(function () {
    // VenoBox lightbox for evidence screenshots
    if ($.fn.venobox) {
      $(".venobox").venobox({ numeratio: true, infinigall: true });
    }

    // Subtle reveal on scroll
    var targets = $(".page-hero, .section-block, .editorial-card, .editorial-card-dark, .evidence-box, .table-editorial-wrap, .reflection-item, .landing-card");
    targets.addClass("reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.06 });
      targets.each(function () { io.observe(this); });
    } else {
      targets.addClass("in");
    }
  });
})(jQuery);

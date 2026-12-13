// DGA Trees & Landscaping — site interactions
(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* sticky header shadow */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile navigation */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeNav();
    });
  }

  /* active nav link */
  var sectionIds = ["services", "commercial", "gallery", "reviews", "estimate"];
  var navLinks = {};
  sectionIds.forEach(function (id) {
    var link = nav && nav.querySelector('a[href="#' + id + '"]');
    if (link) navLinks[id] = link;
  });

  if ("IntersectionObserver" in window && nav) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = navLinks[entry.target.id];
        if (!link || !entry.isIntersecting) return;
        Object.keys(navLinks).forEach(function (key) {
          navLinks[key].classList.remove("is-active");
        });
        link.classList.add("is-active");
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });

    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });
  }

  /* gentle reveal on scroll */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".service-card, .gallery-card, .review-card, .section-head, .commercial-media, .commercial-copy, .estimate-copy, .estimate-form");
  if (!reduce && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* estimate form: validate, then open the visitor's email app with the details */
  var form = document.getElementById("estimateForm");
  var note = document.getElementById("formNote");
  var businessEmail = "dgatreeslandscapingga@outlook.com";

  function clearErrors() {
    form.querySelectorAll(".is-error").forEach(function (el) {
      el.classList.remove("is-error");
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors();

      var name = form.name;
      var phone = form.phone;
      var missing = false;

      if (!name.value.trim()) { name.classList.add("is-error"); missing = true; }
      if (!phone.value.trim()) { phone.classList.add("is-error"); missing = true; }

      if (missing) {
        if (note) {
          note.classList.add("is-sent");
          note.textContent = "Please add your name and phone number so we can call you back.";
        }
        (name.value.trim() ? phone : name).focus();
        return;
      }

      var lines = [
        "New free estimate request",
        "",
        "Name: " + name.value.trim(),
        "Phone: " + phone.value.trim(),
        "Email: " + (form.email.value.trim() || "not given"),
        "City / County: " + (form.city.value.trim() || "not given"),
        "Service: " + form.service.value,
        "",
        "Job details:",
        (form.details.value.trim() || "not given"),
        "",
        "Sent from dgatreeslandscapingga.com"
      ];

      var mailto = "mailto:" + businessEmail +
        "?subject=" + encodeURIComponent("Free estimate request — " + name.value.trim()) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      window.location.href = mailto;

      if (note) {
        note.classList.add("is-sent");
        note.innerHTML = "Your email app should open with the details filled in. If it does not, call <a href=\"tel:+14043720527\">(404) 372-0527</a>.";
      }
    });
  }
})();

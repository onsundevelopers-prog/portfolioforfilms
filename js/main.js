/* ==========================================================================
   YOUR NAME — Portfolio
   Dependency-free interactions: navigation, reveals, lightbox, TOC.
   Everything degrades gracefully without JS (see .no-js rules in the CSS).
   ========================================================================== */
(function () {
  "use strict";

  var body = document.body;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
     Sticky nav + hero scroll cue
     --------------------------------------------------------------------- */
  var nav = document.getElementById("nav");
  var lastState = null;

  function onScroll() {
    var stuck = window.scrollY > 24;
    if (nav && stuck !== lastState) {
      nav.classList.toggle("is-stuck", stuck);
      lastState = stuck;
    }
    body.classList.toggle("is-scrolled", window.scrollY > 80);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------- */
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("menu");

  if (toggle && menu) {
    var menuLinks = menu.querySelectorAll("a");
    var firstLink = menu.querySelector(".menu__link");

    var setMenu = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      body.classList.toggle("menu-open", open);
      body.classList.toggle("is-locked", open);
      if (open && firstLink) {
        window.setTimeout(function () {
          firstLink.focus();
        }, 260);
      }
    };

    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });

    Array.prototype.forEach.call(menuLinks, function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
        toggle.focus();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && menu.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ---------------------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------------------- */
  var reveals = document.querySelectorAll("[data-reveal]");

  if (reduced || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(reveals, function (el) {
      el.classList.add("is-in");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    Array.prototype.forEach.call(reveals, function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     Active section in the primary nav
     --------------------------------------------------------------------- */
  var sectionLinks = document.querySelectorAll(".nav__link[href^='#']");

  if (sectionLinks.length && "IntersectionObserver" in window) {
    var map = {};
    Array.prototype.forEach.call(sectionLinks, function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (target) map[id] = link;
    });

    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Array.prototype.forEach.call(sectionLinks, function (link) {
            link.classList.remove("is-active");
          });
          var active = map[entry.target.id];
          if (active) active.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    Object.keys(map).forEach(function (id) {
      sectionObserver.observe(document.getElementById(id));
    });
  }

  /* ---------------------------------------------------------------------
     Case study contents — active on scroll
     --------------------------------------------------------------------- */
  var tocLinks = document.querySelectorAll(".cs-toc a[href^='#']");

  if (tocLinks.length && "IntersectionObserver" in window) {
    var blocks = [];
    Array.prototype.forEach.call(tocLinks, function (link) {
      var block = document.getElementById(link.getAttribute("href").slice(1));
      if (block) blocks.push(block);
    });

    var tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Array.prototype.forEach.call(tocLinks, function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    blocks.forEach(function (block) {
      tocObserver.observe(block);
    });
  }

  /* ---------------------------------------------------------------------
     Lightbox for case-study stills
     --------------------------------------------------------------------- */
  var triggers = document.querySelectorAll("[data-lightbox]");

  if (triggers.length && typeof HTMLDialogElement !== "undefined") {
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Image viewer");
    dialog.innerHTML =
      '<div class="lightbox__inner">' +
      '<img alt="">' +
      '<div class="lightbox__bar">' +
      '<p class="mono lightbox__caption"></p>' +
      '<div class="lightbox__nav">' +
      '<button type="button" class="lightbox__close" data-dir="-1">Prev</button> ' +
      '<button type="button" class="lightbox__close" data-dir="1">Next</button> ' +
      '<button type="button" class="lightbox__close" data-close>Close &#10005;</button>' +
      "</div></div></div>";
    document.body.appendChild(dialog);

    var lbImg = dialog.querySelector("img");
    var lbCaption = dialog.querySelector(".lightbox__caption");
    var current = 0;

    var show = function (index) {
      current = (index + triggers.length) % triggers.length;
      var trigger = triggers[current];
      var img = trigger.querySelector("img");
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      lbCaption.textContent =
        (img.alt || "Still") + "  —  " + (current + 1) + " / " + triggers.length;
    };

    Array.prototype.forEach.call(triggers, function (trigger, index) {
      trigger.addEventListener("click", function () {
        show(index);
        dialog.showModal();
      });
    });

    dialog.addEventListener("click", function (e) {
      var dir = e.target.getAttribute && e.target.getAttribute("data-dir");
      if (dir) {
        show(current + Number(dir));
        return;
      }
      // Click outside the image closes the viewer
      if (e.target === dialog || e.target.hasAttribute("data-close")) {
        dialog.close();
      }
    });

    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "ArrowLeft") show(current - 1);
    });

    dialog.addEventListener("close", function () {
      lbImg.removeAttribute("src");
    });
  }

  /* ---------------------------------------------------------------------
     Contact form
     The site is static, so the form composes a mailto message instead of
     posting to a server. Without JS it falls back to the form's own
     action="mailto:…", which does the same thing less gracefully.
     --------------------------------------------------------------------- */
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (form && formStatus) {
    var ADDRESS = "onsundevelopers@gmail.com";

    form.addEventListener("submit", function (event) {
      // Validation has already passed: the browser only fires submit on a
      // valid form, and the fields are required / typed.
      event.preventDefault();

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var type = String(data.get("type") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject =
        "Project inquiry" +
        (type ? " \u2014 " + type : "") +
        (name ? " \u2014 " + name : "");

      var body =
        "Name: " + name +
        "\nEmail: " + email +
        "\nProject type: " + type +
        "\n\n" + message +
        "\n";

      var href =
        "mailto:" + ADDRESS +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      formStatus.textContent =
        "Opening your email app \u2014 if nothing happens, write to " + ADDRESS + ".";
      window.location.href = href;
    });
  }
})();

/* ==========================================================================
   Affordability++ & Risk-- — Sany Singh
   Minimal vanilla JavaScript:
   1. Mobile navigation open / close behaviour
   2. Current copyright year
   Everything else (layout, links, hover states) is HTML and CSS.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. MOBILE NAVIGATION
     ------------------------------------------------------------------------ */
  var menuButton = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  var desktopBreakpoint = 860;

  function setMenu(open, returnFocus) {
    if (!menuButton || !mobileMenu) {
      return;
    }

    mobileMenu.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");

    if (!open && returnFocus) {
      menuButton.focus();
    }
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      setMenu(mobileMenu.hidden, false);
    });

    /* Close after choosing a destination, including the WhatsApp button. */
    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false, false);
      }
    });

    /* Escape closes the menu and returns focus to the button. */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenu(false, true);
      }
    });

    /* A click or tap outside the menu closes it. */
    document.addEventListener("click", function (event) {
      if (
        !mobileMenu.hidden &&
        !mobileMenu.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        setMenu(false, false);
      }
    });

    /* Leaving the mobile layout always closes the panel. */
    window.addEventListener("resize", function () {
      if (window.innerWidth > desktopBreakpoint && !mobileMenu.hidden) {
        setMenu(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. COPYRIGHT YEAR
     The HTML already says 2026; this keeps the footer current each year.
     ------------------------------------------------------------------------ */
  var yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
})();

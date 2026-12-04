/**
 * Interactive behaviors: data hydration, mobile drawer, category filters,
 * accessible brief modal, email copy, and reduced-motion-aware reveal.
 */
(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  var renderer = window.PORTFOLIO_RENDER;

  if (!data || !renderer) return;

  var pageType = document.body.getAttribute("data-page");
  if (pageType === "cv") {
    renderer.renderCv(data);
  } else {
    renderer.renderHome(data);
  }

  // Mobile navigation drawer
  var navToggle = document.getElementById("nav-toggle");
  var navDrawer = document.getElementById("nav-drawer");
  if (navToggle && navDrawer) {
    function setDrawerOpen(open) {
      navDrawer.hidden = !open;
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.textContent = open ? "Close" : "Menu";
    }

    navToggle.addEventListener("click", function () {
      var isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isExpanded);
    });

    navDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !navDrawer.hidden) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  // Work category filter buttons
  var filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  var workCards = document.querySelectorAll(".work-card[data-category]");
  if (filterButtons.length && workCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        workCards.forEach(function (card) {
          var cat = card.getAttribute("data-category");
          var match = selected === "All" || cat === selected;
          card.hidden = !match;
        });
      });
    });
  }

  // Accessible Work Brief Modal
  var modalBackdrop = document.getElementById("work-modal");
  var modalClose = document.getElementById("modal-close");
  var lastFocusedTrigger = null;

  function openWorkModal(workId, triggerEl) {
    if (!modalBackdrop) return;
    var item = data.work.find(function (w) {
      return w.id === workId;
    });
    if (!item) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    document.getElementById("modal-meta").textContent = item.index + " · " + item.category + " · " + item.year + " · " + item.venue;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-problem").textContent = item.problem;
    document.getElementById("modal-approach").textContent = item.approach;
    document.getElementById("modal-contribution").textContent = item.contribution;
    document.getElementById("modal-outcome").textContent = item.outcome;

    var stackEl = document.getElementById("modal-stack");
    stackEl.replaceChildren.apply(
      stackEl,
      item.stack.map(function (t) {
        var span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        return span;
      })
    );

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeWorkModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-open-work]");
    if (trigger) {
      openWorkModal(trigger.getAttribute("data-open-work"), trigger);
    }
  });

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener("click", closeWorkModal);
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) {
        closeWorkModal();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modalBackdrop.hidden) {
        closeWorkModal();
      }
    });
  }

  // Copy email button with live feedback
  var copyBtn = document.getElementById("copy-email-btn");
  var copyFeedback = document.getElementById("copy-email-feedback");
  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", function () {
      var email = data.person.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            copyFeedback.textContent = "Copied " + email + " to clipboard.";
          })
          .catch(function () {
            copyFeedback.textContent = "Email address: " + email;
          });
      } else {
        copyFeedback.textContent = "Email address: " + email;
      }
    });
  }

  // Print button on cv.html
  var printBtn = document.getElementById("print-cv-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Scroll reveal respecting prefers-reduced-motion
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealNodes = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }
})();

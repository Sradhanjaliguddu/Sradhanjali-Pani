// ==========================================
// SRADHANJALI PANI - PORTFOLIO INTERACTIONS
// ==========================================

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);

  // 1. Seamless marquee repetition
  document.querySelectorAll("[data-repeat]").forEach(function (el) {
    el.innerHTML = el.innerHTML.repeat(8);
  });

  // 2. Scroll reveals using IntersectionObserver
  var revealObs = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("on");
          revealObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObs.observe(el);
  });

  // 3. Skills domino-wave staggering indices
  document.querySelectorAll(".skills-wall").forEach(function (wall) {
    wall.querySelectorAll(".skill").forEach(function (skill, idx) {
      skill.style.setProperty("--i", idx);
    });
  });

  // 4. Telemetry stats odometer / number counter
  var counterEls = document.querySelectorAll("[data-counter]");
  if (counterEls.length > 0) {
    if (prefersReducedMotion) {
      counterEls.forEach(function (el) {
        var target = parseFloat(el.getAttribute("data-counter"));
        var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        if (!isNaN(target)) el.textContent = target.toFixed(decimals);
      });
    } else {
      var counterObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              var el = e.target;
              counterObs.unobserve(el);
              var target = parseFloat(el.getAttribute("data-counter"));
              var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
              if (isNaN(target)) return;

              var startTime = performance.now();
              var duration = 1250;

              function step(now) {
                var elapsed = now - startTime;
                var progress = Math.min(elapsed / duration, 1);
                var ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
                var current = target * ease;
                el.textContent = current.toFixed(decimals);
                if (progress < 1) {
                  requestAnimationFrame(step);
                } else {
                  el.textContent = target.toFixed(decimals);
                }
              }
              requestAnimationFrame(step);
            }
          });
        },
        { threshold: 0.25 }
      );

      counterEls.forEach(function (el) {
        counterObs.observe(el);
      });
    }
  }

  // 5. High-performance circular DOM pool ink trail
  if (!isTouch && !prefersReducedMotion) {
    var POOL_SIZE = 14;
    var inkPool = [];
    var poolIdx = 0;
    var lastInk = 0;
    var poolContainer = document.createElement("div");
    poolContainer.className = "ink-pool-container";
    poolContainer.style.position = "fixed";
    poolContainer.style.top = "0";
    poolContainer.style.left = "0";
    poolContainer.style.width = "100%";
    poolContainer.style.height = "100%";
    poolContainer.style.pointerEvents = "none";
    poolContainer.style.zIndex = "998";
    document.body.appendChild(poolContainer);

    for (var i = 0; i < POOL_SIZE; i++) {
      var dot = document.createElement("div");
      dot.className = "ink-dot";
      dot.style.display = "none";
      poolContainer.appendChild(dot);
      inkPool.push(dot);
    }

    document.addEventListener("mousemove", function (e) {
      if (document.body.classList.contains("no-trail")) return;
      var now = Date.now();
      if (now - lastInk < 40) return;
      lastInk = now;

      var cs = getComputedStyle(document.documentElement);
      var inkColors = [
        cs.getPropertyValue("--orange").trim(),
        cs.getPropertyValue("--yellow").trim(),
        cs.getPropertyValue("--green").trim(),
        cs.getPropertyValue("--peach").trim(),
      ];

      var dot = inkPool[poolIdx];
      poolIdx = (poolIdx + 1) % POOL_SIZE;

      dot.style.display = "block";
      dot.style.background = inkColors[Math.floor(Math.random() * inkColors.length)];
      dot.style.left = e.clientX - 4 + "px";
      dot.style.top = e.clientY - 4 + "px";

      // restart animation smoothly
      dot.style.animation = "none";
      void dot.offsetWidth; // trigger reflow
      dot.style.animation = "ink-fade 0.72s ease forwards";
    });
  }

  // 6. Playful stamp on click (avoiding links/buttons)
  var stamps = ["NICE!", "YES!", "WOW", "★"];
  document.addEventListener("click", function (e) {
    if (e.target.closest("a, button, input, .id-chip, .ptag")) return;
    var s = document.createElement("div");
    s.className = "oss-stamp";
    s.textContent = stamps[Math.floor(Math.random() * stamps.length)];
    s.style.left = e.clientX - 40 + "px";
    s.style.top = e.clientY - 24 + "px";
    document.body.appendChild(s);
    setTimeout(function () {
      s.remove();
    }, 1150);
  });

  // 7. Silky Project 3D Tilt with rAF Linear Interpolation (Lerp)
  if (!isTouch && !prefersReducedMotion) {
    document.querySelectorAll(".proj-shot").forEach(function (card) {
      var currX = 0, currY = 0;
      var targetX = 0, targetY = 0;
      var isHovered = false;
      var rafId = null;

      function renderTilt() {
        currX += (targetX - currX) * 0.12;
        currY += (targetY - currY) * 0.12;

        if (isHovered || Math.abs(currX) > 0.005 || Math.abs(currY) > 0.005) {
          card.style.transform =
            "perspective(900px) rotateX(" + (-currY * 6.5) + "deg) rotateY(" + (currX * 8.5) + "deg) translateY(-8px) scale(1.02)";
          rafId = requestAnimationFrame(renderTilt);
        } else {
          card.style.transform = "";
          rafId = null;
        }
      }

      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        targetX = (e.clientX - r.left) / r.width - 0.5;
        targetY = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--gx", (targetX + 0.5) * 100 + "%");
        card.style.setProperty("--gy", (targetY + 0.5) * 100 + "%");

        if (!rafId) {
          isHovered = true;
          rafId = requestAnimationFrame(renderTilt);
        }
      });

      card.addEventListener("mouseleave", function () {
        isHovered = false;
        targetX = 0;
        targetY = 0;
      });
    });
  }

  // 8. Nav progress bar, back-to-top visibility & nav scroll compression
  var prog = document.querySelector(".nav-progress");
  var backTop = document.querySelector(".back-top");
  var navEl = document.querySelector("nav");
  var scrollTick = false;

  function onScrollFx() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) {
      prog.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    }
    if (backTop) {
      backTop.classList.toggle("show", window.scrollY > 550);
    }
    if (navEl) {
      navEl.classList.toggle("nav-scrolled", window.scrollY > 30);
    }
    scrollTick = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTick) {
        scrollTick = true;
        requestAnimationFrame(onScrollFx);
      }
    },
    { passive: true }
  );
  onScrollFx();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 9. ScrollSpy for Navigation Links
  var spyLinks = document.querySelectorAll('.nav-links a[href^="#"]:not(.btn-hire)');
  var spy = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        spyLinks.forEach(function (l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  ["work", "dayjob", "skills", "about"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  // 10. Copy email button
  var copyBtn = document.querySelector(".copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText("sradhanjaliguddu601@gmail.com").then(function () {
        copyBtn.classList.add("copied");
        copyBtn.textContent = "✓ copied! now go paste it somewhere nice";
        setTimeout(function () {
          copyBtn.classList.remove("copied");
          copyBtn.textContent = "✂ or click to copy: sradhanjaliguddu601@gmail.com";
        }, 2200);
      });
    });
  }

  // 11. Dark / Light theme toggle with micro-interaction
  var themeToggleBtn = document.getElementById("themeToggle");
  var savedTheme = localStorage.getItem("portfolio-theme");
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var isDark = savedTheme === "dark" || (!savedTheme && prefersDark);

  function applyTheme(dark) {
    if (dark) {
      document.body.classList.add("dark-mode");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        themeToggleBtn.setAttribute("title", "Switch to light mode");
        themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
      }
    } else {
      document.body.classList.remove("dark-mode");
      if (themeToggleBtn) {
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeToggleBtn.setAttribute("title", "Switch to dark mode");
        themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
      }
    }
  }

  applyTheme(isDark);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      var currentlyDark = document.body.classList.contains("dark-mode");
      var nextDark = !currentlyDark;

      // Micro-interaction rotation bounce
      themeToggleBtn.classList.add("toggling");
      setTimeout(function () {
        themeToggleBtn.classList.remove("toggling");
      }, 500);

      applyTheme(nextDark);
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    });
  }

  // 12. Mobile navigation drawer controller
  var mobileNavToggle = document.getElementById("mobileNavToggle");
  var mobileNavDrawer = document.getElementById("mobileNavDrawer");

  function closeMobileNav() {
    if (!mobileNavDrawer || !mobileNavToggle) return;
    mobileNavDrawer.classList.remove("open");
    mobileNavDrawer.setAttribute("aria-hidden", "true");
    mobileNavToggle.setAttribute("aria-expanded", "false");
    mobileNavToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }

  function openMobileNav() {
    if (!mobileNavDrawer || !mobileNavToggle) return;
    mobileNavDrawer.classList.add("open");
    mobileNavDrawer.setAttribute("aria-hidden", "false");
    mobileNavToggle.setAttribute("aria-expanded", "true");
    mobileNavToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  }

  if (mobileNavToggle && mobileNavDrawer) {
    mobileNavToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = mobileNavDrawer.classList.contains("open");
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close when tapping any navigation link inside the drawer
    mobileNavDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileNav();
      });
    });

    // Close when tapping outside the drawer
    document.addEventListener("click", function (e) {
      if (
        mobileNavDrawer.classList.contains("open") &&
        !mobileNavDrawer.contains(e.target) &&
        !mobileNavToggle.contains(e.target)
      ) {
        closeMobileNav();
      }
    });

    // Close on Escape key press
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNavDrawer.classList.contains("open")) {
        closeMobileNav();
      }
    });
  }

  // 13. Interactive Profile Image Switcher (Hero Section)
  var heroPhoto = document.getElementById("heroPhoto");
  var heroPhotoCap = document.getElementById("heroPhotoCap");
  if (heroPhoto) {
    function toggleHeroPhoto() {
      var isFlipped = heroPhoto.classList.toggle("flipped");
      heroPhoto.setAttribute("aria-pressed", isFlipped ? "true" : "false");
      if (heroPhotoCap) {
        var capText = heroPhotoCap.querySelector(".cap-text");
        var flipHint = heroPhotoCap.querySelector(".cap-flip-hint");
        if (capText) {
          capText.textContent = isFlipped ? "that's avatar :)" : "that's me :)";
        }
        if (flipHint) {
          flipHint.textContent = isFlipped ? "↻ back" : "↻ flip";
        }
      }
    }

    heroPhoto.addEventListener("click", function () {
      toggleHeroPhoto();
    });

    heroPhoto.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleHeroPhoto();
      }
    });
  }
})();

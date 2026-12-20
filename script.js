/* ==========================================================================
   AR Marketting Company — Interactive Behaviors
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Header Transition
  const header = document.getElementById("mainHeader");
  const onScrollHeader = () => {
    if (window.scrollY > 40) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  // 2. Mobile Navigation Drawer (with backdrop & scroll lock)
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const navMenu = document.getElementById("navMenu");
  let navBackdrop = document.querySelector(".nav-backdrop");

  if (!navBackdrop && navMenu) {
    navBackdrop = document.createElement("div");
    navBackdrop.className = "nav-backdrop";
    document.body.appendChild(navBackdrop);
  }

  const openNav = () => {
    navMenu.classList.add("open");
    navBackdrop?.classList.add("open");
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeNav = () => {
    navMenu?.classList.remove("open");
    navBackdrop?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", openNav);
  }
  if (menuClose) {
    menuClose.addEventListener("click", closeNav);
  }
  navBackdrop?.addEventListener("click", closeNav);
  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // 3. Signature Scroll-Expanding Circle Clip-Path Reveal
  const circleStage = document.getElementById("circleStage");
  const circleClip = document.getElementById("circleClip");

  if (circleStage && circleClip) {
    let ticking = false;
    const updateCircleClip = () => {
      if (window.innerWidth <= 767) {
        circleClip.style.clipPath = "none";
        ticking = false;
        return;
      }
      const rect = circleStage.getBoundingClientRect();
      const stageHeight = circleStage.offsetHeight - window.innerHeight;
      if (stageHeight <= 0) {
        circleClip.style.clipPath = "circle(100% at 50% 50%)";
        ticking = false;
        return;
      }
      const progress = Math.min(1, Math.max(0, -rect.top / stageHeight));
      const radius = 22 + progress * 82; // 22% -> 104%
      circleClip.style.clipPath = `circle(${radius.toFixed(2)}% at 50% 50%)`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateCircleClip);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateCircleClip();
  }

  // 4. Services Horizontal Slider Controls
  const trackOuter = document.getElementById("servicesTrackOuter");
  const slidePrev = document.getElementById("slidePrev");
  const slideNext = document.getElementById("slideNext");

  if (trackOuter) {
    const getStep = () => {
      const card = trackOuter.querySelector(".productslider-box");
      return card ? card.offsetWidth + 24 : 460;
    };
    slidePrev?.addEventListener("click", () => {
      trackOuter.scrollBy({ left: -getStep(), behavior: "smooth" });
    });
    slideNext?.addEventListener("click", () => {
      trackOuter.scrollBy({ left: getStep(), behavior: "smooth" });
    });
  }

  // 5. Industries Split Tab Switcher
  const tabBtns = document.querySelectorAll(".industry-tab-btn");
  const tabPanes = document.querySelectorAll(".industry-pane");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanes.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add("active");
    });
  });

  // 6. Insights Tabs Switcher
  const insightBtns = document.querySelectorAll(".insight-tab-btn");
  const insightPanels = document.querySelectorAll(".insight-panel");

  insightBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-insight");
      insightBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      insightPanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const target = document.getElementById(`insight-${key}`);
      if (target) target.classList.add("active");
    });
  });

  // 7. Reveal On Scroll + Animated KPI Counters
  const animateCounter = (el) => {
    const rawTarget = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const isFloat = !Number.isInteger(rawTarget);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = rawTarget * eased;
      el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll("[data-count]").forEach((counter) => {
            if (!counter.dataset.animated) {
              counter.dataset.animated = "1";
              animateCounter(counter);
            }
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 8. Inquiry Modal Popup
  const modal = document.getElementById("inquiryModal");
  const closeModalBtn = document.getElementById("closeModal");
  const serviceField = document.getElementById("modalServiceField");

  const openModal = (serviceName = "") => {
    if (serviceField) serviceField.value = serviceName;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-inquiry]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.getAttribute("data-service") || "");
    });
  });

  closeModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  // 9. Client-side Form Handling (Footer & Modal)
  const bindForm = (formId, feedbackId, onSuccess) => {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("[name='name']")?.value.trim();
      const email = form.querySelector("[name='email']")?.value.trim();

      if (!name || !email || !email.includes("@")) {
        feedback.className = "form-feedback success";
        feedback.style.borderColor = "#f39110";
        feedback.textContent = "Please enter your name and a valid work email address.";
        return;
      }

      feedback.className = "form-feedback success";
      feedback.textContent = `Thank you, ${name}! Our AR Marketting Company strategy team will reach out to ${email} shortly.`;
      form.reset();
      if (onSuccess) setTimeout(onSuccess, 1800);
    });
  };

  bindForm("footerContactForm", "footerFormFeedback");
  bindForm("modalInquiryForm", "modalFormFeedback", closeModal);
});

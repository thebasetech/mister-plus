(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.body.classList.add("is-ready");

  /* Sticky topbar */
  const topbar = document.querySelector(".topbar");
  const onScroll = () => {
    if (!topbar) return;
    topbar.classList.toggle("is-solid", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Scroll reveal */
  const reveals = document.querySelectorAll("[data-reveal]");
  if (reduced) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* Animated counters */
  const counters = document.querySelectorAll("[data-count]");
  const formatNum = (n) => n.toLocaleString("ar-EG");

  const animateCount = (el) => {
    const target = Number(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = Math.min(1800, 600 + target * 2);
    const start = performance.now();

    if (reduced) {
      el.textContent = formatNum(target) + suffix;
      return;
    }

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(target * eased);
      el.textContent = formatNum(value) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          cio.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* Light parallax on hero image */
  const heroImg = document.querySelector(".hero__img");
  if (heroImg && !reduced) {
    window.addEventListener(
      "scroll",
      () => {
        const y = Math.min(window.scrollY, 600);
        heroImg.style.transform = `scale(1.02) translate3d(0, ${y * 0.12}px, 0)`;
      },
      { passive: true }
    );
  }

  /* ROI calculator */
  const students = document.getElementById("roi-students");
  const fee = document.getElementById("roi-fee");
  const studentsOut = document.getElementById("roi-students-out");
  const feeOut = document.getElementById("roi-fee-out");
  const revenue = document.getElementById("roi-revenue");
  const pct = document.getElementById("roi-pct");
  const PRO_PRICE = 1499;

  const updateRoi = () => {
    if (!students || !fee) return;
    const s = Number(students.value);
    const f = Number(fee.value);
    const rev = s * f;
    if (studentsOut) studentsOut.textContent = formatNum(s);
    if (feeOut) feeOut.textContent = formatNum(f);
    if (revenue) revenue.textContent = formatNum(rev);
    if (pct) {
      const p = rev > 0 ? Math.max(1, Math.round((PRO_PRICE / rev) * 100)) : 0;
      pct.textContent = formatNum(p);
    }
  };

  students?.addEventListener("input", updateRoi);
  fee?.addEventListener("input", updateRoi);
  updateRoi();
})();

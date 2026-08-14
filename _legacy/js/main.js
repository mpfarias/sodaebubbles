(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    header.querySelectorAll(".nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bubblesRoot = document.getElementById("bubbles");

  if (bubblesRoot && !reducedMotion) {
    const colors = ["#00E5FF", "#FF2095", "#FFD600", "#39FF14", "#A855F7"];
    for (let i = 0; i < 18; i += 1) {
      const b = document.createElement("span");
      b.className = "bubble";
      const size = 8 + Math.random() * 22;
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      b.style.left = `${Math.random() * 100}%`;
      b.style.animationDuration = `${10 + Math.random() * 16}s`;
      b.style.animationDelay = `${-Math.random() * 18}s`;
      b.style.borderColor = colors[i % colors.length];
      bubblesRoot.appendChild(b);
    }
  }

  const revealTargets = document.querySelectorAll(
    ".features, .menu-block, .experience__copy, .experience__media, .cta__panel"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if (!reducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
})();

export const initIntersectionAnimations = (scope = document) => {
  const targets = scope.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((node) => node.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((node) => observer.observe(node));
};

export const pageTransition = (overlay) => {
  if (!overlay) return;
  overlay.classList.add("is-active");
  window.setTimeout(() => overlay.classList.remove("is-active"), 420);
};

export const runAmbientGradient = (root = document.documentElement) => {
  let rafId;
  const tick = (time) => {
    const angle = (time / 40) % 360;
    root.style.setProperty("--accent-rotation", `${angle}deg`);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(rafId);
};

export const enableCardTilt = (cards) => {
  cards.forEach((card) => {
    let raf;
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `rotateX(${(-y).toFixed(2)}deg) rotateY(${x.toFixed(2)}deg) translateZ(0) scale(1.02)`;
      });
    });

    card.addEventListener("mouseleave", () => {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = "";
    });
  });
};

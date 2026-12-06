(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Footer year ----
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- Typing effect ----
  const phrases = [
    "Aspiring Cybersecurity Professional",
    "Ethical Hacking Learner",
    "Python Developer",
    "IoT Security Enthusiast",
  ];
  const typed = document.getElementById("typed");
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const word = phrases[pi];
    typed.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; return setTimeout(type, 70); }
    if (!deleting) { deleting = true; return setTimeout(type, 1500); }
    if (ci > 0) { ci--; return setTimeout(type, 35); }
    deleting = false;
    pi = (pi + 1) % phrases.length;
    setTimeout(type, 350);
  }
  if (reduceMotion) typed.textContent = phrases[0]; else type();

  // ---- Nav: scrolled state, progress bar, mobile menu ----
  const nav = document.getElementById("nav");
  const progress = document.getElementById("progress");
  const menuBtn = document.getElementById("menuBtn");
  const links = document.getElementById("links");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // ---- Reveal on scroll ----
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---- Project card spotlight ----
  document.querySelectorAll(".project").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  // ---- Background: drifting node network (cyber / IoT feel) ----
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");
  let w, h, nodes = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 20000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25 * dpr,
      vy: (Math.random() - 0.5) * 0.25 * dpr,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const maxD = 150 * dpr;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.6 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,229,160,.7)";
      ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxD) {
          ctx.strokeStyle = `rgba(61,169,252,${(1 - d / maxD) * 0.25})`;
          ctx.lineWidth = dpr * 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  if (!reduceMotion) frame();
})();

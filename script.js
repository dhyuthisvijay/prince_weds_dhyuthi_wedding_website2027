// Wedding date: 9 May 2027. The countdown uses the visitor's local timezone.
const weddingDate = new Date(2027, 4, 9, 11, 50, 0);

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate.getTime() - now.getTime();
  const values = diff <= 0
    ? [0, 0, 0, 0]
    : [
        Math.floor(diff / 86400000),
        Math.floor((diff % 86400000) / 3600000),
        Math.floor((diff % 3600000) / 60000),
        Math.floor((diff % 60000) / 1000)
      ];
  const ids = ["days", "hours", "minutes", "seconds"];
  ids.forEach((id, i) => {
    const node = document.getElementById(id);
    if (node) node.textContent = String(values[i]).padStart(i === 0 ? 3 : 2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Gentle 3D tilt on pointer devices
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 7}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
}

// Floating petals
const petalLayer = document.querySelector(".petal-layer");
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "♡";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 12}px`;
  petal.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
  petal.style.animationDuration = `${8 + Math.random() * 8}s`;
  petalLayer.appendChild(petal);
  setTimeout(() => petal.remove(), 17000);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(createPetal, 1300);
}

// Back-to-top control
const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 550);
}, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// RSVP demo: opens the visitor's email application with a prefilled message.
// Connect this form to Formspree, Netlify Forms, or your own backend for live submissions.
document.getElementById("rsvp-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const guests = data.get("guests");
  const attendance = data.get("attendance");
  const subject = encodeURIComponent("Wedding RSVP – 9 May 2027");
  const body = encodeURIComponent(
    `Hello,\n\nRSVP for the wedding on 9 May 2027:\nName: ${name}\nGuests: ${guests}\nResponse: ${attendance}\n\nWith regards.`
  );
  document.getElementById("form-message").textContent = "Opening your email app to send your RSVP…";
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});

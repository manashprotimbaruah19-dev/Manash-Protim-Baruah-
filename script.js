// Update this number to your WhatsApp number (country code + number, no + or spaces)
const YOUR_WHATSAPP_NUMBER = "916913418509";

document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal observer
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
revealEls.forEach((el) => observer.observe(el));

// Scroll progress, portrait fade, and active section highlight
const progressBar = document.getElementById("scrollProgress");
const backdrop = document.getElementById("sceneBackdrop");
const navLinks = document.querySelectorAll(".nav-destination");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

  if (progressBar) {
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  if (backdrop) {
    const fade = Math.max(0, 1 - scrollTop / (window.innerHeight * 0.85));
    backdrop.style.opacity = fade.toFixed(3);
  }

  let activeId = "";
  const probe = scrollTop + 180;
  sections.forEach((sec) => {
    if (probe >= sec.offsetTop) {
      activeId = sec.id;
    }
  });
  navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${activeId}`;
    link.classList.toggle("is-active", matches);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile navigation drawer
const menuToggle = document.getElementById("menuToggle");
const navDrawer = document.getElementById("navLinks");
if (menuToggle && navDrawer) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navDrawer.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navDrawer.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Interactive Patient Conversion Loop Explorer
const STAGE_DATA = {
  discover: {
    counter: "01 / 03",
    core: "SEARCH",
    axis: "STAGE 01 // MAPS DISCOVERY",
    title: "Capture local Maps intent in 1.2s.",
    body: "Patients searching “dentist near me” tap your link on mobile. Instant static loading ensures zero bounce before they see your clinic."
  },
  trust: {
    counter: "02 / 03",
    core: "CREDIBILITY",
    axis: "STAGE 02 // CLINICAL TRUST",
    title: "Earn trust in the first five seconds.",
    body: "Clean typography, real doctor profiles, sterilization highlights, and clear treatment cards reassure anxious patients immediately."
  },
  book: {
    counter: "03 / 03",
    core: "WHATSAPP",
    axis: "STAGE 03 // DIRECT BOOKING",
    title: "Turn clicks into booked chairs.",
    body: "Thumb-friendly Call and pre-filled WhatsApp buttons route patient inquiries directly to your front desk—no forms lost in spam."
  }
};

const stageButtons = document.querySelectorAll(".signal-options button[data-stage]");
const signalStage = document.getElementById("signalStage");
const signalCounter = document.getElementById("signalCounter");
const signalCoreLabel = document.getElementById("signalCoreLabel");
const signalAxisLabel = document.getElementById("signalAxisLabel");
const signalStoryTitle = document.getElementById("signalStoryTitle");
const signalStoryBody = document.getElementById("signalStoryBody");

stageButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-stage");
    const data = STAGE_DATA[key];
    if (!data) return;

    stageButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    if (signalStage) signalStage.setAttribute("data-mode", key);
    if (signalCounter) signalCounter.textContent = data.counter;
    if (signalCoreLabel) signalCoreLabel.textContent = data.core;
    if (signalAxisLabel) signalAxisLabel.textContent = data.axis;
    if (signalStoryTitle) signalStoryTitle.textContent = data.title;
    if (signalStoryBody) signalStoryBody.textContent = data.body;
  });
});

// Capabilities Accordion
const accButtons = document.querySelectorAll(".expertise-item button");
accButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".expertise-item");
    const bodyId = btn.getAttribute("aria-controls");
    const body = bodyId ? document.getElementById(bodyId) : null;
    const isExpanded = btn.getAttribute("aria-expanded") === "true";

    accButtons.forEach((otherBtn) => {
      const otherItem = otherBtn.closest(".expertise-item");
      const otherBody = document.getElementById(otherBtn.getAttribute("aria-controls"));
      const otherIcon = otherBtn.querySelector(".acc-icon");
      otherBtn.setAttribute("aria-expanded", "false");
      if (otherItem) otherItem.classList.remove("expanded");
      if (otherBody) otherBody.hidden = true;
      if (otherIcon) otherIcon.textContent = "+";
    });

    if (!isExpanded) {
      btn.setAttribute("aria-expanded", "true");
      if (item) item.classList.add("expanded");
      if (body) body.hidden = false;
      const icon = btn.querySelector(".acc-icon");
      if (icon) icon.textContent = "−";
    }
  });
});

// Prefilled WhatsApp inquiry form
function sendWhatsAppLead(event) {
  event.preventDefault();
  const form = event.target;
  const name = (form.name.value || "").trim();
  const clinic = (form.clinic.value || "").trim();
  const phone = (form.phone.value || "").trim();

  if (!name || !clinic || !phone) return false;

  const text = encodeURIComponent(
    `Hi, I'm ${name} from ${clinic}. I saw your dental clinic portfolio and would like a preview for my clinic. My number: ${phone}`
  );
  window.open(`https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${text}`, "_blank");

  const successEl = document.getElementById("formSuccess");
  if (successEl) successEl.hidden = false;
  form.reset();
  return false;
}
window.sendWhatsAppLead = sendWhatsAppLead;

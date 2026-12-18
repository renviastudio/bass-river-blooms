const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");
const openIcon = menuBtn.querySelector("[data-icon='open']");
const closeIcon = menuBtn.querySelector("[data-icon='close']");

function setMenu(open) {
  menu.classList.toggle("hidden", !open);
  menuBtn.setAttribute("aria-expanded", String(open));
  openIcon.classList.toggle("hidden", open);
  closeIcon.classList.toggle("hidden", !open);
}

menuBtn.addEventListener("click", () => {
  setMenu(menu.classList.contains("hidden"));
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }
});

const knowBtn = document.getElementById("know-btn");
const knowForm = document.getElementById("know-form");

knowBtn.addEventListener("click", () => {
  if (!knowForm.isConnected) return;
  const open = knowForm.hasAttribute("hidden");
  knowForm.hidden = !open;
  knowForm.classList.toggle("hidden", !open);
  knowBtn.setAttribute("aria-expanded", String(open));
  if (open) knowForm.querySelector("input").focus();
});

knowForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = knowForm.querySelector("input");
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  knowBtn.setAttribute("aria-expanded", "false");
  knowForm.outerHTML = '<p class="mt-4 max-w-xs font-script text-3xl text-[#f6e7c1]" role="status">You\'re on the list. We\'ll send Dolly\'s next stop.</p>';
});

document.querySelectorAll("[data-intent]").forEach((link) => {
  link.addEventListener("click", () => {
    const plan = document.getElementById("plan");
    if (plan) plan.value = link.dataset.intent;
  });
});

const contactForm = document.getElementById("contact-form");
const contactError = document.getElementById("contact-error");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const valid = name.value.trim() && email.checkValidity() && message.value.trim();
  contactError.classList.toggle("hidden", valid);
  if (!valid) {
    contactForm.reportValidity();
    return;
  }
  contactForm.classList.add("hidden");
  document.getElementById("contact-thanks").classList.remove("hidden");
});

const dialog = document.getElementById("lightbox");
const lightImg = document.getElementById("lightbox-img");
const lightCap = document.getElementById("lightbox-cap");

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    lightImg.src = button.dataset.gallery;
    lightImg.alt = button.dataset.alt || "";
    lightCap.textContent = button.dataset.alt || "";
    dialog.showModal();
  });
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

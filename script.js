/* Config first. Change these and you're done. */
const CONFIG = {
  businessName: "High Desert Auto Spa",
  phone: "5555555555",             // digits only
  email: "hello@highdesertautospa.com",
  serviceArea: "High Desert and surrounding neighborhoods",
  bookingEmbedUrl: "",              // paste your Calendly scheduling page URL
  calendlyUrl: "",                 // same as bookingEmbedUrl, used for buttons, example: "https://calendly.com/yourname/auto-detailing"
  galleryImages: [
    // Put your filenames from /assets/gallery here, example:
    // "before-after-1.jpg",
    // "before-after-2.jpg",
  ],
};

/* Optional, no-code setup via setup.html (localStorage overrides) */
try {
  const lsPhone = localStorage.getItem("hd_phone");
  const lsEmail = localStorage.getItem("hd_email");
  const lsArea = localStorage.getItem("hd_area");
  const lsCal = localStorage.getItem("hd_calendly");
  const lsCrisp = localStorage.getItem("hd_crisp_id");

  if (lsPhone) CONFIG.phone = String(lsPhone).replace(/\D/g, "");
  if (lsEmail) CONFIG.email = String(lsEmail).trim();
  if (lsArea) CONFIG.serviceArea = String(lsArea).trim();
  if (lsCal) {
    CONFIG.bookingEmbedUrl = String(lsCal).trim();
    CONFIG.calendlyUrl = String(lsCal).trim();
  }
  if (lsCrisp) CONFIG.crispWebsiteId = String(lsCrisp).trim();
} catch (e) {}


/* Helpers */
const formatPhone = (digits) => {
  const d = (digits || "").replace(/\D/g, "");
  if (d.length !== 10) return digits;
  return `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`;
};

const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
};

const setHref = (id, href) => {
  const el = document.getElementById(id);
  if (el) el.setAttribute("href", href);
};

/* Nav toggle */
const navBtn = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");
if (navBtn && navLinks) {
  navBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navLinks.classList.remove("open");
  });
}

/* Wire up contact */
const phonePretty = formatPhone(CONFIG.phone);
setText("phoneLink", phonePretty);
setText("textLink", phonePretty);
setText("emailLink", CONFIG.email);
setHref("phoneLink", `tel:+1${CONFIG.phone}`);
setHref("textLink", `sms:+1${CONFIG.phone}`);
setHref("emailLink", `mailto:${CONFIG.email}`);

setText("serviceArea", CONFIG.serviceArea);
setText("faqArea", CONFIG.serviceArea);

document.querySelectorAll("[data-action='call']").forEach(a => a.setAttribute("href", `tel:+1${CONFIG.phone}`));
document.querySelectorAll("[data-action='text']").forEach(a => a.setAttribute("href", `sms:+1${CONFIG.phone}`));
document.querySelectorAll("[data-action='email']").forEach(a => a.setAttribute("href", `mailto:${CONFIG.email}`));

/* Booking embed */
const embed = document.getElementById("bookingEmbed");
if (embed && CONFIG.bookingEmbedUrl) {
  embed.innerHTML = `<iframe title="Booking calendar" loading="lazy" src="${CONFIG.bookingEmbedUrl}"></iframe>`;
}

/* Gallery */
const gallery = document.getElementById("gallery");
if (gallery && CONFIG.galleryImages.length) {
  gallery.innerHTML = "";
  CONFIG.galleryImages.forEach((file) => {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = "Detailing result photo";
    img.src = `assets/gallery/${file}`;
    gallery.appendChild(img);
  });
}

/* Footer year */
setText("year", String(new Date().getFullYear()));


/* Calendly buttons */
const calendly = CONFIG.calendlyUrl || CONFIG.bookingEmbedUrl;
const openCalendly = (e) => {
  if (e) e.preventDefault();
  if (!calendly) {
    alert("Add your Calendly link in script.js (CONFIG.bookingEmbedUrl or CONFIG.calendlyUrl).");
    return;
  }
  window.open(calendly, "_blank", "noopener,noreferrer");
};

document.querySelectorAll("[data-action='calendly']").forEach(a => {
  a.setAttribute("href", calendly || "#");
  a.addEventListener("click", openCalendly);
});

/* If a Calendly link exists, make the floating button go straight there */
const floating = document.getElementById("floatingBook");
if (floating && calendly) {
  floating.setAttribute("href", calendly);
  floating.addEventListener("click", openCalendly);
}

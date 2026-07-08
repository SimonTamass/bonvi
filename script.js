const yearNode = document.querySelector("[data-year]");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const header = document.querySelector("[data-header]");
const backToTop = document.querySelector("[data-back-to-top]");
const toast = document.querySelector("[data-toast]");

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  if (backToTop) {
    backToTop.classList.toggle("is-visible", window.scrollY > 520);
  }
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let toastTimer;
const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
};

const fallbackCopy = (value) => {
  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.left = "-9999px";
  document.body.append(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  return copied;
};

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy") || "";
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      } else {
        fallbackCopy(value);
      }
      showToast("Copiat în clipboard");
    } catch {
      if (fallbackCopy(value)) {
        showToast("Copiat în clipboard");
      } else {
        showToast("Nu am putut copia automat");
      }
    }
  });
});

const quoteForm = document.querySelector("[data-quote-form]");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const product = String(formData.get("product") || "").trim();
    const quantity = String(formData.get("quantity") || "").trim();
    const deadline = String(formData.get("deadline") || "").trim();
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const status = quoteForm.querySelector("[data-form-status]");

    if (!product || (!name && !phone)) {
      if (status) {
        status.textContent = "Alege produsul și completează un nume sau telefon.";
      }
      return;
    }

    const lines = [
      "Bună ziua,",
      "",
      "Aș dori o ofertă Bonvi Impex pentru:",
      `Produs: ${product}`,
      quantity ? `Cantitate estimată: ${quantity}` : "",
      deadline ? `Termen: ${deadline}` : "",
      name ? `Nume / firmă: ${name}` : "",
      phone ? `Telefon: ${phone}` : "",
      message ? "" : "",
      message ? `Detalii: ${message}` : "",
      "",
      "Mulțumesc."
    ].filter(Boolean);

    const subject = `Cerere ofertă Bonvi - ${product}`;
    const mailto = `mailto:office@bonvi.ro?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;

    if (status) {
      status.textContent = "Se deschide aplicația de email cu cererea completată.";
    }
    window.location.href = mailto;
  });
}

const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0.12, 0.3, 0.55]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

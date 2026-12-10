/* Touiza Solidaire : réglages communs à toutes les pages.
   À COMPLÉTER : liens et coordonnées. Laisser "" tant que ce n'est pas prêt. */
window.TOUIZA = (() => {
const CONFIG = {
  don: "",          // lien de la page HelloAsso
  whatsapp: "",     // lien d'invitation du canal WhatsApp
  email: "contact@touizasolidaire.fr", // adresse e-mail de l'association
  tel: "",          // numéro de téléphone
  instagram: "https://www.instagram.com/touiza_solidaire/", // lien du compte Instagram
  tiktok: "https://www.tiktok.com/@touizasolidaire",
  youtube: "https://www.youtube.com/@TouizaSolidaire",
  whatsappVente: "", // numéro WhatsApp pour les achats, sans + ni espaces : 33612345678
  leboncoin: "",    // lien de la page Leboncoin de l'association
  rna: "en cours d'attribution",
  siege: "Vaulx-en-Velin",
  directeur: "Y. HAMANI, président de l'association",
  hebergeur: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis"
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eur = n => n.toLocaleString("fr-FR", {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2}) + " €";

/* menu mobile */
const hd = $("header"), mb = $("#menu");
if (hd && mb) {
  mb.addEventListener("click", () => { const o = hd.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => { hd.classList.remove("open"); mb.setAttribute("aria-expanded", false); }));
}

/* coordonnées et liens */
const wa = $("#wa");
if (wa) {
  if (CONFIG.whatsapp) wa.href = CONFIG.whatsapp;
  else { wa.textContent = "Canal WhatsApp : prochainement"; wa.setAttribute("aria-disabled", "true"); wa.addEventListener("click", e => e.preventDefault()); }
}
const co = [];
if (CONFIG.email) co.push(`<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
if (CONFIG.tel) co.push(`<a href="tel:${esc(CONFIG.tel.replace(/\s/g, ""))}">${esc(CONFIG.tel)}</a>`);
if (CONFIG.instagram) co.push(`<a href="${esc(CONFIG.instagram)}" rel="me">Instagram</a>`);
if (CONFIG.tiktok) co.push(`<a href="${esc(CONFIG.tiktok)}" rel="me">TikTok</a>`);
if (CONFIG.youtube) co.push(`<a href="${esc(CONFIG.youtube)}" rel="me">YouTube</a>`);
document.querySelectorAll("#coord, .coord").forEach(el => el.innerHTML = co.length ? co.join("") : "<span>Coordonnées disponibles prochainement.</span>");
document.querySelectorAll("[data-mail]").forEach(a => { if (CONFIG.email) a.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(a.dataset.mail)}`; });
const legal = $("#legal");
if (legal) legal.innerHTML = [
  `Éditeur : association Touiza Solidaire, loi 1901, siège à ${esc(CONFIG.siege)}. RNA : ${esc(CONFIG.rna)}.`,
  `Directeur de la publication : ${esc(CONFIG.directeur)}.`,
  `Hébergement : ${esc(CONFIG.hebergeur)}.`,
  "Ce site n'utilise aucun cookie et ne collecte aucune donnée personnelle."
].map(t => `<p>${t}</p>`).join("");
const yr = $("#yr");
if (yr) yr.textContent = new Date().getFullYear();

/* date du jour dans la ligne de tête du journal */
const td = $("#today");
if (td) { const s = new Date().toLocaleDateString("fr-FR", {weekday: "long", day: "numeric", month: "long", year: "numeric"}); td.textContent = s.charAt(0).toUpperCase() + s.slice(1); }
/* animations : filets qui se tracent, photos qui se dévoilent, chiffres qui défilent */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const compte = b => {
    const m = b.textContent.match(/^(\d+)(.*)$/s);
    if (!m || +m[1] === 0) return;
    const fin = +m[1], suite = m[2], t0 = performance.now(), d = 1100;
    const pas = t => { const k = Math.min(1, (t - t0) / d); b.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))) + suite; if (k < 1) requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("vu"); io.unobserve(e.target);
    if (e.target.matches(".num b")) compte(e.target);
  }), {rootMargin: "0px 0px -10% 0px", threshold: .15});
  document.querySelectorAll(".band .label, .ph, .photo-band img, .num b, .steps, .cards, .breves, .faq, .items").forEach(el => io.observe(el));
  document.documentElement.classList.add("anim");
}
/* barre compacte une fois la une dépassée */
if (hd) {
  const compact = () => hd.classList.toggle("scrolled", scrollY > 140);
  addEventListener("scroll", compact, {passive: true}); compact();
}
return {CONFIG, $, esc, eur};
})();

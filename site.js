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

/* animations : apparition au défilement, compteurs, ombre de l'en-tête */
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (hd) {
  const ombre = () => hd.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", ombre, {passive: true}); ombre();
}
if (!calme && "IntersectionObserver" in window) {
  const els = document.querySelectorAll("main .band .label, main .band h2, main .band .lead, .step, .card, .box, .gold, .num, .path, .faq, .item, .pane, .mark, .split > div, .photo-band figure, .ph");
  const compte = b => {
    const m = b.textContent.match(/^(\d+)(.*)$/s);
    if (!m || +m[1] === 0) return;
    const fin = +m[1], suite = m[2], t0 = performance.now(), d = 1200;
    const pas = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(fin * e) + suite; if (k < 1) requestAnimationFrame(pas); };
    b.textContent = "0" + suite; requestAnimationFrame(pas);
    setTimeout(() => { b.textContent = fin + suite; }, d + 150);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; t.classList.add("in"); io.unobserve(t);
    setTimeout(() => { t.classList.remove("reveal", "in"); t.style.transitionDelay = ""; }, 900 + (parseInt(t.style.transitionDelay) || 0));
    const b = t.matches(".num") && t.querySelector("b"); if (b) compte(b);
  }), {rootMargin: "0px 0px -8% 0px", threshold: .12});
  els.forEach(el => {
    if (el.closest(".hero")) return;
    const meme = c => c.tagName === el.tagName && c.className === el.className;
    const i = Math.max(0, [...el.parentElement.children].filter(meme).indexOf(el));
    el.classList.add("reveal"); el.style.transitionDelay = Math.min(i, 5) * 90 + "ms";
    io.observe(el);
  });
  document.documentElement.classList.add("anim");
}
return {CONFIG, $, esc, eur};
})();

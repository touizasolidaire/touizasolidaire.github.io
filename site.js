/* Touiza Solidaire : réglages communs à toutes les pages.
   À COMPLÉTER : liens et coordonnées. Laisser "" tant que ce n'est pas prêt. */
window.TOUIZA = (() => {
const CONFIG = {
  don: "",          // lien de la page HelloAsso
  whatsapp: "",     // lien d'invitation du canal WhatsApp
  email: "contact@touizasolidaire.fr", // adresse e-mail de l'association
  tel: "",          // numéro de téléphone
  instagram: "",    // lien du compte Instagram
  whatsappVente: "", // numéro WhatsApp pour les achats, sans + ni espaces : 33612345678
  leboncoin: "",    // lien de la page Leboncoin de l'association
  rna: "en cours d'attribution",
  siege: "Vaulx-en-Velin",
  directeur: "Yamine HAMANI, président de l'association",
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
if (CONFIG.instagram) co.push(`<a href="${esc(CONFIG.instagram)}">Instagram</a>`);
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
return {CONFIG, $, esc, eur};
})();

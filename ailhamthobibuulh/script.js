/* ===== PENGATURAN UTAMA: edit di sini, berlaku di semua halaman ===== */
const SITE = {
  name: "Alif Ilham Thobibul Hatif",
  brand: "&lt;/&gt; Ibuul",
  year: new Date().getFullYear(),
  pages: [
    ["Home", "index.html"], 
    ["Certificates", "certificates.html"],
    ["About", "about.html"],
    ["Contacts", "contacts.html"]
  ],
  // Sertifikat: taruh file di folder certificates/ bernama certificate-01.jpg, certificate-02.jpg, dst.
  certificates: { count: 0, folder: "certificates/", prefix: "certificate-", ext: ".jpg" }
};

/* ----- Navbar & footer otomatis ----- */
const current = location.pathname.split("/").pop() || "index.html";
const links = SITE.pages
  .map(([t, h]) => `<a href="${h}" class="${h === current ? "active" : ""}">${t}</a>`)
  .join("");
document.body.insertAdjacentHTML("afterbegin",
  `<header class="nav"><div class="nav-in">
     <a class="brand" href="index.html">${SITE.name}</a>
     <button class="burger" aria-label="Menu">☰</button>
     <nav class="links">${links}</nav>
   </div></header>`);
document.body.insertAdjacentHTML("beforeend",
  `<footer>${SITE.brand} · ${SITE.year}</footer>
   <div class="lightbox"><button aria-label="Tutup">×</button><img alt=""></div>`);
document.querySelector(".burger").onclick = () =>
  document.querySelector(".links").classList.toggle("open");

/* ----- Grid sertifikat ----- */
const grid = document.getElementById("cert-grid");
if (grid) {
  const c = SITE.certificates;
  let html = "";
  for (let i = 1; i <= c.count; i++) {
    const n = String(i).padStart(2, "0");
    html += `<div class="card cert"><img loading="lazy" src="${c.folder}${c.prefix}${n}${c.ext}" alt="Sertifikat ${n}">
             <div class="pad"><p>Certificate ${n}</p></div></div>`;
  }
  grid.innerHTML = html;
  const cnt = document.getElementById("cert-count");
  if (cnt) cnt.textContent = c.count + " Certificates";
}

/* ----- Lightbox: klik gambar sertifikat untuk memperbesar ----- */
const lb = document.querySelector(".lightbox");
document.addEventListener("click", e => {
  const img = e.target.closest(".cert img");
  if (img) { lb.querySelector("img").src = img.src; lb.classList.add("open"); }
  else if (lb.classList.contains("open")) lb.classList.remove("open");
});

/* ----- Gambar yang belum ada diganti placeholder ----- */
document.querySelectorAll("img").forEach(im =>
  im.addEventListener("error", () => { if (!im.src.includes("placeholder")) im.src = "images/placeholder.svg"; }));
document.addEventListener("error", e => {
  const im = e.target;
  if (im.tagName === "IMG" && !im.src.includes("placeholder")) im.src = "images/placeholder.svg";
}, true);
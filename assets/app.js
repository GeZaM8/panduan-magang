// Daftar bab: satu-satunya tempat yang perlu diedit untuk menambah/mengubah navigasi.
const CHAPTERS = [
  { file: "01-persiapan.html", title: "Persiapan & Alur Kerja" },
  { file: "02-fondasi.html", title: "Fondasi: HTML, CSS, JS, TypeScript" },
  { file: "03-react.html", title: "React, Next.js & Vite" },
  { file: "04-styling.html", title: "Styling & Figma" },
  { file: "05-state-data.html", title: "State & Data (TanStack Query, Zustand)" },
  { file: "06-praktik.html", title: "Praktik & Proyek Mini" },
  { file: "07-referensi.html", title: "Referensi & Glosarium" },
];

(function () {
  const root = document.currentScript.dataset.root || ".";
  const current = location.pathname.split("/").pop();

  // Sidebar
  const nav = document.getElementById("sidebar");
  if (nav) {
    nav.innerHTML =
      `<a class="brand" href="${root}/index.html">Panduan Magang Frontend</a><ol>` +
      CHAPTERS.map(
        (c) =>
          `<li><a href="${root}/bab/${c.file}"${c.file === current ? ' class="active"' : ""}>${c.title}</a></li>`
      ).join("") +
      "</ol>";
  }

  // Link eksternal dibuka di tab baru
  document.querySelectorAll('main a[href^="http"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  // Tombol copy di setiap blok kode
  document.querySelectorAll("pre").forEach((pre) => {
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(pre.querySelector("code")?.innerText ?? pre.innerText);
      btn.textContent = "Tersalin!";
      setTimeout(() => (btn.textContent = "Copy"), 1500);
    });
    pre.appendChild(btn);
  });

  // Tombol sebelumnya / berikutnya
  const idx = CHAPTERS.findIndex((c) => c.file === current);
  const pager = document.getElementById("pager");
  if (pager && idx !== -1) {
    const prev = CHAPTERS[idx - 1];
    const next = CHAPTERS[idx + 1];
    pager.innerHTML =
      (prev ? `<a href="${root}/bab/${prev.file}">← ${prev.title}</a>` : "<span></span>") +
      (next ? `<a href="${root}/bab/${next.file}">${next.title} →</a>` : "<span></span>");
  }
})();

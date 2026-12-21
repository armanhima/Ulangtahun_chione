const THEMES = {
  primordium: {
    eyebrow: "AGENCY HUB • DRAFT REVIEW",
    title: "Primordium Project",
    desc: "Satu hub untuk jadwal stream, tautan resmi, dan katalog merch talent serta rilisan agensi sebelum migrasi ke Laravel."
  },
  sol: {
    eyebrow: "TALENT 01 • @SolBitna",
    title: "Sol Bitna",
    desc: "Aksen hangat untuk preview jadwal stream, rilisan solo, voice pack, dan drop merch edisi khusus."
  },
  chione: {
    eyebrow: "TALENT 02 • BIRTHDAY EDITION",
    title: "Chione Cattalea",
    desc: "Nuansa dingin & elegan untuk preview jadwal stream, tautan resmi, dan katalog merch sebelum nanti dikembangkan ke Laravel."
  }
};

const SCHEDULES = [
  {
    day: "SENIN • 19:30 WIB",
    owner: "Chione Cattalea",
    title: "Birthday Chill Talk & QnA",
    category: "Special Stream",
    url: "https://www.youtube.com/@ChioneCattalea"
  },
  {
    day: "RABU • 20:00 WIB",
    owner: "Sol Bitna",
    title: "Acoustic Night & Casual Chat",
    category: "Music & Chat",
    url: "https://www.youtube.com/@SolBitna"
  },
  {
    day: "JUMAT • 20:00 WIB",
    owner: "Chione Cattalea",
    title: "Action RPG / Exploration Run",
    category: "Gaming",
    url: "https://www.youtube.com/@ChioneCattalea"
  }
];

const MERCH = [
  {
    drop: "DROP-01",
    owner: "Agency Roster",
    title: "Primordium Debut Keychain Set",
    status: "PREVIEW",
    price: "Rp -- (Placeholder)",
    credit: "Art: TBD • Packaging: TBD",
    url: "#merch"
  },
  {
    drop: "SOL-01",
    owner: "Sol Bitna",
    title: "Sol Acrylic Stand + Voice Card",
    status: "DRAFT",
    price: "Rp -- (Placeholder)",
    credit: "Illustrator: TBD",
    url: "#merch"
  },
  {
    drop: "CHIONE-01",
    owner: "Chione Cattalea",
    title: "Chione Frost Foil Poster",
    status: "DRAFT",
    price: "Rp -- (Placeholder)",
    credit: "Illustrator: TBD",
    url: "#merch"
  }
];

const scheduleGrid = document.getElementById("schedule-grid");
if (scheduleGrid) {
  scheduleGrid.innerHTML = SCHEDULES.map((item) => `
    <article class="card">
      <div class="card__meta">${item.day}</div>
      <h3>${item.title}</h3>
      <p>${item.owner} • ${item.category}</p>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--small">Buka Channel</a>
    </article>
  `).join("");
}

const merchGrid = document.getElementById("merch-grid");
if (merchGrid) {
  merchGrid.innerHTML = MERCH.map((item) => `
    <article class="card merch-card">
      <div class="merch-card__top">
        <span class="tag">${item.drop}</span>
        <span class="status">${item.status}</span>
      </div>
      <div class="card__meta">${item.owner}</div>
      <h3>${item.title}</h3>
      <p class="price">${item.price}</p>
      <p class="credit">${item.credit}</p>
      <a href="${item.url}" class="btn btn--ghost btn--small">Link Store Resmi</a>
    </article>
  `).join("");
}

function applyTheme(theme) {
  const config = THEMES[theme] || THEMES.chione;
  document.documentElement.setAttribute("data-theme", theme);

  const eyebrowEl = document.getElementById("hero-eyebrow");
  const titleEl = document.getElementById("hero-title");
  const descEl = document.getElementById("hero-desc");
  const bannerEl = document.getElementById("birthday-banner");

  if (eyebrowEl) eyebrowEl.textContent = config.eyebrow;
  if (titleEl) titleEl.textContent = config.title;
  if (descEl) descEl.textContent = config.desc;
  if (bannerEl) bannerEl.classList.toggle("is-hidden", theme !== "chione");

  document.querySelectorAll(".switcher .chip").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.theme === theme);
  });
}

document.querySelectorAll("[data-theme]").forEach((el) => {
  el.addEventListener("click", () => {
    applyTheme(el.dataset.theme);
  });
});
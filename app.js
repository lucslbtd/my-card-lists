const WISHLIST_CARDS = [
  {
    id: "gengar-ex-154",
    name: "Gengar ex",
    setName: "Celebração de 30 Anos",
    setCode: "30C PT",
    number: "154/128",
    image: "assets/cards/gengar-ex-154.png",
    glow: "rgba(168, 85, 247, 0.65)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Gengar%20ex%20154%2F128"
  },
  {
    id: "sylveon-ex-153",
    name: "Sylveon ex",
    setName: "Celebração de 30 Anos",
    setCode: "30C PT",
    number: "153/128",
    image: "assets/cards/sylveon-ex-153.png",
    glow: "rgba(244, 114, 182, 0.65)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Sylveon%20ex%20153%2F128"
  },
  {
    id: "mega-darkrai-ex-116",
    name: "Mega Darkrai ex",
    setName: "Megaevolução — Escuridão Absoluta (ME05)",
    setCode: "PBL PT",
    number: "116/084",
    image: "assets/cards/mega-darkrai-ex-116.png",
    glow: "rgba(132, 204, 22, 0.45)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Mega%20Darkrai%20ex%20116%2F084"
  },
  {
    id: "mega-greninja-ex-116",
    name: "Mega Greninja ex",
    setName: "Megaevolução — Caos Ascendente (ME04)",
    setCode: "CRI PT",
    number: "116/086",
    image: "assets/cards/mega-greninja-ex-116.png",
    glow: "rgba(56, 189, 248, 0.6)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Mega%20Greninja%20ex%20116%2F086"
  },
  {
    id: "mew-ex-svp53",
    name: "Mew ex",
    setName: "Escarlate e Violeta — Promo 151",
    setCode: "SVP PT",
    number: "SVP 053",
    image: "assets/cards/mew-ex-svp53.png",
    glow: "rgba(244, 114, 182, 0.58)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mew%20ex%20(053/%E2%88%9E)&ed=SVP&num=053&srsltid=AY6E961ntbROEQ3euxVzCGqsctuySqR5k0q1M1Hf7UVMXqXHhABZ7V93"
  },
  {
    id: "mewtwo-svp52",
    name: "Mewtwo",
    setName: "Escarlate e Violeta — Promo 151",
    setCode: "SVP PT",
    number: "SVP 052",
    image: "assets/cards/mewtwo-svp52.png",
    glow: "rgba(129, 140, 248, 0.55)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mewtwo%20(052/%E2%88%9E)&ed=SVP&num=052&srsltid=AY6E962DMFBGr7uqqpuDlfwiK6fVz0QEEfU7273-rgNFZJJQtyJbXCVR"
  },
  {
    id: "clefairy-lilian-184",
    name: "Clefairy ex da Lílian",
    setName: "Escarlate e Violeta — Amigos de Jornada",
    setCode: "JTG PT",
    number: "184/159",
    image: "assets/cards/clefairy-lilian-184.png",
    glow: "rgba(74, 222, 128, 0.52)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Clefairy%20ex%20da%20Lilian%20184%2F159"
  },
  {
    id: "drowzee-210",
    name: "Drowzee",
    setName: "Escarlate e Violeta",
    setCode: "SVI PT",
    number: "210/198",
    image: "assets/cards/drowzee-210.png",
    glow: "rgba(251, 146, 60, 0.58)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Drowzee%20210%2F198"
  },
  {
    id: "moltres-rocket-229",
    name: "Moltres ex da Equipe Rocket",
    setName: "Escarlate e Violeta — Rivais Predestinados",
    setCode: "DRI PT",
    number: "229/182",
    image: "assets/cards/moltres-rocket-229.png",
    glow: "rgba(239, 68, 68, 0.62)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Moltres%20ex%20da%20Equipe%20Rocket%20229%2F182"
  },
  {
    id: "mega-latias-ex-181",
    name: "Mega Latias ex",
    setName: "Megaevolução",
    setCode: "MEG PT",
    number: "181/132",
    image: "assets/cards/mega-latias-ex-181.png",
    glow: "rgba(99, 102, 241, 0.6)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/search&card=Mega%20Latias%20ex%20181%2F132"
  }
];

const TRADE_CARDS = [
  {
    id: "gengar-classic-30c",
    name: "Gengar",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "94/102",
    image: "assets/cards/gengar-classic-30c.png",
    glow: "rgba(168, 85, 247, 0.65)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Gengar%28094%2F30%29&srsltid=AY6E961fkkbRcpbNIzsYP_hNT5s4Rluma1p_m3_HS37aPcdzNBmbcnN6"
  },
  {
    id: "pikachu-promo-107",
    name: "Pikachu ex",
    setName: "Megaevolução — Promo 30 Anos",
    setCode: "MEP PT",
    number: "MEP 107",
    image: "assets/cards/pikachu-promo-107.png",
    glow: "rgba(250, 204, 21, 0.6)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Pikachu%20ex%20(107%2F%E2%88%9E)&ed=MEP&num=107&srsltid=AY6E961ls80aVAQcScSYOqZzT2gNGsfx3PDYmZtdOdLV-ArIJpbIvxqT"
  },
  {
    id: "magikarp-classic-30c",
    name: "Magikarp",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "203/193",
    image: "assets/cards/magikarp-classic-30c.png",
    glow: "rgba(249, 115, 22, 0.58)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Magikarp%28203%2F30%29&srsltid=AY6E961lo4n2QXLshQI2msawjm2UOCKcL3xrQCO_zl-rb-fDUN9tdcgQ"
  },
  {
    id: "morpeko-ex-117",
    name: "Morpeko ex",
    setName: "Megaevolução — Escuridão Absoluta (ME05)",
    setCode: "PBL PT",
    number: "117/084",
    image: "assets/cards/morpeko-ex-117.png",
    glow: "rgba(244, 63, 94, 0.6)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Morpeko+ex%28117%2F084%29&srsltid=AU7gw4UHqeLgFjj32KvPYC9NQph-jxTOa1a6w3vBXud54gR0Es_m6aA6"
  },
  {
    id: "barganha-surge-185",
    name: "Barganha do Ten. Surge",
    setName: "Megaevolução",
    setCode: "MEG PT",
    number: "185/132",
    image: "assets/cards/barganha-surge-185.png",
    glow: "rgba(74, 222, 128, 0.55)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Lt.%20Surge%27s%20Bargain%20(185%2F132)&ed=MEG&num=185&srsltid=AfmBOorAIe7NtfvoA3xG8Gh06BWabGdsNHbnZGQg7fUhk5SjGN6gVYXp"
  },
  {
    id: "misty-classic-30c",
    name: "Misty",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "18/132",
    image: "assets/cards/misty-classic-30c.png",
    glow: "rgba(56, 189, 248, 0.55)",
    tags: [{ label: "PT-BR", className: "badge-lang" }],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Misty%20(018%2F30)&ed=30C-C&num=018&srsltid=AY6E9618vC1o2mGIqf0EM8ep8HlAaWuRO_0u01y2AJrdoduCO94UBHNe"
  }
];

const LISTS = {
  wishlist: {
    hash: "#desejadas",
    eyebrow: "Coleção Pessoal · Pokémon TCG · PT-BR",
    title: "Lista de Cartas Desejadas",
    cards: WISHLIST_CARDS
  },
  trade: {
    hash: "#venda-e-troca",
    eyebrow: "Disponíveis · Pokémon TCG · PT-BR",
    title: "Cartas para Venda e Troca",
    cards: TRADE_CARDS
  }
};

let activeListKey = window.location.hash === "#venda-e-troca" ? "trade" : "wishlist";

function updateListHeader() {
  const current = LISTS[activeListKey];
  document.getElementById("pageEyebrow").textContent = current.eyebrow;
  document.getElementById("pageTitle").textContent = current.title;
  document.getElementById("countWishlist").textContent = String(WISHLIST_CARDS.length);
  document.getElementById("countTrade").textContent = String(TRADE_CARDS.length);

  document.querySelectorAll(".list-tab").forEach((btn) => {
    const isActive = btn.dataset.list === activeListKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function setActiveList(listKey, updateHash = true) {
  if (!LISTS[listKey]) return;
  activeListKey = listKey;
  if (updateHash && window.location.hash !== LISTS[listKey].hash) {
    history.replaceState(null, "", LISTS[listKey].hash);
  }
  updateListHeader();
  renderCards();
}

function bindTiltEffect(wrapper) {
  const update = (clientX, clientY) => {
    const rect = wrapper.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const rx = (0.5 - y) * 16;
    const ry = (x - 0.5) * 18;

    wrapper.classList.remove("is-resetting");
    wrapper.classList.add("is-tilting");
    wrapper.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    wrapper.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    wrapper.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    wrapper.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    wrapper.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
    wrapper.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
  };

  const reset = () => {
    wrapper.classList.remove("is-tilting");
    wrapper.classList.add("is-resetting");
    wrapper.style.setProperty("--rx", "0deg");
    wrapper.style.setProperty("--ry", "0deg");
  };

  wrapper.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.pressure > 0) {
      update(e.clientX, e.clientY);
    }
  });
  wrapper.addEventListener("pointerleave", reset);
  wrapper.addEventListener("pointerup", reset);
  wrapper.addEventListener("pointercancel", reset);
}

function renderCards() {
  const grid = document.getElementById("cardGrid");
  const cards = LISTS[activeListKey].cards;
  grid.innerHTML = "";

  cards.forEach((card) => {
    const tile = document.createElement("article");
    tile.className = "tcg-tile";
    tile.style.setProperty("--card-glow", card.glow);

    tile.addEventListener("pointermove", (e) => {
      const rect = tile.getBoundingClientRect();
      tile.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
      tile.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
    });

    const tagsHtml = card.tags
      .map((t) => `<span class="badge ${t.className}">${t.label}</span>`)
      .join("");

    tile.innerHTML = `
      <div class="tile-top-bar">
        <span class="badge mono" style="background: rgba(255,255,255,0.06); color: var(--text-muted);">${card.setCode}</span>
      </div>

      <div class="card-stage">
        <div class="holo-card-wrapper">
          <div class="holo-card-inner">
            <img src="${card.image}" alt="${card.name} ${card.number} em português (${card.setName})" loading="lazy" />
            <div class="holo-glare" aria-hidden="true"></div>
            <div class="holo-foil" aria-hidden="true"></div>
          </div>
        </div>
      </div>

      <div class="tile-meta">
        <div class="tile-title-row">
          <h2 class="tile-title">${card.name}</h2>
          <span class="tile-number mono">${card.number}</span>
        </div>
        <p class="tile-set">${card.setName}</p>
        <div class="tile-tags">${tagsHtml}</div>
      </div>

      <div class="tile-price-row">
        <a href="${card.ligaUrl}" target="_blank" rel="noopener noreferrer" class="liga-quick-link" title="Abrir na LigaPokémon">
          Ver na LigaPokémon ↗
        </a>
      </div>
    `;

    grid.appendChild(tile);
    bindTiltEffect(tile.querySelector(".holo-card-wrapper"));
  });
}

function initEvents() {
  document.querySelectorAll(".list-tab").forEach((btn) => {
    btn.addEventListener("click", () => setActiveList(btn.dataset.list));
  });

  window.addEventListener("hashchange", () => {
    const key = window.location.hash === "#venda-e-troca" ? "trade" : "wishlist";
    if (key !== activeListKey) setActiveList(key, false);
  });
}

updateListHeader();
renderCards();
initEvents();

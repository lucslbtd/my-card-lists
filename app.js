const CARDS = [
  {
    id: "gengar-ex-154",
    name: "Gengar ex",
    setName: "Celebração de 30 Anos",
    setCode: "30C PT",
    number: "154/128",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2026,
    type: "Escuridão",
    stage: "Estágio 2 (Evolui de Haunter)",
    hp: 280,
    weakness: "Luta ×2",
    resistance: "—",
    retreat: "2 Energias",
    illustrator: "CHORISO",
    image: "assets/cards/gengar-ex-154.png",
    glow: "rgba(168, 85, 247, 0.65)",
    defaultPrice: 240.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "habilidade",
        name: "Feitiço do Abatimento",
        damage: "",
        desc: "Se este Pokémon for Nocauteado pelo dano de um ataque dos Pokémon do seu oponente, jogue uma moeda. Se sair cara, o Pokémon Atacante será Nocauteado."
      },
      {
        kind: "ataque",
        name: "Dor Caótica",
        damage: "13 cont.",
        desc: "Coloque 13 contadores de dano em 1 dos Pokémon do seu oponente."
      }
    ],
    ligaQuery: "Gengar ex 154/128",
    mypQuery: "Gengar ex 154/128"
  },
  {
    id: "sylveon-ex-153",
    name: "Sylveon ex",
    setName: "Celebração de 30 Anos",
    setCode: "30C PT",
    number: "153/128",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2026,
    type: "Psíquico",
    stage: "Estágio 1 (Evolui de Eevee)",
    hp: 270,
    weakness: "Metal ×2",
    resistance: "—",
    retreat: "2 Energias",
    illustrator: "You Iribi",
    image: "assets/cards/sylveon-ex-153.png",
    glow: "rgba(244, 114, 182, 0.65)",
    defaultPrice: 155.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Harmonia Colorida",
        damage: "50×",
        desc: "Este ataque causa 50 pontos de dano para cada tipo de Energia Básica ligada a todos os seus Pokémon."
      }
    ],
    ligaQuery: "Sylveon ex 153/128",
    mypQuery: "Sylveon ex 153/128"
  },
  {
    id: "mega-darkrai-ex-116",
    name: "Mega Darkrai ex",
    setName: "Megaevolução — Escuridão Absoluta (ME05)",
    setCode: "PBL PT",
    number: "116/084",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2026,
    type: "Escuridão",
    stage: "Básico (Megaevolução ex)",
    hp: 280,
    weakness: "Planta ×2",
    resistance: "—",
    retreat: "2 Energias",
    illustrator: "AKIRA EGAWA",
    image: "assets/cards/mega-darkrai-ex-116.png",
    glow: "rgba(132, 204, 22, 0.45)",
    defaultPrice: 414.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Investida Noturna",
        damage: "110+",
        desc: "Se os seus Pokémon no Banco tiverem algum contador de dano neles, este ataque causará 110 pontos de dano a mais."
      },
      {
        kind: "ataque",
        name: "Olhar Abissal",
        damage: "Nocaute",
        desc: "Se o Pokémon Ativo do seu oponente estiver afetado por uma Condição Especial, ele será Nocauteado."
      }
    ],
    ligaQuery: "Mega Darkrai ex 116/084",
    mypQuery: "Mega Darkrai ex 116"
  },
  {
    id: "mega-greninja-ex-116",
    name: "Mega Greninja ex",
    setName: "Megaevolução — Caos Ascendente (ME04)",
    setCode: "CRI PT",
    number: "116/086",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2026,
    type: "Água",
    stage: "Estágio 2 (Evolui de Frogadier · Megaevolução ex)",
    hp: 350,
    weakness: "Raio ×2",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "Susumu Maeya",
    image: "assets/cards/mega-greninja-ex-116.png",
    glow: "rgba(56, 189, 248, 0.6)",
    defaultPrice: 489.75,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "habilidade",
        name: "Estrela Ninja Mortal",
        damage: "",
        desc: "Uma vez durante o seu turno, se este Pokémon estiver no Campo Ativo, você poderá descartar uma carta de Energia Água Básica da sua mão para usar esta Habilidade. Coloque 6 contadores de dano em 1 dos Pokémon do seu oponente."
      },
      {
        kind: "ataque",
        name: "Giro Ninja",
        damage: "120+",
        desc: "Você pode colocar uma Energia Água ligada a este Pokémon na sua mão e fazer este ataque causar 80 pontos de dano a mais."
      }
    ],
    ligaQuery: "Mega Greninja ex 116/086",
    mypQuery: "Mega Greninja ex 116"
  },
  {
    id: "mew-ex-svp53",
    name: "Mew ex",
    setName: "Escarlate e Violeta — Promo 151",
    setCode: "SVP PT",
    number: "SVP 053",
    rarity: "Promocional Estrela Preta · Ilustração Rara",
    year: 2023,
    type: "Psíquico",
    stage: "Básico",
    hp: 180,
    weakness: "Escuridão ×2",
    resistance: "Luta -30",
    retreat: "0",
    illustrator: "Natsumi Yoshida",
    image: "assets/cards/mew-ex-svp53.png",
    glow: "rgba(244, 114, 182, 0.58)",
    defaultPrice: 205.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "habilidade",
        name: "Recomeçar",
        damage: "",
        desc: "Uma vez durante o seu turno, você poderá comprar cartas até ter 3 cartas na sua mão."
      },
      {
        kind: "ataque",
        name: "Hackear Genoma",
        damage: "Copia",
        desc: "Escolha 1 dos ataques do Pokémon Ativo do seu oponente e use-o como este ataque."
      }
    ],
    ligaQuery: "Mew ex SVP 053",
    mypQuery: "Mew ex 053"
  },
  {
    id: "mewtwo-svp52",
    name: "Mewtwo",
    setName: "Escarlate e Violeta — Promo 151",
    setCode: "SVP PT",
    number: "SVP 052",
    rarity: "Promocional Estrela Preta · Ilustração Rara",
    year: 2023,
    type: "Psíquico",
    stage: "Básico",
    hp: 130,
    weakness: "Escuridão ×2",
    resistance: "Luta -30",
    retreat: "2 Energias",
    illustrator: "Bun Toujo",
    image: "assets/cards/mewtwo-svp52.png",
    glow: "rgba(129, 140, 248, 0.55)",
    defaultPrice: 145.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Barreira Refletiva",
        damage: "20",
        desc: "Durante o próximo turno do seu oponente, se este Pokémon for danificado por um ataque (mesmo que ele seja Nocauteado), coloque contadores de dano no Pokémon Atacante equivalentes ao dano causado a este Pokémon."
      },
      {
        kind: "ataque",
        name: "Pancada Psíquica",
        damage: "130",
        desc: "Descarte 2 Energias deste Pokémon."
      }
    ],
    ligaQuery: "Mewtwo SVP 052",
    mypQuery: "Mewtwo 052"
  },
  {
    id: "clefairy-lilian-184",
    name: "Clefairy ex da Lílian",
    setName: "Escarlate e Violeta — Amigos de Jornada",
    setCode: "JTG PT",
    number: "184/159",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2025,
    type: "Psíquico",
    stage: "Básico",
    hp: 190,
    weakness: "Metal ×2",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "Susumu Maeya",
    image: "assets/cards/clefairy-lilian-184.png",
    glow: "rgba(74, 222, 128, 0.52)",
    defaultPrice: 330.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "habilidade",
        name: "Zona de Fadas",
        damage: "",
        desc: "A Fraqueza de cada um dos Pokémon Dragão do seu oponente em jogo agora é Psíquico. (Aplique Fraqueza de ×2.)"
      },
      {
        kind: "ataque",
        name: "Cântico da Lua Cheia",
        damage: "20+",
        desc: "Este ataque causa 20 pontos de dano a mais para cada Pokémon no Banco (seus e do seu oponente)."
      }
    ],
    ligaQuery: "Clefairy ex da Lilian 184/159",
    mypQuery: "Clefairy ex da Lilian 184/159"
  },
  {
    id: "drowzee-210",
    name: "Drowzee",
    setName: "Escarlate e Violeta",
    setCode: "SVI PT",
    number: "210/198",
    rarity: "Ilustração Rara (IR)",
    year: 2023,
    type: "Psíquico",
    stage: "Básico",
    hp: 70,
    weakness: "Escuridão ×2",
    resistance: "Luta -30",
    retreat: "1 Energia",
    illustrator: "Tomokazu Komiya",
    image: "assets/cards/drowzee-210.png",
    glow: "rgba(251, 146, 60, 0.58)",
    defaultPrice: 160.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Dormir à Força",
        damage: "",
        desc: "Seu oponente escolhe 1 dos Pokémon no Banco dele e troca-o pelo Pokémon Ativo dele. O novo Pokémon Ativo agora está Adormecido."
      },
      {
        kind: "ataque",
        name: "Tapinha",
        damage: "30",
        desc: ""
      }
    ],
    ligaQuery: "Drowzee 210/198",
    mypQuery: "Drowzee 210/198"
  },
  {
    id: "moltres-rocket-229",
    name: "Moltres ex da Equipe Rocket",
    setName: "Escarlate e Violeta — Rivais Predestinados",
    setCode: "DRI PT",
    number: "229/182",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2025,
    type: "Fogo",
    stage: "Básico",
    hp: 220,
    weakness: "Raio ×2",
    resistance: "Luta -30",
    retreat: "2 Energias",
    illustrator: "AKIRA EGAWA",
    image: "assets/cards/moltres-rocket-229.png",
    glow: "rgba(239, 68, 68, 0.62)",
    defaultPrice: 330.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Cortina de Chamas",
        damage: "110",
        desc: "Durante o próximo turno do seu oponente, este Pokémon receberá 50 pontos de dano a menos de ataques (depois de aplicar Fraqueza e Resistência)."
      },
      {
        kind: "ataque",
        name: "Incineração do Mal",
        damage: "Descarte",
        desc: "Descarte uma Energia da Equipe Rocket deste Pokémon. Se fizer isto, descarte o Pokémon Ativo do seu oponente e todas as cartas ligadas a ele."
      }
    ],
    ligaQuery: "Moltres ex da Equipe Rocket 229/182",
    mypQuery: "Moltres ex da Equipe Rocket 229/182"
  },
  {
    id: "mega-latias-ex-181",
    name: "Mega Latias ex",
    setName: "Megaevolução",
    setCode: "MEG PT",
    number: "181/132",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2025,
    type: "Dragão",
    stage: "Básico (Megaevolução ex)",
    hp: 280,
    weakness: "—",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "AKIRA EGAWA",
    image: "assets/cards/mega-latias-ex-181.png",
    glow: "rgba(99, 102, 241, 0.6)",
    defaultPrice: 150.0,
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Bombardear",
        damage: "40",
        desc: "Você pode trocar este Pokémon por 1 dos seus Pokémon no Banco."
      },
      {
        kind: "ataque",
        name: "Impulso Ilusório",
        damage: "300",
        desc: "Descarte todas as Energias deste Pokémon."
      }
    ],
    ligaQuery: "Mega Latias ex 181/132",
    mypQuery: "Mega Latias ex 181/132"
  }
];

let activeModalCardId = null;

function formatBRL(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

function getLigaUrl(card) {
  return `https://www.ligapokemon.com.br/?view=cards/search&card=${encodeURIComponent(card.ligaQuery)}`;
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
  grid.innerHTML = "";

  CARDS.forEach((card) => {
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

      <div class="card-stage" data-open-modal="${card.id}" role="button" tabindex="0" aria-label="Ver detalhes de ${card.name} em português">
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
        <span class="price-range mono">${formatBRL(card.defaultPrice)}</span>
        <a href="${getLigaUrl(card)}" target="_blank" rel="noopener noreferrer" class="liga-quick-link" title="Abrir na LigaPokémon">
          Liga ↗
        </a>
      </div>

      <div class="tile-actions">
        <button type="button" class="btn-details" data-open-modal="${card.id}">
          Detalhes
        </button>
      </div>
    `;

    grid.appendChild(tile);
    bindTiltEffect(tile.querySelector(".holo-card-wrapper"));
  });

  grid.querySelectorAll(".liga-quick-link").forEach((link) => {
    link.addEventListener("click", (e) => e.stopPropagation());
  });

  grid.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.openModal));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(el.dataset.openModal);
      }
    });
  });
}

function openModal(cardId) {
  const card = CARDS.find((c) => c.id === cardId);
  if (!card) return;
  activeModalCardId = cardId;

  const modal = document.getElementById("cardModal");
  document.getElementById("modalImage").src = card.image;
  document.getElementById("modalImage").alt = `${card.name} ${card.number} em português`;
  document.getElementById("modalTitle").textContent = `${card.name} · ${card.number}`;
  document.getElementById("modalSubtitle").textContent = `${card.setName} (${card.year}) · ${card.rarity}`;
  document.getElementById("modalPriceDisplay").textContent = formatBRL(card.defaultPrice);

  document.getElementById("modalBadges").innerHTML = card.tags
    .map((t) => `<span class="badge ${t.className}">${t.label}</span>`)
    .join("");

  document.getElementById("linkLiga").href = getLigaUrl(card);
  document.getElementById("linkMyp").href = `https://mypcards.com/pokemon?search=${encodeURIComponent(card.mypQuery)}`;

  document.getElementById("modalSpecs").innerHTML = `
    <div class="spec-chip"><span>Tipo</span><strong>${card.type}</strong></div>
    <div class="spec-chip"><span>PS (HP)</span><strong>${card.hp}</strong></div>
    <div class="spec-chip"><span>Ilustrador</span><strong>${card.illustrator}</strong></div>
    <div class="spec-chip"><span>Estágio</span><strong>${card.stage}</strong></div>
    <div class="spec-chip"><span>Fraqueza / Resist.</span><strong>${card.weakness} · ${card.resistance}</strong></div>
    <div class="spec-chip"><span>Recuo</span><strong>${card.retreat}</strong></div>
  `;

  document.getElementById("modalAbilities").innerHTML = card.abilities
    .map(
      (ab) => `
      <div class="ability-card">
        <div class="ability-header">
          <div class="ability-name">
            <span class="ability-tag ${ab.kind}">${ab.kind === "habilidade" ? "Habilidade" : "Ataque"}</span>
            ${ab.name}
          </div>
          ${ab.damage ? `<span class="ability-dmg mono">${ab.damage}</span>` : ""}
        </div>
        <p class="ability-desc">${ab.desc}</p>
      </div>
    `
    )
    .join("");

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  activeModalCardId = null;
  document.getElementById("cardModal").classList.add("hidden");
  document.body.style.overflow = "";
}

function initEvents() {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("cardModal").addEventListener("click", (e) => {
    if (e.target.id === "cardModal") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalCardId) {
      closeModal();
    }
  });

  bindTiltEffect(document.getElementById("modalHoloCard"));
}

renderCards();
initEvents();

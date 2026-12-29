const WISHLIST_CARDS = [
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Gengar+ex%20(154/128)"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Sylveon+ex%28153%2F128%29"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mega+Darkrai+ex%28116%2F084%29"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mega+Greninja+ex%28116%2F086%29"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mew+ex%20(053/%E2%88%9E)&num=053&ed=342"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mewtwo%20(052/%E2%88%9E)&ed=SVP&num=052"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Lillie%27s+Clefairy+ex%20(184/159)&num=184&ed=654"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Drowzee%20(210/198)&num=210&ed=SV1"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Team%20Rocket%27s%20Moltres%20ex%20(229/182)&ed=DRI&num=229"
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
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Mega+Latias+ex%20(181/132)&num=181&ed=MEG"
  }
];

const TRADE_CARDS = [
  {
    id: "gengar-classic-30c",
    name: "Gengar",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "94/102",
    rarity: "Coleção Clássica (30 Anos)",
    year: 2026,
    type: "Psíquico",
    stage: "Estágio 2 (Evolui de Haunter)",
    hp: 130,
    weakness: "Escuridão ×2",
    resistance: "Incolor -20",
    retreat: "0",
    illustrator: "Takashi Yamaguchi",
    image: "assets/cards/gengar-classic-30c.png",
    glow: "rgba(168, 85, 247, 0.65)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "pokebody",
        name: "Catástrofe",
        damage: "",
        desc: "Quando Gengar é seu Pokémon Ativo, se qualquer Pokémon do seu oponente for Nocauteado, coloque esse Pokémon na Zona Perdida em vez de descartá-lo. (Descarte todos os cards ligados a esse Pokémon.)"
      },
      {
        kind: "ataque",
        name: "Arremesso na Escuridão",
        damage: "",
        desc: "Veja a mão do seu oponente e escolha um número de Pokémon que encontrar até o número de Energias Psíquicas ligadas a Gengar. Coloque os Pokémon escolhidos na Zona Perdida."
      },
      {
        kind: "ataque",
        name: "Queda Amaldiçoada",
        damage: "4 marc.",
        desc: "Coloque 4 marcadores de danos nos Pokémon do seu oponente do jeito que desejar."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Gengar%20(094%2F30)&ed=30C-C&num=094"
  },
  {
    id: "pikachu-promo-107",
    name: "Pikachu ex",
    setName: "Megaevolução — Promo 30 Anos",
    setCode: "MEP PT",
    number: "MEP 107",
    rarity: "Promocional Estrela Preta · 30 Anos",
    year: 2026,
    type: "Raio",
    stage: "Básico",
    hp: 190,
    weakness: "Luta ×2",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "YOSHIROTTEN",
    image: "assets/cards/pikachu-promo-107.png",
    glow: "rgba(250, 204, 21, 0.6)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Desfile Pikachu",
        damage: "",
        desc: "Procure por qualquer número de Pokémon Básicos no seu baralho e coloque-os no seu Banco. Em seguida, embaralhe o seu baralho."
      },
      {
        kind: "ataque",
        name: "Relâmpago",
        damage: "200",
        desc: "Descarte todas as Energias deste Pokémon."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Pikachu%20ex%20(107%2F%E2%88%9E)&ed=MEP&num=107"
  },
  {
    id: "magikarp-classic-30c",
    name: "Magikarp",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "203/193",
    rarity: "Coleção Clássica (30 Anos)",
    year: 2026,
    type: "Água",
    stage: "Básico",
    hp: 30,
    weakness: "Raio ×2",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "Shinji Kanda",
    image: "assets/cards/magikarp-classic-30c.png",
    glow: "rgba(249, 115, 22, 0.58)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Borrifador Experiente",
        damage: "10+",
        desc: "Jogue 2 moedas. Se as duas saírem cara, este ataque causará 20 pontos de dano a mais."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Magikarp%28203%2F30%29"
  },
  {
    id: "morpeko-ex-117",
    name: "Morpeko ex",
    setName: "Megaevolução — Escuridão Absoluta (ME05)",
    setCode: "PBL PT",
    number: "117/084",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2026,
    type: "Escuridão",
    stage: "Básico",
    hp: 180,
    weakness: "Planta ×2",
    resistance: "—",
    retreat: "1 Energia",
    illustrator: "NC Empire",
    image: "assets/cards/morpeko-ex-117.png",
    glow: "rgba(244, 63, 94, 0.6)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "ataque",
        name: "Comprando e Rodando",
        damage: "",
        desc: "Embaralhe a sua mão no seu baralho. Em seguida, compre 6 cartas."
      },
      {
        kind: "ataque",
        name: "Detonador Voraz",
        damage: "40+",
        desc: "Este ataque causa 40 pontos de dano a mais para cada contador de dano neste Pokémon."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Morpeko+ex%28117%2F084%29"
  },
  {
    id: "misty-classic-30c",
    name: "Misty",
    setName: "Coleção Clássica de 30 Anos",
    setCode: "30C-C PT",
    number: "18/132",
    rarity: "Coleção Clássica (30 Anos)",
    year: 2026,
    type: "Treinador",
    stage: "Treinador",
    hp: "—",
    weakness: "—",
    resistance: "—",
    retreat: "—",
    illustrator: "Ken Sugimori",
    image: "assets/cards/misty-classic-30c.png",
    glow: "rgba(56, 189, 248, 0.55)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "efeito",
        name: "Efeito",
        damage: "",
        desc: "Descarte 2 das outras cartas da sua mão para jogar esta carta. Se o ataque deste turno causar dano ao Pokémon Defensor (depois de aplicar Fraqueza e Resistência), e se o Pokémon atacante tem a palavra \"Misty\" no seu nome, o ataque causa 20 pts. de dano adicionais ao Pokémon Defensor."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Misty%20%28018%2F30%29&ed=30C-C&num=018"
  },
  {
    id: "barganha-surge-185",
    name: "Barganha do Ten. Surge",
    setName: "Megaevolução",
    setCode: "MEG PT",
    number: "185/132",
    rarity: "Ilustração Rara Especial (SAR)",
    year: 2025,
    type: "Apoiador (Treinador)",
    stage: "Apoiador",
    hp: "—",
    weakness: "—",
    resistance: "—",
    retreat: "—",
    illustrator: "osare",
    image: "assets/cards/barganha-surge-185.png",
    glow: "rgba(74, 222, 128, 0.55)",
    tags: [
      { label: "PT-BR", className: "badge-lang" }
    ],
    abilities: [
      {
        kind: "efeito",
        name: "Efeito",
        damage: "",
        desc: "Pergunte ao seu oponente se cada jogador pode pegar uma carta de Prêmio. Se sim, cada jogador pegará uma carta de Prêmio. Se não, você comprará 4 cartas."
      }
    ],
    ligaUrl: "https://www.ligapokemon.com.br/?view=cards/card&card=Lt.%20Surge%27s%20Bargain%20(185%2F132)&ed=MEG&num=185"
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

const ALL_CARDS = [...WISHLIST_CARDS, ...TRADE_CARDS];
let activeListKey = window.location.hash === "#venda-e-troca" ? "trade" : "wishlist";

let activeModalCardId = null;

function getLigaUrl(card) {
  return card.ligaUrl;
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

function getTagLabel(kind) {
  if (kind === "habilidade") return "Habilidade";
  if (kind === "pokebody") return "Poké-BODY";
  if (kind === "efeito") return "Efeito";
  return "Ataque";
}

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
        <a href="${getLigaUrl(card)}" target="_blank" rel="noopener noreferrer" class="liga-quick-link" title="Abrir na LigaPokémon">
          Ver na LigaPokémon ↗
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
  const card = ALL_CARDS.find((c) => c.id === cardId);
  if (!card) return;
  activeModalCardId = cardId;

  const modal = document.getElementById("cardModal");
  document.getElementById("modalImage").src = card.image;
  document.getElementById("modalImage").alt = `${card.name} ${card.number} em português`;
  document.getElementById("modalTitle").textContent = `${card.name} · ${card.number}`;
  document.getElementById("modalSubtitle").textContent = `${card.setName} (${card.year}) · ${card.rarity}`;

  document.getElementById("modalBadges").innerHTML = card.tags
    .map((t) => `<span class="badge ${t.className}">${t.label}</span>`)
    .join("");

  document.getElementById("linkLiga").href = getLigaUrl(card);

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
            <span class="ability-tag ${ab.kind}">${getTagLabel(ab.kind)}</span>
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
  document.querySelectorAll(".list-tab").forEach((btn) => {
    btn.addEventListener("click", () => setActiveList(btn.dataset.list));
  });

  window.addEventListener("hashchange", () => {
    const key = window.location.hash === "#venda-e-troca" ? "trade" : "wishlist";
    if (key !== activeListKey) setActiveList(key, false);
  });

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

updateListHeader();
renderCards();
initEvents();

const posts = [
  {
    id: 89814,
    category: "entertainment",
    date: "2026-05-23",
    title: "Lizzo bei Cannes: Diskussion ueber einen Paparazzi-Kommentar",
    excerpt:
      "Ein Fotografenruf sorgte fuer Debatten: War es unhoeflich gegenueber Lizzo oder nur eine Richtungsansage im Gedraenge?",
    link: "https://t.me/pravdadirty/89814",
  },
  {
    id: 89816,
    category: "entertainment",
    date: "2026-05-23",
    title: "Anne Hathaway sprach ueber starke Seheinschraenkung",
    excerpt:
      "Die Schauspielerin berichtete, dass sie durch eine Katarakt auf dem linken Auge lange kaum sehen konnte.",
    link: "https://t.me/pravdadirty/89816",
  },
  {
    id: 89818,
    category: "tech",
    date: "2026-05-23",
    title: "Leak zum Jubilaeums-iPhone 20 sorgt fuer Aufsehen",
    excerpt:
      "Im Kanal wurde ein mutmasslich bestaetigtes Design geteilt. Der Beitrag verweist auf weitere Details in einem Partnerkanal.",
    link: "https://t.me/pravdadirty/89818",
  },
  {
    id: 89821,
    category: "entertainment",
    date: "2026-05-23",
    title: "Igor Sinyak trat mit Debuet-Track in Paris auf",
    excerpt:
      "Das Konzert im Casino de Paris wurde laut Beitrag als ausverkauft gemeldet.",
    link: "https://t.me/pravdadirty/89821",
  },
  {
    id: 89822,
    category: "world",
    date: "2026-05-23",
    title: "Papst zeigt erneut den Meme-Gestus 'six seven'",
    excerpt:
      "Der Gestus wurde waehrend einer Autofahrt vor einer Menschenmenge aufgenommen.",
    link: "https://t.me/pravdadirty/89822",
  },
  {
    id: 89826,
    category: "world",
    date: "2026-05-23",
    title: "Schuesse nahe dem Weissen Haus in Washington",
    excerpt:
      "Im Beitrag wurden TV-Aufnahmen erwaehnt und ein spaeteres Update zum Vorfall hinzugefuegt.",
    link: "https://t.me/pravdadirty/89826",
  },
  {
    id: 89828,
    category: "entertainment",
    date: "2026-05-24",
    title: "Anna zeigte Olga Buzovas Reaktion auf Schwangerschaftsnachricht",
    excerpt:
      "Ein privater Moment wurde als emotionales Video im Kanal veroeffentlicht.",
    link: "https://t.me/pravdadirty/89828",
  },
  {
    id: 89829,
    category: "society",
    date: "2026-05-24",
    title: "Zwischenfaelle beim Halbmarathon in Moskau",
    excerpt:
      "Laut Beitrag mussten zwei Teilnehmer medizinisch versorgt werden, einer davon in kritischem Zustand.",
    link: "https://t.me/pravdadirty/89829",
  },
  {
    id: 89832,
    category: "entertainment",
    date: "2026-05-24",
    title: "Tochter von Viktoria Bonya sprach ueber Familienzuwachs",
    excerpt:
      "Sie erklaerte, warum ein grosser Altersabstand zu einem Geschwisterkind fuer sie schwierig waere.",
    link: "https://t.me/pravdadirty/89832",
  },
  {
    id: 89833,
    category: "entertainment",
    date: "2026-05-24",
    title: "Ganvest und das Thema Geld im viralen Clip",
    excerpt:
      "Der Rapper sagte, er wisse nicht, was er mit seinem Geld anfangen solle.",
    link: "https://t.me/pravdadirty/89833",
  },
  {
    id: 89834,
    category: "world",
    date: "2026-05-24",
    title: "Europaeischer Turnverband hebt Restriktionen fuer Russland auf",
    excerpt:
      "Der Kanal meldete, dass Athletinnen und Athleten wieder unter nationaler Symbolik antreten duerfen.",
    link: "https://t.me/pravdadirty/89834",
  },
  {
    id: 88044,
    category: "tech",
    date: "2026-05-23",
    title: "Durov kritisiert WhatsApp-Verschluesselung",
    excerpt:
      "Im Beitrag wurde eine oeffentliche Debatte ueber Datenschutz und Messenger-Sicherheit aufgegriffen.",
    link: "https://t.me/pravdadirty/88044",
  },
];

const labels = {
  all: "Alle",
  entertainment: "Entertainment",
  tech: "Tech",
  world: "Welt",
  society: "Gesellschaft",
};

const cardsGrid = document.getElementById("cardsGrid");
const resultsLabel = document.getElementById("resultsLabel");
const emptyState = document.getElementById("emptyState");
const categoryChips = document.getElementById("categoryChips");
const searchInput = document.getElementById("searchInput");

let currentCategory = "all";
let currentSearch = "";

function normalize(value) {
  return value.toLowerCase().trim();
}

function formatDate(isoDate) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("de-DE", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function filteredPosts() {
  return posts.filter((post) => {
    const categoryMatches =
      currentCategory === "all" || post.category === currentCategory;
    const query = normalize(currentSearch);
    const searchMatches =
      query.length === 0 ||
      normalize(post.title).includes(query) ||
      normalize(post.excerpt).includes(query);
    return categoryMatches && searchMatches;
  });
}

function createCard(post) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-meta">
      <span class="badge">${labels[post.category] ?? post.category}</span>
      <time datetime="${post.date}">${formatDate(post.date)}</time>
    </div>
    <h2>${post.title}</h2>
    <p class="excerpt">${post.excerpt}</p>
    <a href="${post.link}" target="_blank" rel="noopener noreferrer">
      Originalbeitrag oeffnen
    </a>
  `;
  return card;
}

function render() {
  const visible = filteredPosts();
  cardsGrid.innerHTML = "";

  visible.forEach((post) => {
    cardsGrid.appendChild(createCard(post));
  });

  resultsLabel.textContent = `${visible.length} von ${posts.length} Beitraegen`;
  emptyState.classList.toggle("hidden", visible.length > 0);
}

categoryChips.addEventListener("click", (event) => {
  const chip = event.target.closest("button[data-category]");
  if (!chip) return;

  currentCategory = chip.dataset.category;

  categoryChips.querySelectorAll(".chip").forEach((btn) => {
    btn.classList.toggle("is-active", btn === chip);
  });

  render();
});

searchInput.addEventListener("input", (event) => {
  currentSearch = event.target.value;
  render();
});

render();

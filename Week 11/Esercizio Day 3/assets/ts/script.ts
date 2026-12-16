// Mini-libreria — Settimana VII Giorno III
// Cerca libri reali su Open Library + persistenza in localStorage.


//  Classi

class Libro {
  static contatore: number = 0;

  id: number;
  titolo: string;
  autore: string;
  anno: number;
  letto: boolean;

  constructor(titolo: string, autore: string, anno: number) {
    this.id = ++Libro.contatore;
    this.titolo = titolo;
    this.autore = autore;
    this.anno = anno;
    this.letto = false;
  }

  segnaComeLetto() {
    this.letto = true;
  }

  formato(): string {
    return "cartaceo";
  }
}


// Interfacce

// libro salvato nel localStorage (solo i dati)
interface LibroSalvato {
  id: number;
  titolo: string;
  autore: string;
  anno: number;
  letto: boolean;
}

// libro che arriva da Open Library
interface Risultato {
  title: string;
  author_name?: string[];
  first_publish_year?: number;
}


// Persistenza 

const STORAGE_KEY = "libri";

function salvaLibri() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(libri));
}

function caricaLibri(): Libro[] {
  const stringa = localStorage.getItem(STORAGE_KEY);
  if (!stringa) return [];

  const arrayDati: LibroSalvato[] = JSON.parse(stringa);
  return arrayDati.map(d => {
    const l = new Libro(d.titolo, d.autore, d.anno);
    l.id = d.id;
    l.letto = d.letto;
    if (d.id > Libro.contatore) Libro.contatore = d.id;
    return l;
  });
}


//  Stato 

let libri = caricaLibri();


//  Render libri salvati 

function renderLibri() {
  const html = libri.map(l => `
    <li class="${l.letto ? 'letto' : ''}" data-id="${l.id}">
      <div class="info">
        <span class="titolo">${l.titolo}</span>
        <span class="badge-formato">${l.formato()}</span>
        <div class="meta">${l.autore} — ${l.anno}</div>
      </div>
      <div class="azioni">
        ${l.letto
          ? '<span>✓ letto</span> <button data-azione="rimuovi">Rimuovi</button>'
          : '<button data-azione="leggi">Segna come letto</button> <button data-azione="rimuovi">Rimuovi</button>'}
      </div>
    </li>
  `).join("");

  document.getElementById("lista-libri")!.innerHTML = html;
  document.getElementById("contatore")!.textContent = `${libri.length}`;
}


//  Ricerca su Open Library 

function mostraSpinner() {
  document.getElementById("spinner")!.removeAttribute("hidden");
  document.getElementById("errore")!.setAttribute("hidden", "");
}

function nascondiSpinner() {
  document.getElementById("spinner")!.setAttribute("hidden", "");
}

function mostraErrore(msg: string) {
  const el = document.getElementById("errore")!;
  el.textContent = msg;
  el.removeAttribute("hidden");
}

function cerca(query: string) {
  mostraSpinner();
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error(`Errore HTTP ${response.status}`);
      return response.json();
    })
    .then(dati => renderRisultati(dati.docs))
    .catch(err => mostraErrore("Impossibile completare la ricerca: " + err.message))
    .finally(() => nascondiSpinner());
}

function renderRisultati(docs: Risultato[]) {
  if (docs.length === 0) {
    document.getElementById("risultati")!.innerHTML = "<li>Nessun risultato.</li>";
    return;
  }

  const html = docs.map((d, i) => {
    const titolo = d.title;
    const autore = d.author_name && d.author_name[0] ? d.author_name[0] : "Autore sconosciuto";
    const anno = d.first_publish_year ? d.first_publish_year : "?";
    return `
      <li>
        <div class="info">
          <span class="titolo">${titolo}</span>
          <div class="meta">${autore} — ${anno}</div>
        </div>
        <button data-indice="${i}" data-titolo="${titolo}" data-autore="${autore}" data-anno="${anno}">
          Aggiungi
        </button>
      </li>
    `;
  }).join("");

  document.getElementById("risultati")!.innerHTML = html;
}


// Eventi

const inputCerca = document.getElementById("cerca")!;
let timeoutId: number;

inputCerca.addEventListener("input", (e) => {
  const query = (e.target as HTMLInputElement).value.trim();
  clearTimeout(timeoutId);
  if (query.length < 3) {
    document.getElementById("risultati")!.innerHTML = "";
    return;
  }
  // Debounce: aspetta 400ms dopo l'ultima digitazione prima di cercare
  timeoutId = setTimeout(() => cerca(query), 400);
});

// Aggiungi un libro alla lista personale (dai risultati di ricerca)
document.getElementById("risultati")!.addEventListener("click", (e) => {
  const bottone = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-titolo]");
  if (!bottone) return;

  const titolo = bottone.dataset.titolo!;
  const autore = bottone.dataset.autore!;
  const anno = parseInt(bottone.dataset.anno!) || 0;

  libri.push(new Libro(titolo, autore, anno));
  salvaLibri();
  renderLibri();

  bottone.textContent = "✓ Aggiunto";
  bottone.setAttribute("disabled", "");
});

// Rimuovi/segna come letto
document.getElementById("lista-libri")!.addEventListener("click", (e) => {
  const bottone = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-azione]");
  if (!bottone) return;

  const card = bottone.closest("li")!;
  const id = parseInt(card.dataset.id!);
  const azione = bottone.dataset.azione;

  if (azione === "leggi") {
    const libro = libri.find(l => l.id === id);
    if (libro) libro.segnaComeLetto();
  } else if (azione === "rimuovi") {
    libri = libri.filter(l => l.id !== id);
  }

  salvaLibri();
  renderLibri();
});

document.getElementById("svuota-tutto")!.addEventListener("click", () => {
  libri = [];
  localStorage.removeItem(STORAGE_KEY);
  renderLibri();
});


// Avvio
renderLibri();

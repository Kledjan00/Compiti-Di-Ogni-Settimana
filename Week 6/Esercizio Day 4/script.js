// ---- i prodotti ----
const prodotti = [
	{
		id: 1,
		nome: "Sneaker Run",
		prezzo: 89,
		categoria: "scarpe",
		descrizione: "Scarpa leggera per la corsa, suola in gomma traspirante.",
		dettagli: "Disponibile dal 36 al 46.",
		img: "https://placehold.co/300x180",
	},
	{
		id: 2,
		nome: "T-shirt basic",
		prezzo: 19,
		categoria: "abbigliamento",
		descrizione: "Cotone biologico, taglio regolare, disponibile in 5 colori.",
		dettagli: "Taglie dalla S alla XXL.",
		img: "https://placehold.co/300x180",
	},
	{
		id: 3,
		nome: "Borsa city",
		prezzo: 49,
		categoria: "accessori",
		descrizione: "Tessuto resistente, tasca interna, cinghia regolabile.",
		dettagli: "Disponibile in nero e in blu.",
		img: "https://placehold.co/300x180",
	},
	{
		id: 4,
		nome: "Scarpa trekking",
		prezzo: 119,
		categoria: "scarpe",
		descrizione: "Alta sulla caviglia, suola che non scivola.",
		dettagli: "Disponibile dal 38 al 45.",
		img: "https://placehold.co/300x180",
	},
	{
		id: 5,
		nome: "Felpa leggera",
		prezzo: 39,
		categoria: "abbigliamento",
		descrizione: "Felpa con cappuccio, buona per le mezze stagioni.",
		dettagli: "Taglie dalla S alla XL.",
		img: "https://placehold.co/300x180",
	},
	{
		id: 6,
		nome: "Cintura in tela",
		prezzo: 15,
		categoria: "accessori",
		descrizione: "Cintura resistente con fibbia in metallo.",
		dettagli: "Lunghezza regolabile.",
		img: "https://placehold.co/300x180",
	},
];

const contenitore = document.querySelector("#contenitore-prodotti");
const contatore = document.querySelector("#contatore");
const filtri = document.querySelector("#filtri");

// ---- disegna le card della lista che riceve ----
function renderProdotti(lista) {
	contenitore.innerHTML = lista
		.map(
			(p) => `
			<article class="col-12 col-sm-6 col-xl-4 mb-3">
				<div class="card h-100 ${p.categoria}">
					<img src="${p.img}" class="card-img-top" alt="${p.nome}" />
					<div class="card-body d-flex flex-column">
						<h3 class="card-title fs-5">${p.nome}</h3>
						<p class="card-text small">${p.descrizione}</p>
						<p class="fw-bold fs-5">€ ${p.prezzo},00</p>
						<button type="button" class="btn btn-primary w-100 mt-auto" data-bs-toggle="modal" data-bs-target="#scheda" data-id="${p.id}">
							Dettagli
						</button>
					</div>
				</div>
			</article>`,
		)
		.join("");

	contatore.textContent = lista.length;
}

// ---- filtri (un solo listener sul contenitore dei bottoni) ----
filtri.addEventListener("click", (event) => {
	const bottone = event.target.closest("[data-categoria]");
	if (!bottone) return;

	// il bottone cliccato resta colorato, gli altri no
	filtri.querySelectorAll(".btn").forEach((b) => b.classList.remove("active"));
	bottone.classList.add("active");

	const categoria = bottone.dataset.categoria;
	const filtrati = categoria === "tutti" ? prodotti : prodotti.filter((p) => p.categoria === categoria);

	renderProdotti(filtrati);
});

// ---- 'Dettagli': riempio il modal con il prodotto cliccato ----
contenitore.addEventListener("click", (event) => {
	const bottone = event.target.closest("[data-id]");
	if (!bottone) return;

	const prodotto = prodotti.find((p) => p.id === Number(bottone.dataset.id));

	document.querySelector("#scheda-titolo").textContent = prodotto.nome;
	document.querySelector("#scheda-img").setAttribute("src", prodotto.img);
	document.querySelector("#scheda-img").setAttribute("alt", prodotto.nome);
	document.querySelector("#scheda-descrizione").textContent = `${prodotto.descrizione} ${prodotto.dettagli}`;
	document.querySelector("#scheda-prezzo").textContent = `€ ${prodotto.prezzo},00`;
});

// ---- tema chiaro / scuro ----
// bottone per passare dal tema chiaro a quello scuro
const toggle = document.querySelector("#toggle-tema");

toggle.addEventListener("click", () => {
	document.body.classList.toggle("dark");

	// cambio anche la scritta del bottone
	toggle.textContent = document.body.classList.contains("dark") ? "Tema chiaro" : "Tema scuro";
});

// al caricamento mostro tutti i prodotti
renderProdotti(prodotti);

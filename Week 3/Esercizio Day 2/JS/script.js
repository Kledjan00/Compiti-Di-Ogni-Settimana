// array dei task
let tasks = [
	{ id: 1, title: 'Pagare le bollette', priority: 'alta', date: new Date() },
	{ id: 2, title: 'Studiare JavaScript', priority: 'media', date: new Date() },
	{ id: 3, title: 'Fare la spesa', priority: 'bassa', date: new Date() },
];

// id per il prossimo task
let nextId = 4;

const taskList = document.querySelector('#lista-task');
const totalSpan = document.querySelector('#totale');

// disegna la lista partendo dall'array
const showTasks = () => {
	taskList.innerHTML = '';

	tasks.forEach((task) => {
		const li = document.createElement('li');
		li.classList.add(`priorita-${task.priority}`);
		if (task.highlighted) {
			li.classList.add('evidenziato');
		}

		const title = document.createElement('span');
		title.textContent = task.title;

		const badge = document.createElement('span');
		badge.classList.add('badge');
		badge.textContent = task.priority;

		const date = document.createElement('span');
		date.textContent = task.date.toLocaleString('it-IT');

		const deleteButton = document.createElement('button');
		deleteButton.textContent = 'Elimina';
		deleteButton.classList.add('elimina');
		deleteButton.dataset.id = task.id;

		li.appendChild(title);
		li.appendChild(badge);
		li.appendChild(date);
		li.appendChild(deleteButton);
		taskList.appendChild(li);
	});

	totalSpan.textContent = tasks.length;
};

// elimina un task
taskList.addEventListener('click', (e) => {
	if (!e.target.classList.contains('elimina')) {
		return;
	}
	const id = Number(e.target.dataset.id);
	tasks = tasks.filter((task) => task.id !== id);
	showTasks();
});

// aggiunge un task (se non si passa la priorità è media)
const aggiungiTask = (testo, priorita = 'media') => {
	tasks.push({ id: nextId, title: testo, priority: priorita, date: new Date() });
	nextId++;
	showTasks();
};

// cambia il testo del task in quella posizione
const modificaTask = (indice, nuovoTesto) => {
	if (tasks[indice]) {
		tasks[indice].title = nuovoTesto;
		showTasks();
	}
};

// toglie l'ultimo task
const rimuoviUltimo = () => {
	tasks = tasks.slice(0, -1);
	showTasks();
};

// toglie tutti i task
const svuotaTutto = () => {
	tasks = [];
	showTasks();
};

// evidenzia un task
const evidenzia = (indice) => {
	if (tasks[indice]) {
		tasks[indice].highlighted = true;
		showTasks();
	}
};

// toglie l'evidenziazione
const togliEvidenza = (indice) => {
	if (tasks[indice]) {
		tasks[indice].highlighted = false;
		showTasks();
	}
};

// conta i task per ogni priorità
const contaPerPriorita = () => {
	return {
		alta: tasks.filter((task) => task.priority === 'alta').length,
		media: tasks.filter((task) => task.priority === 'media').length,
		bassa: tasks.filter((task) => task.priority === 'bassa').length,
	};
};

window.onload = () => {
	showTasks();

	// prove delle funzioni
	aggiungiTask('Chiamare il dentista', 'alta');
	modificaTask(2, 'Fare la spesa per la settimana');
	evidenzia(1);
	console.log(contaPerPriorita());

	// per provare le altre, togliere il commento
	// rimuoviUltimo();
	// togliEvidenza(1);
	// svuotaTutto();
};

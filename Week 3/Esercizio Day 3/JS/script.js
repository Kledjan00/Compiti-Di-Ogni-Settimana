// array dei task
let tasks = [
	{ id: 1, title: 'Pagare le bollette', priority: 'alta', date: new Date(), completed: false },
	{ id: 2, title: 'Studiare JavaScript', priority: 'media', date: new Date(), completed: true },
];

// filtro scelto
let currentFilter = 'tutti';

const form = document.querySelector('#form-task');
const input = document.querySelector('#testo-task');
const select = document.querySelector('#priorita');
const errorP = document.querySelector('#errore');
const filtersDiv = document.querySelector('#filtri');
const taskList = document.querySelector('#lista-task');
const totalSpan = document.querySelector('#totale');

// disegna la lista partendo dall'array
const showTasks = () => {
	taskList.innerHTML = '';

	const visibleTasks = tasks.filter((task) => {
		if (currentFilter === 'attivi') {
			return !task.completed;
		}
		if (currentFilter === 'completati') {
			return task.completed;
		}
		return true;
	});

	visibleTasks.forEach((task) => {
		const li = document.createElement('li');
		li.classList.add(`priorita-${task.priority}`);
		if (task.completed) {
			li.classList.add('completato');
		}

		const checkbox = document.createElement('input');
		checkbox.setAttribute('type', 'checkbox');
		checkbox.checked = task.completed;
		checkbox.dataset.id = task.id;

		const title = document.createElement('span');
		title.classList.add('testo');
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

		li.appendChild(checkbox);
		li.appendChild(title);
		li.appendChild(badge);
		li.appendChild(date);
		li.appendChild(deleteButton);
		taskList.appendChild(li);
	});

	// conta i task ancora da fare
	totalSpan.textContent = tasks.filter((task) => !task.completed).length;
};

// aggiunge un task
form.addEventListener('submit', (e) => {
	e.preventDefault();
	const title = input.value.trim();

	if (title === '') {
		errorP.textContent = 'Scrivi il testo del task';
		return;
	}

	errorP.textContent = '';
	tasks.push({
		id: Date.now(),
		title: title,
		priority: select.value,
		date: new Date(),
		completed: false,
	});
	input.value = '';
	showTasks();
});

// spunta un task come completato
taskList.addEventListener('change', (e) => {
	const id = Number(e.target.dataset.id);
	const task = tasks.find((task) => task.id === id);
	task.completed = e.target.checked;
	showTasks();
});

// elimina un task
taskList.addEventListener('click', (e) => {
	if (!e.target.classList.contains('elimina')) {
		return;
	}
	const id = Number(e.target.dataset.id);
	tasks = tasks.filter((task) => task.id !== id);
	showTasks();
});

// filtri
filtersDiv.addEventListener('click', (e) => {
	if (!e.target.dataset.filtro) {
		return;
	}
	currentFilter = e.target.dataset.filtro;

	const buttons = document.querySelectorAll('#filtri button');
	buttons.forEach((button) => button.classList.remove('scelto'));
	e.target.classList.add('scelto');

	showTasks();
});

window.onload = () => {
	showTasks();
};

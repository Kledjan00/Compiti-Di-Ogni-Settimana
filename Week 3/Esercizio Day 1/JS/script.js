// array di utenti
const users = [
	{ id: 1, nome: 'Mario', cognome: 'Rossi', eta: 30, attivo: true, città: 'Milano' },
	{ id: 2, nome: 'Anna', cognome: 'Bianchi', eta: 17, attivo: false, città: 'Roma' },
	{ id: 3, nome: 'Luca', cognome: 'Verdi', eta: 24, attivo: true, città: 'Firenze' },
	{ id: 4, nome: 'Elena', cognome: 'Neri', eta: 42, attivo: false, città: 'Milano' },
	{ id: 5, nome: 'Giulia', cognome: 'Gallo', eta: 16, attivo: true, città: 'Milano' },
];

// 1. quadrato di un numero
const square = (n) => n * n;
console.log('1.', square(5));

// 2. estrarre tre proprietà
const { nome, cognome, eta } = users[0];
console.log('2.', nome, cognome, eta);

// 3. riepilogo di un utente
const summary = ({ nome, cognome, eta, città }) => `${nome} ${cognome}, ${eta} anni, ${città}`;
console.log('3.', summary(users[0]));

// 4. copia dell'array
const usersCopy = [...users];
console.log('4.', usersCopy);

// 5. copia di un utente con l'età cambiata
const olderUser = { ...users[0], eta: 31 };
console.log('5.', olderUser);

// 6. unione: array di utenti + un utente nuovo
const newUser = { id: 6, nome: 'Paolo', cognome: 'Conti', eta: 28, attivo: true, città: 'Pisa' };
const allUsers = [...users, newUser];
console.log('6.', allUsers);

// 7. stampare tutti gli utenti
console.log('7.');
users.forEach((user) => console.log(summary(user)));

// 8. nomi completi
const fullNames = users.map((user) => `${user.nome} ${user.cognome}`);
console.log('8.', fullNames);

// 9. utenti con la descrizione
const usersPlus = users.map((user) => ({
	...user,
	descrizione: `${user.nome} ${user.cognome}, ${user.città}`,
}));
console.log('9.', usersPlus);

// 10. utenti attivi
const activeUsers = users.filter((user) => user.attivo);
console.log('10.', activeUsers);

// 11. maggiorenni di Milano
const adultsMilan = users.filter((user) => user.eta >= 18 && user.città === 'Milano');
console.log('11.', adultsMilan);

// 12. utente con id 4
const userFour = users.find((user) => user.id === 4);
console.log('12.', userFour);

// 13. età media e numero di attivi
const totalAge = users.reduce((acc, user) => acc + user.eta, 0);
const totalActive = users.reduce((acc, user) => (user.attivo ? acc + 1 : acc), 0);
console.log(`13. Età media: ${totalAge / users.length}, attivi: ${totalActive}`);

// 14. ordine per età e per nome
const byAge = [...users].sort((a, b) => a.eta - b.eta);
const byName = [...users].sort((a, b) => (a.nome > b.nome ? 1 : a.nome < b.nome ? -1 : 0));
console.log('14.', byAge, byName);

// 15. nome e cognome degli utenti attivi, in ordine
const activeNames = users
	.filter((user) => user.attivo)
	.map((user) => `${user.nome} ${user.cognome}`)
	.sort();
console.log('15.', activeNames);

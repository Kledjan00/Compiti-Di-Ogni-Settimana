// bottone per passare dal tema chiaro a quello scuro
const toggle = document.querySelector("#toggle-tema");

toggle.addEventListener("click", () => {
	document.body.classList.toggle("dark");

	// cambio anche la scritta del bottone
	toggle.textContent = document.body.classList.contains("dark") ? "Tema chiaro" : "Tema scuro";
});

/* Menú desplegable per a mòbil. Es carrega a totes les pàgines. */

const botoMenu = document.getElementById("boto-menu"); // Botó "Menú", només visible al mòbil
const menu = document.getElementById("menu"); // Llista d'enllaços

botoMenu.addEventListener("click", function () { // Quan es prem el botó...
  const obert = menu.classList.toggle("obert"); // ...obre o tanca el menú i recorda com ha quedat
  botoMenu.setAttribute("aria-expanded", obert); // ...i ho comunica als lectors de pantalla
}); // Final de l'esdeveniment

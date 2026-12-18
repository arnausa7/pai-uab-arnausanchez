/* Pàgina Sistema Solar: crea les targetes, calcula el pes i filtra els planetes. */

// Dades de cada planeta; gravetat és la proporció respecte de la Terra
const planetes = [ // Inici de la llista
  { nom: "Mercuri", imatge: "mercuri", tipus: "rocos", gravetat: 0.378, diametre: "4.879 km", any: "88 dies", distancia: "58 milions de km" }, // Mercuri
  { nom: "Venus", imatge: "venus", tipus: "rocos", gravetat: 0.907, diametre: "12.104 km", any: "225 dies", distancia: "108 milions de km" }, // Venus
  { nom: "Terra", imatge: "terra", tipus: "rocos", gravetat: 1, diametre: "12.756 km", any: "365 dies", distancia: "150 milions de km" }, // Terra
  { nom: "Mart", imatge: "mart", tipus: "rocos", gravetat: 0.377, diametre: "6.792 km", any: "687 dies", distancia: "228 milions de km" }, // Mart
  { nom: "Júpiter", imatge: "jupiter", tipus: "gegant", gravetat: 2.36, diametre: "142.984 km", any: "12 anys", distancia: "778 milions de km" }, // Júpiter
  { nom: "Saturn", imatge: "saturn", tipus: "gegant", gravetat: 0.916, diametre: "120.536 km", any: "29 anys", distancia: "1.432 milions de km" }, // Saturn
  { nom: "Urà", imatge: "ura", tipus: "gegant", gravetat: 0.889, diametre: "51.118 km", any: "84 anys", distancia: "2.867 milions de km" }, // Urà
  { nom: "Neptú", imatge: "neptu", tipus: "gegant", gravetat: 1.12, diametre: "49.528 km", any: "164 anys", distancia: "4.515 milions de km" } // Neptú
]; // Final de la llista

const llista = document.getElementById("llista-planetes"); // Llista on van les targetes
const campPes = document.getElementById("pes"); // Camp on s'escriu el pes
const errorPes = document.getElementById("error-pes"); // Lloc per al missatge d'error
const filtres = document.querySelectorAll(".filtre"); // Botons de filtre

// Crea una etiqueta amb text i l'afegeix a un element
function afegeix(pare, etiqueta, text) { // Inici de la funció afegeix
  const element = document.createElement(etiqueta); // Crea l'etiqueta
  element.textContent = text; // Hi posa el text
  pare.appendChild(element); // L'afegeix al pare
  return element; // La torna per si cal modificar-la
} // Final de la funció afegeix

// Crea la targeta completa d'un planeta
function creaTargeta(planeta) { // Inici de la funció creaTargeta
  const targeta = afegeix(llista, "li", ""); // Crea l'element de la llista
  targeta.className = "planeta"; // Li posa l'estil de targeta
  targeta.dataset.tipus = planeta.tipus; // Guarda si és rocós o gegant, per al filtre
  const imatge = afegeix(targeta, "img", ""); // Crea la imatge
  imatge.src = "../imatges/" + planeta.imatge + ".jpg"; // Indica el fitxer
  imatge.alt = "Fotografia de " + planeta.nom; // Text alternatiu
  const text = afegeix(targeta, "div", ""); // Crea la caixa del text
  text.className = "planeta-text"; // Li posa l'estil
  afegeix(text, "h2", planeta.nom); // Escriu el nom
  const pes = afegeix(text, "p", ""); // Crea el paràgraf del pes
  pes.className = "pes-planeta"; // Li posa l'estil
  pes.dataset.gravetat = planeta.gravetat; // Guarda la gravetat per fer el càlcul
  const dades = afegeix(text, "dl", ""); // Crea la llista de dades
  afegeix(dades, "dt", "Diàmetre"); // Nom de la primera dada
  afegeix(dades, "dd", planeta.diametre); // Valor de la primera dada
  afegeix(dades, "dt", "Un any dura"); // Nom de la segona dada
  afegeix(dades, "dd", planeta.any); // Valor de la segona dada
  afegeix(dades, "dt", "Del Sol"); // Nom de la tercera dada
  afegeix(dades, "dd", planeta.distancia); // Valor de la tercera dada
} // Final de la funció creaTargeta

// Recalcula el pes a tots els planetes
function actualitzaPes() { // Inici de la funció actualitzaPes
  const pes = Number(campPes.value); // Llegeix el pes i el passa a número
  if (pes < 1 || pes > 300) { // Si el valor no té sentit...
    errorPes.textContent = "Escriu un pes entre 1 i 300 kg."; // ...avisa
    return; // ...i no calcula res
  } // Final de la condició
  errorPes.textContent = ""; // Esborra l'avís anterior
  document.querySelectorAll(".pes-planeta").forEach(function (element) { // Per a cada planeta...
    const resultat = pes * Number(element.dataset.gravetat); // ...multiplica el pes per la gravetat
    element.textContent = resultat.toFixed(1).replace(".", ",") + " kg"; // ...i l'escriu amb coma decimal
  }); // Final del recorregut
} // Final de la funció actualitzaPes

// Mostra només els planetes del tipus triat
function filtra(esdeveniment) { // Inici de la funció filtra
  const tipus = esdeveniment.currentTarget.dataset.tipus; // Tipus del botó premut
  filtres.forEach(function (boto) { // Recorre els botons...
    boto.setAttribute("aria-pressed", boto === esdeveniment.currentTarget); // ...i marca només el premut
  }); // Final del recorregut
  document.querySelectorAll(".planeta").forEach(function (targeta) { // Recorre les targetes...
    targeta.hidden = tipus !== "tots" && targeta.dataset.tipus !== tipus; // ...i amaga les que no són del tipus triat
  }); // Final del recorregut
} // Final de la funció filtra

planetes.forEach(creaTargeta); // Crea les vuit targetes
actualitzaPes(); // Fa el primer càlcul amb el pes inicial
campPes.addEventListener("input", actualitzaPes); // Recalcula mentre s'escriu
filtres.forEach(function (boto) { // Per a cada filtre...
  boto.addEventListener("click", filtra); // ...escolta el clic
}); // Final del recorregut
document.getElementById("calculadora").addEventListener("submit", function (esdeveniment) { // Si es prem Intro...
  esdeveniment.preventDefault(); // ...evita que la pàgina es recarregui
}); // Final de l'esdeveniment

/* Simulador de contaminació lumínica: apaga estrelles segons el nivell de llum. */

const TOTAL_ESTRELLES = 400; // Quantes estrelles es dibuixen
const MAGNITUD_MAXIMA = 7.6; // Brillantor de l'estrella més feble que es veu en un cel perfecte

// Un element per nivell de l'escala de Bortle: nom, magnitud límit i què s'hi veu
const nivells = [ // Inici de la llista
  { nom: "1, cel excel·lent", limit: 7.6, text: "La Via Làctia és tan brillant que pot fer ombra. És un cel molt rar a Europa." }, // Nivell 1
  { nom: "2, cel molt fosc", limit: 7.1, text: "La Via Làctia es veu plena de detalls. És el cel d'una zona de muntanya aïllada." }, // Nivell 2
  { nom: "3, cel rural", limit: 6.6, text: "La Via Làctia encara es veu bé, però ja es nota claror a l'horitzó." }, // Nivell 3
  { nom: "4, entre rural i periurbà", limit: 6.1, text: "La Via Làctia perd el detall i es veuen cúpules de llum sobre els pobles." }, // Nivell 4
  { nom: "5, periurbà", limit: 5.6, text: "La Via Làctia és molt feble i només es veu quan és ben amunt." }, // Nivell 5
  { nom: "6, periurbà brillant", limit: 5.3, text: "La Via Làctia gairebé ha desaparegut. El cel és gris prop de l'horitzó." }, // Nivell 6
  { nom: "7, entre periurbà i urbà", limit: 5, text: "Tot el cel té un to gris. La Via Làctia ja no es veu." }, // Nivell 7
  { nom: "8, ciutat", limit: 4.5, text: "El cel és ataronjat i falten estrelles a moltes constel·lacions." }, // Nivell 8
  { nom: "9, centre d'una gran ciutat", limit: 4, text: "Només queden la Lluna, els planetes i les estrelles més brillants." } // Nivell 9
]; // Final de la llista

const cel = document.getElementById("cel"); // Caixa on es dibuixa el cel
const control = document.getElementById("llum"); // Control lliscant
const nivell = document.getElementById("nivell"); // Nom del nivell
const explicacio = document.getElementById("explicacio"); // Text explicatiu

// Crea una estrella en una posició a l'atzar
function creaEstrella() { // Inici de la funció creaEstrella
  const estrella = document.createElement("span"); // Crea l'element
  const magnitud = MAGNITUD_MAXIMA + 2 * Math.log10(Math.random()); // Brillantor a l'atzar: n'hi ha moltes de febles i poques de brillants
  const mida = Math.max(1.2, (8.5 - magnitud) * 0.75); // Com més brillant, més gran
  estrella.className = "estrella"; // Li posa l'estil
  estrella.dataset.magnitud = magnitud; // Guarda la brillantor per saber quan s'apaga
  estrella.style.left = Math.random() * 100 + "%"; // Posició horitzontal
  estrella.style.top = Math.random() * 88 + "%"; // Posició vertical, per sobre dels edificis
  estrella.style.width = Math.min(mida, 5) + "px"; // Amplada, amb un màxim de 5 píxels
  estrella.style.height = Math.min(mida, 5) + "px"; // Alçada igual que l'amplada
  cel.prepend(estrella); // L'afegeix darrere dels edificis
} // Final de la funció creaEstrella

// Actualitza el dibuix i els textos segons el control
function actualitzaCel() { // Inici de la funció actualitzaCel
  const posicio = Number(control.value) - 1; // El control va de 1 a 9 i la llista de 0 a 8
  const actual = nivells[posicio]; // Dades del nivell triat
  let visibles = 0; // Comptador d'estrelles que encara es veuen
  document.querySelectorAll(".estrella").forEach(function (estrella) { // Recorre totes les estrelles
    const esVeu = Number(estrella.dataset.magnitud) <= actual.limit; // Es veu si és prou brillant per a aquest cel
    estrella.classList.toggle("apagada", !esVeu); // Si no es veu, l'apaga
    if (esVeu) { // Si es veu...
      visibles++; // ...la compta
    } // Final de la condició
  }); // Final del recorregut
  cel.style.setProperty("--claror", posicio / 8); // Canvia el color del cel
  nivell.textContent = "nivell " + actual.nom; // Escriu el nom del nivell
  control.setAttribute("aria-valuetext", actual.nom); // El diu també als lectors de pantalla
  explicacio.textContent = "Es veuen " + visibles + " de " + TOTAL_ESTRELLES + " estrelles. " + actual.text; // Escriu el resultat
} // Final de la funció actualitzaCel

for (let i = 0; i < TOTAL_ESTRELLES; i++) { // Repeteix fins a tenir totes les estrelles
  creaEstrella(); // Crea una estrella
} // Final del bucle
control.addEventListener("input", actualitzaCel); // Actualitza mentre es mou el control
actualitzaCel(); // Dibuixa l'estat inicial

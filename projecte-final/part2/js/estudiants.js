/*
  PART 2 · Resolució dels exercicis amb les dades d'accidents de Barcelona.
  Es fa servir l'array global obj, que omple js/script.js en carregar el CSV.
  Cada línia porta un comentari que explica què fa.
*/

// Retorna la zona de resultats buida, a punt per escriure-hi
function preparaResultats(exercici) { // Inici de la funció preparaResultats
  const zona = document.getElementById("resultats"); // Busca la zona de resultats de la pàgina
  zona.replaceChildren(); // Esborra el resultat de l'exercici anterior
  zona.dataset.exercici = exercici; // Guarda el número d'exercici perquè el CSS li doni el seu color
  return zona; // Torna la zona perquè la funció que la demana hi escrigui
} // Final de la funció preparaResultats

// Crea una etiqueta HTML amb text i classe, i l'afegeix dins d'un altre element
function afegeixElement(pare, etiqueta, text, classe) { // Inici de la funció afegeixElement
  const element = document.createElement(etiqueta); // Crea l'etiqueta demanada (p, h3, strong...)
  element.textContent = text; // Hi posa el text
  element.className = classe; // Hi posa la classe CSS
  pare.appendChild(element); // L'afegeix al final de l'element pare
  return element; // Torna l'element creat per poder-lo modificar després
} // Final de la funció afegeixElement

// Mostra un número que puja de zero fins al valor final
function afegeixXifraAnimada(pare, valor) { // Inici de la funció afegeixXifraAnimada
  const xifra = afegeixElement(pare, "p", "", "xifra-gran"); // Crea la caixa de la xifra
  const visible = afegeixElement(xifra, "span", formataNumero(valor), ""); // Part que es veu i s'anima
  visible.setAttribute("aria-hidden", "true"); // Evita que el lector de pantalla llegeixi cada canvi
  afegeixElement(xifra, "span", formataNumero(valor), "nomes-lectors"); // Valor final per als lectors de pantalla
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { // Si l'usuari demana menys moviment...
    return; // ...deixa el valor final sense animar
  } // Final de la condició
  const durada = 800; // Durada de l'animació en mil·lisegons
  const inici = performance.now(); // Moment en què comença
  // Dibuixa un pas de l'animació
  function pas(ara) { // Inici de la funció pas
    const progres = Math.min(Math.max((ara - inici) / durada, 0), 1); // Part feta, de 0 a 1
    const suau = 1 - Math.pow(1 - progres, 3); // Va de pressa al principi i frena al final
    visible.textContent = formataNumero(Math.round(valor * suau)); // Escriu el número d'aquest moment
    if (progres < 1) { // Si encara no ha acabat...
      requestAnimationFrame(pas); // ...demana el pas següent
    } // Final de la condició
  } // Final de la funció pas
  requestAnimationFrame(pas); // Comença l'animació
} // Final de la funció afegeixXifraAnimada

// Comprova que hi hagi dades; si no n'hi ha, avisa l'usuari
function hiHaDades(zona) { // Inici de la funció hiHaDades
  if (obj.length === 0) { // Si l'array és buit, encara no s'ha carregat cap CSV
    afegeixElement(zona, "p", "Primer has de carregar el fitxer CSV de 2025.", "avis"); // Mostra l'avís
    return false; // Indica que no es pot continuar
  } // Final de la condició
  return true; // Indica que hi ha dades i es pot calcular
} // Final de la funció hiHaDades

// Escriu els números amb el punt de milers (8072 passa a ser 8.072)
function formataNumero(numero) { // Inici de la funció formataNumero
  return numero.toLocaleString("ca-ES", { useGrouping: "always" }); // Aplica el format català
} // Final de la funció formataNumero

// Dona un nom clar al districte; el codi -1 vol dir "no identificat"
function nomDistricte(codi, nom) { // Inici de la funció nomDistricte
  if (codi === -1) { // Si el codi és -1, el registre no té districte
    return "Districte desconegut (-1)"; // Torna un nom entenedor
  } // Final de la condició
  return nom; // En els altres casos torna el nom oficial
} // Final de la funció nomDistricte

// EXERCICI 2.1 · Nombre total de registres
function exercici01() { // Inici de la funció exercici01
  const zona = preparaResultats(1); // Buida la zona de resultats
  if (!hiHaDades(zona)) { // Si no hi ha dades carregades...
    return; // ...surt de la funció
  } // Final de la condició
  const total = obj.length; // Cada posició de l'array és un registre, per tant la mida és el total
  const any = document.getElementById("any").textContent; // Llegeix l'any que mostra la pàgina
  afegeixElement(zona, "h3", "Registres d'accident de l'any " + any, "titol-resultat"); // Escriu el títol
  afegeixXifraAnimada(zona, total); // Escriu el total en gran, amb animació
  afegeixElement(zona, "p", "Cada registre és una causa atribuïda a un conductor: un accident amb dues causes hi surt dues vegades.", "nota"); // Aclareix què es compta
} // Final de la funció exercici01

// EXERCICI 2.2 · Dia de la setmana amb més accidents
function exercici02() { // Inici de la funció exercici02
  const zona = preparaResultats(2); // Buida la zona de resultats
  if (!hiHaDades(zona)) { // Si no hi ha dades carregades...
    return; // ...surt de la funció
  } // Final de la condició
  const dies = ["Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte", "Diumenge"]; // Noms dels dies, en ordre
  const comptadors = [0, 0, 0, 0, 0, 0, 0]; // Un comptador a zero per a cada dia
  for (let i = 0; i < obj.length; i++) { // Recorre tots els registres
    const posicio = dies.indexOf(obj[i].diaSet); // Busca la posició del dia dins de la llista
    if (posicio !== -1) { // Si el dia existeix a la llista...
      comptadors[posicio]++; // ...suma un accident al seu comptador
    } // Final de la condició
  } // Final del bucle
  let maxim = 0; // Posició del dia amb més accidents; comença per dilluns
  for (let i = 1; i < comptadors.length; i++) { // Compara la resta de dies
    if (comptadors[i] > comptadors[maxim]) { // Si aquest dia en té més que el màxim actual...
      maxim = i; // ...passa a ser el nou màxim
    } // Final de la condició
  } // Final del bucle
  afegeixElement(zona, "h3", "Dia de la setmana amb més accidents", "titol-resultat"); // Escriu el títol
  afegeixElement(zona, "p", dies[maxim], "xifra-gran"); // Escriu el nom del dia guanyador
  afegeixElement(zona, "p", formataNumero(comptadors[maxim]) + " registres", "nota"); // Escriu quants en té
  const llista = afegeixElement(zona, "ul", "", "llista-barres"); // Crea la llista per comparar els set dies
  for (let i = 0; i < dies.length; i++) { // Recorre els set dies
    afegeixBarra(llista, dies[i], comptadors[i], comptadors[maxim], i === maxim); // Afegeix la barra de cada dia
  } // Final del bucle
} // Final de la funció exercici02

// Afegeix a una llista un element amb nom, barra proporcional i total
function afegeixBarra(llista, nom, valor, valorMaxim, destacat) { // Inici de la funció afegeixBarra
  const element = afegeixElement(llista, "li", "", "fila-barra"); // Crea l'element de la llista
  afegeixElement(element, "span", nom, "nom-barra"); // Hi escriu el nom
  const barra = afegeixElement(element, "span", "", "barra"); // Hi afegeix la barra de color
  barra.style.setProperty("--mida", (valor / valorMaxim) * 100 + "%"); // Calcula l'amplada respecte del valor més alt
  afegeixElement(element, "strong", formataNumero(valor), "valor-barra"); // Hi escriu el total
  if (destacat) { // Si és el valor més alt...
    element.classList.add("destacat"); // ...el marca amb un color diferent
  } // Final de la condició
} // Final de la funció afegeixBarra

// EXERCICI 2.3 · Accidents per districte en una llista HTML
function exercici03() { // Inici de la funció exercici03
  const zona = preparaResultats(3); // Buida la zona de resultats
  if (!hiHaDades(zona)) { // Si no hi ha dades carregades...
    return; // ...surt de la funció
  } // Final de la condició
  const totals = { "-1": 0 }; // Comptadors per codi; el -1 hi és sempre, encara que valgui zero
  const noms = { "-1": "" }; // Noms dels districtes per codi
  for (let i = 0; i < obj.length; i++) { // Recorre tots els registres
    const codi = obj[i].nDist; // Agafa el codi de districte del registre
    if (totals[codi] === undefined) { // Si és el primer cop que surt aquest districte...
      totals[codi] = 0; // ...crea el seu comptador
      noms[codi] = obj[i].districte; // ...i en guarda el nom
    } // Final de la condició
    totals[codi]++; // Suma un accident al districte
  } // Final del bucle
  const codis = Object.keys(totals).map(Number); // Obté la llista de codis i els passa a número
  codis.sort(function (a, b) { return totals[b] - totals[a]; }); // Ordena de més a menys accidents
  afegeixElement(zona, "h3", "Accidents per districte", "titol-resultat"); // Escriu el títol
  const llista = afegeixElement(zona, "ul", "", "llista-barres"); // Crea la llista HTML
  for (let i = 0; i < codis.length; i++) { // Recorre els districtes ordenats
    const codi = codis[i]; // Agafa el codi que toca
    afegeixBarra(llista, nomDistricte(codi, noms[codi]), totals[codi], totals[codis[0]], i === 0); // Afegeix la fila del districte
  } // Final del bucle
  if (totals[-1] === 0) { // Si no hi ha cap registre sense districte...
    afegeixElement(zona, "p", "En aquest fitxer no hi ha cap registre sense districte identificat.", "nota"); // ...ho explica
  } // Final de la condició
} // Final de la funció exercici03

// EXERCICI 2.4 · Total del districte triat al selector
function exercici04() { // Inici de la funció exercici04
  creaFormulari(); // Funció del professorat que crea el selector de districtes
  const selector = document.getElementById("districtes"); // Busca el selector acabat de crear
  if (selector === null) { // Si no existeix és que no hi ha dades carregades...
    return; // ...i surt (creaFormulari ja mostra l'avís)
  } // Final de la condició
  const zona = document.getElementById("resultats"); // Busca la zona de resultats
  zona.dataset.exercici = 4; // Guarda el número d'exercici perquè el CSS li doni el seu color
  const targeta = afegeixElement(zona, "div", "", "targeta-districte"); // Crea la targeta on sortirà el total
  // Compta i mostra els accidents del districte seleccionat
  function mostraTotal() { // Inici de la funció mostraTotal
    let total = 0; // Comptador a zero
    for (let i = 0; i < obj.length; i++) { // Recorre tots els registres
      if (obj[i].districte === selector.value) { // Si el registre és del districte triat...
        total++; // ...el suma
      } // Final de la condició
    } // Final del bucle
    const percentatge = (total / obj.length) * 100; // Calcula quina part del total representa
    const nom = selector.options[selector.selectedIndex].textContent; // Llegeix el nom visible de l'opció triada
    targeta.replaceChildren(); // Esborra el resultat del districte anterior
    afegeixElement(targeta, "h3", nom, "titol-resultat"); // Escriu el nom del districte
    afegeixXifraAnimada(targeta, total); // Escriu el total amb animació
    afegeixElement(targeta, "p", percentatge.toFixed(1).replace(".", ",") + " % dels registres de la ciutat", "nota"); // Escriu el percentatge amb coma decimal
  } // Final de la funció mostraTotal
  selector.addEventListener("change", mostraTotal); // Cada cop que canvia el selector, recalcula
  mostraTotal(); // Mostra el primer districte sense haver d'esperar cap canvi
} // Final de la funció exercici04

// Connecta cada enllaç del menú amb la seva funció
document.getElementById("exer01").addEventListener("click", exercici01); // Clic a l'exercici 1
document.getElementById("exer02").addEventListener("click", exercici02); // Clic a l'exercici 2
document.getElementById("exer03").addEventListener("click", exercici03); // Clic a l'exercici 3
document.getElementById("exer04").addEventListener("click", exercici04); // Clic a l'exercici 4

// Deixa enfonsat el botó de l'exercici que s'està mirant
const enllacos = document.querySelectorAll(".llista-exercicis a"); // Els quatre botons del menú
enllacos.forEach(function (enllac) { // Per a cada botó...
  enllac.addEventListener("click", function () { // ...quan s'hi fa clic
    enllacos.forEach(function (altre) { // Recorre tots els botons...
      altre.setAttribute("aria-current", altre === enllac); // ...i marca només el que s'ha premut
    }); // Final del recorregut
  }); // Final de l'esdeveniment
}); // Final del recorregut

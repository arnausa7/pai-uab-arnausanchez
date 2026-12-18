/*
  PART 1 · Formulari amb validacions progressives.
  No es fa servir cap expressió regular: els textos es revisen caràcter a caràcter.
*/

const formulari = document.getElementById("formulari"); // Formulari sencer
const resum = document.getElementById("resum"); // Secció del resum final
const dadesResum = document.getElementById("dades-resum"); // Llista on s'escriuen les dades del resum

// Camps en l'ordre en què s'han d'omplir, cadascun amb la funció que el valida
const camps = [ // Inici de la llista
  { id: "nom", valida: validaNom }, // Nom i cognoms
  { id: "edat", valida: validaEdat }, // Rang d'edats
  { id: "codi-postal", valida: validaCodiPostal }, // Codi postal
  { id: "correu", valida: validaCorreu }, // Correu electrònic
  { id: "contrasenya", valida: validaContrasenya }, // Contrasenya
  { id: "confirmacio", valida: validaConfirmacio }, // Repetició de la contrasenya
  { id: "privacitat", valida: validaPrivacitat } // Casella de privacitat
]; // Final de la llista de camps

// ---------- Funcions petites per revisar caràcters ----------

// Diu si un caràcter és un número del 0 al 9
function esDigit(caracter) { // Inici de la funció esDigit
  return caracter >= "0" && caracter <= "9"; // Compara segons l'ordre dels caràcters
} // Final de la funció esDigit

// Diu si un caràcter és una lletra majúscula (també amb accent)
function esMajuscula(caracter) { // Inici de la funció esMajuscula
  return caracter !== caracter.toLowerCase(); // Si canvia en passar-la a minúscula, era majúscula
} // Final de la funció esMajuscula

// Diu si un caràcter és una lletra minúscula (també amb accent)
function esMinuscula(caracter) { // Inici de la funció esMinuscula
  return caracter !== caracter.toUpperCase(); // Si canvia en passar-la a majúscula, era minúscula
} // Final de la funció esMinuscula

// Posa en majúscula la primera lletra de cada paraula
function posaMajuscules(text) { // Inici de la funció posaMajuscules
  let resultat = ""; // Aquí es va construint el text nou
  for (let i = 0; i < text.length; i++) { // Recorre el text lletra a lletra
    if (i === 0 || text[i - 1] === " ") { // Si és la primera lletra o ve després d'un espai...
      resultat += text[i].toUpperCase(); // ...l'afegeix en majúscula
    } else { // En qualsevol altre cas...
      resultat += text[i]; // ...l'afegeix tal com està
    } // Final de la condició
  } // Final del bucle
  return resultat; // Torna el text corregit
} // Final de la funció posaMajuscules

// ---------- Validacions: tornen "" si és correcte o el missatge d'error ----------

// Valida el nom: cal un nom i almenys un cognom, sense números
function validaNom() { // Inici de la funció validaNom
  const text = document.getElementById("nom").value.trim(); // Llegeix el nom sense espais als extrems
  if (text === "") { // Si no hi ha res escrit...
    return "Escriu el teu nom i cognoms."; // ...demana el nom
  } // Final de la condició
  for (let i = 0; i < text.length; i++) { // Revisa cada caràcter
    if (esDigit(text[i])) { // Si troba un número...
      return "El nom no pot contenir números."; // ...avisa
    } // Final de la condició
  } // Final del bucle
  if (!text.includes(" ")) { // Si no hi ha cap espai, només hi ha una paraula
    return "Falta almenys un cognom."; // Demana el cognom
  } // Final de la condició
  return ""; // El nom és correcte
} // Final de la funció validaNom

// Valida que s'hagi triat un rang d'edat
function validaEdat() { // Inici de la funció validaEdat
  if (document.getElementById("edat").value === "") { // L'opció inicial té el valor buit
    return "Selecciona un rang d'edat."; // Demana una opció
  } // Final de la condició
  return ""; // L'opció és correcta
} // Final de la funció validaEdat

// Valida que el codi postal tingui exactament cinc dígits
function validaCodiPostal() { // Inici de la funció validaCodiPostal
  const codi = document.getElementById("codi-postal").value; // Llegeix el codi
  for (let i = 0; i < codi.length; i++) { // Revisa cada caràcter
    if (!esDigit(codi[i])) { // Si no és un número...
      return "El codi postal només pot tenir números."; // ...avisa
    } // Final de la condició
  } // Final del bucle
  if (codi.length !== 5) { // Si no en té cinc...
    return "El codi postal ha de tenir 5 dígits (n'hi ha " + codi.length + ")."; // ...diu quants n'hi ha
  } // Final de la condició
  return ""; // El codi és correcte
} // Final de la funció validaCodiPostal

// Valida el correu: una sola @ i almenys un punt després
function validaCorreu() { // Inici de la funció validaCorreu
  const correu = document.getElementById("correu").value.trim(); // Llegeix el correu
  let arroves = 0; // Comptador d'arroves
  for (let i = 0; i < correu.length; i++) { // Revisa cada caràcter
    if (correu[i] === "@") { // Si és una arrova...
      arroves++; // ...la compta
    } // Final de la condició
  } // Final del bucle
  if (arroves !== 1) { // Si no n'hi ha exactament una...
    return "El correu ha de tenir una sola @."; // ...avisa
  } // Final de la condició
  if (correu.includes(" ")) { // Si hi ha espais...
    return "El correu no pot tenir espais."; // ...avisa
  } // Final de la condició
  const posicio = correu.indexOf("@"); // Busca on és l'arrova
  const domini = correu.slice(posicio + 1); // Agafa el text que hi ha després de l'arrova
  if (posicio === 0) { // Si l'arrova és el primer caràcter...
    return "Falta el text d'abans de la @."; // ...avisa
  } // Final de la condició
  if (!domini.includes(".")) { // Si no hi ha cap punt després de l'arrova...
    return "Hi ha d'haver un punt després de la @ (per exemple, uab.cat)."; // ...avisa
  } // Final de la condició
  if (domini.startsWith(".") || domini.endsWith(".")) { // Si el punt no separa dues paraules...
    return "El punt ha d'anar entre dues paraules (per exemple, uab.cat)."; // ...avisa
  } // Final de la condició
  return ""; // El correu és correcte
} // Final de la funció validaCorreu

// Valida la contrasenya i diu tot el que hi falta
function validaContrasenya() { // Inici de la funció validaContrasenya
  const text = document.getElementById("contrasenya").value; // Llegeix la contrasenya
  const signes = "!@#$%&?"; // Signes especials acceptats
  let majuscules = 0; // Comptador de majúscules
  let minuscules = 0; // Comptador de minúscules
  let digits = 0; // Comptador de números
  let especials = 0; // Comptador de signes especials
  for (let i = 0; i < text.length; i++) { // Revisa cada caràcter
    if (esDigit(text[i])) { // Si és un número...
      digits++; // ...el compta
    } else if (signes.includes(text[i])) { // Si és un dels signes acceptats...
      especials++; // ...el compta
    } else if (esMajuscula(text[i])) { // Si és una majúscula...
      majuscules++; // ...la compta
    } else if (esMinuscula(text[i])) { // Si és una minúscula...
      minuscules++; // ...la compta
    } // Final de les condicions
  } // Final del bucle
  const falten = []; // Llista del que encara falta
  if (text.length < 8) { falten.push("8 caràcters"); } // Comprova la llargada
  if (majuscules < 1) { falten.push("una majúscula"); } // Comprova les majúscules
  if (minuscules < 1) { falten.push("una minúscula"); } // Comprova les minúscules
  if (digits < 2) { falten.push("dos dígits"); } // Comprova els números
  if (especials < 1) { falten.push("un signe (" + signes + ")"); } // Comprova els signes
  if (falten.length > 0) { // Si falta alguna cosa...
    return "Encara falta: " + falten.join(", ") + "."; // ...ho ensenya tot junt
  } // Final de la condició
  return ""; // La contrasenya és correcta
} // Final de la funció validaContrasenya

// Valida que les dues contrasenyes siguin iguals
function validaConfirmacio() { // Inici de la funció validaConfirmacio
  const original = document.getElementById("contrasenya").value; // Llegeix la primera contrasenya
  const repetida = document.getElementById("confirmacio").value; // Llegeix la segona
  if (repetida === "") { // Si encara no s'ha repetit...
    return "Torna a escriure la contrasenya."; // ...la demana
  } // Final de la condició
  if (repetida !== original) { // Si són diferents...
    return "Les contrasenyes no coincideixen."; // ...avisa
  } // Final de la condició
  return ""; // Coincideixen
} // Final de la funció validaConfirmacio

// Valida que s'hagi acceptat la política de privacitat
function validaPrivacitat() { // Inici de la funció validaPrivacitat
  if (!document.getElementById("privacitat").checked) { // Si la casella no està marcada...
    return "Has d'acceptar la política de privacitat per enviar el formulari."; // ...avisa
  } // Final de la condició
  return ""; // Està acceptada
} // Final de la funció validaPrivacitat

// ---------- Funcions que canvien la pàgina ----------

// Valida un camp i en mostra el missatge i el color; torna true si és correcte
function mostraValidacio(camp) { // Inici de la funció mostraValidacio
  const element = document.getElementById(camp.id); // Busca el camp
  const missatge = camp.valida(); // Executa la seva validació
  document.getElementById("error-" + camp.id).textContent = missatge; // Escriu el missatge a sota
  element.classList.toggle("incorrecte", missatge !== ""); // Vora vermella si hi ha error
  element.classList.toggle("correcte", missatge === ""); // Vora verda si és correcte
  element.setAttribute("aria-invalid", missatge !== ""); // Avisa els lectors de pantalla
  return missatge === ""; // Indica si el camp és correcte
} // Final de la funció mostraValidacio

// Desbloqueja cada camp només si tots els anteriors són correctes
function actualitzaBloqueig() { // Inici de la funció actualitzaBloqueig
  let anteriorsCorrectes = true; // El primer camp sempre està disponible
  for (let i = 0; i < camps.length; i++) { // Recorre els camps en ordre
    document.getElementById(camps[i].id).disabled = !anteriorsCorrectes; // Bloqueja el camp si n'hi ha cap d'anterior malament
    if (camps[i].valida() !== "") { // Si aquest camp no és correcte...
      anteriorsCorrectes = false; // ...els següents quedaran bloquejats
    } // Final de la condició
  } // Final del bucle
} // Final de la funció actualitzaBloqueig

// Esborra el missatge i els colors d'un camp
function netejaCamp(camp) { // Inici de la funció netejaCamp
  const element = document.getElementById(camp.id); // Busca el camp
  element.classList.remove("correcte", "incorrecte"); // Treu els colors
  element.removeAttribute("aria-invalid"); // Treu l'avís per a lectors de pantalla
  document.getElementById("error-" + camp.id).textContent = ""; // Esborra el missatge
} // Final de la funció netejaCamp

// S'executa cada vegada que canvia un camp
function gestionaCanvi(camp) { // Inici de la funció gestionaCanvi
  resum.hidden = true; // Amaga el resum antic, perquè les dades ja no són les mateixes
  mostraValidacio(camp); // Valida el camp que s'ha canviat
  if (camp.id === "contrasenya" && document.getElementById("confirmacio").value !== "") { // Si canvia la contrasenya i ja estava repetida...
    mostraValidacio(camps[5]); // ...torna a comprovar que coincideixin
  } // Final de la condició
  actualitzaBloqueig(); // Bloqueja o desbloqueja els camps següents
} // Final de la funció gestionaCanvi

// Afegeix una dada (nom i valor) al resum
function afegeixAlResum(titol, valor) { // Inici de la funció afegeixAlResum
  const nomDada = document.createElement("dt"); // Crea l'etiqueta del nom de la dada
  nomDada.textContent = titol; // Hi escriu el nom
  const valorDada = document.createElement("dd"); // Crea l'etiqueta del valor
  valorDada.textContent = valor; // Hi escriu el valor
  dadesResum.append(nomDada, valorDada); // Afegeix les dues a la llista
} // Final de la funció afegeixAlResum

// Mostra la confirmació amb les dades, sense la contrasenya
function mostraResum() { // Inici de la funció mostraResum
  dadesResum.replaceChildren(); // Esborra un resum anterior
  afegeixAlResum("Nom i cognoms", document.getElementById("nom").value.trim()); // Afegeix el nom
  afegeixAlResum("Edat", document.getElementById("edat").value); // Afegeix l'edat
  afegeixAlResum("Codi postal", document.getElementById("codi-postal").value); // Afegeix el codi postal
  afegeixAlResum("Correu", document.getElementById("correu").value.trim()); // Afegeix el correu
  afegeixAlResum("Contrasenya", "Correcta (no es mostra)"); // Confirma la contrasenya sense ensenyar-la
  afegeixAlResum("Privacitat", "Acceptada"); // Confirma la privacitat
  resum.hidden = false; // Fa visible el resum
  resum.focus(); // Porta l'usuari fins al resum
} // Final de la funció mostraResum

// Comprova tot el formulari quan es prem Enviar
function enviaFormulari(esdeveniment) { // Inici de la funció enviaFormulari
  esdeveniment.preventDefault(); // Evita que el navegador recarregui la pàgina
  for (let i = 0; i < camps.length; i++) { // Recorre tots els camps en ordre
    if (!mostraValidacio(camps[i])) { // Si en troba un d'incorrecte...
      resum.hidden = true; // ...amaga el resum
      document.getElementById(camps[i].id).focus(); // ...porta l'usuari al camp que ha de corregir
      return; // ...i no continua
    } // Final de la condició
  } // Final del bucle
  mostraResum(); // Si tot és correcte, mostra la confirmació
} // Final de la funció enviaFormulari

// Restableix tot quan es prem Esborrar
function esborraFormulari() { // Inici de la funció esborraFormulari
  camps.forEach(netejaCamp); // Neteja missatges i colors de tots els camps
  resum.hidden = true; // Amaga el resum
  dadesResum.replaceChildren(); // Esborra les dades del resum
  document.querySelectorAll(".mostrar").forEach(amagaContrasenya); // Torna a ocultar les contrasenyes
  setTimeout(actualitzaBloqueig, 0); // Espera que el navegador buidi els camps i torna a bloquejar-los
} // Final de la funció esborraFormulari

// Oculta el text de la contrasenya d'un botó
function amagaContrasenya(boto) { // Inici de la funció amagaContrasenya
  document.getElementById(boto.dataset.camp).type = "password"; // El camp torna a mostrar punts
  boto.textContent = "Mostrar"; // El botó torna al text inicial
} // Final de la funció amagaContrasenya

// Alterna entre mostrar i ocultar la contrasenya
function canviaVisibilitat(esdeveniment) { // Inici de la funció canviaVisibilitat
  const boto = esdeveniment.currentTarget; // Botó que s'ha premut
  const camp = document.getElementById(boto.dataset.camp); // Camp associat al botó
  if (camp.type === "password") { // Si ara està ocult...
    camp.type = "text"; // ...mostra el text
    boto.textContent = "Ocultar"; // ...i canvia el botó
  } else { // Si ara es veu...
    amagaContrasenya(boto); // ...l'oculta
  } // Final de la condició
} // Final de la funció canviaVisibilitat

// ---------- Esdeveniments ----------

camps.forEach(function (camp) { // Per a cada camp del formulari...
  const element = document.getElementById(camp.id); // ...busca l'element
  element.addEventListener("input", function () { gestionaCanvi(camp); }); // Valida mentre l'usuari escriu o tria
  element.addEventListener("blur", function () { mostraValidacio(camp); }); // Valida també en sortir del camp
}); // Final del recorregut

document.getElementById("nom").addEventListener("input", function (esdeveniment) { // Mentre s'escriu el nom...
  const element = esdeveniment.target; // ...agafa el camp
  const cursor = element.selectionStart; // ...recorda on era el cursor
  element.value = posaMajuscules(element.value); // ...posa les majúscules
  element.setSelectionRange(cursor, cursor); // ...i torna el cursor al seu lloc
}); // Final de l'esdeveniment

document.querySelectorAll(".mostrar").forEach(function (boto) { // Per a cada botó de mostrar...
  boto.addEventListener("click", canviaVisibilitat); // ...escolta el clic
}); // Final del recorregut

formulari.addEventListener("submit", enviaFormulari); // Escolta l'enviament
formulari.addEventListener("reset", esborraFormulari); // Escolta el botó Esborrar
actualitzaBloqueig(); // En obrir la pàgina només deixa lliure el primer camp

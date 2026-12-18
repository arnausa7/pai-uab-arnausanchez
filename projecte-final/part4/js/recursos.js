/* Pàgina Preguntes i recursos: respostes desplegables. */

document.querySelectorAll(".pregunta button").forEach(function (boto) { // Per a cada pregunta...
  boto.addEventListener("click", function () { // ...quan s'hi fa clic
    const tancada = boto.getAttribute("aria-expanded") === "false"; // Mira si ara està tancada
    boto.setAttribute("aria-expanded", tancada); // Si estava tancada passa a oberta, i al revés
    document.getElementById(boto.getAttribute("aria-controls")).hidden = !tancada; // Mostra o amaga la resposta
  }); // Final de l'esdeveniment
}); // Final del recorregut

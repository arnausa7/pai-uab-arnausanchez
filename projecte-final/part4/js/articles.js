/* Pàgina Articles: filtre per categoria i articles desplegables. */

const articles = document.querySelectorAll(".article"); // Tots els articles
const filtres = document.querySelectorAll(".filtre"); // Botons de categoria
const recompte = document.getElementById("recompte"); // Text amb el nombre d'articles

// Mostra només els articles d'una categoria
function filtraArticles(categoria) { // Inici de la funció filtraArticles
  let visibles = 0; // Comptador d'articles que es veuen
  articles.forEach(function (article) { // Recorre els articles
    const coincideix = categoria === "totes" || article.dataset.categoria === categoria; // Mira si és de la categoria triada
    article.hidden = !coincideix; // Amaga els que no coincideixen
    if (coincideix) { // Si coincideix...
      visibles++; // ...el compta
    } // Final de la condició
  }); // Final del recorregut
  filtres.forEach(function (boto) { // Recorre els botons...
    boto.setAttribute("aria-pressed", boto.dataset.categoria === categoria); // ...i marca el de la categoria activa
  }); // Final del recorregut
  recompte.textContent = visibles === 1 ? "1 article" : visibles + " articles"; // Escriu quants se'n veuen
} // Final de la funció filtraArticles

// Obre o tanca el text d'un article
function canviaArticle(boto, obre) { // Inici de la funció canviaArticle
  document.getElementById(boto.getAttribute("aria-controls")).hidden = !obre; // Mostra o amaga el text
  boto.setAttribute("aria-expanded", obre); // Ho comunica als lectors de pantalla
  boto.textContent = obre ? "Tancar l'article" : "Llegir l'article"; // Canvia el text del botó
} // Final de la funció canviaArticle

// Obre l'article indicat a l'adreça (per exemple, articles.html#saturn-anells)
function obreDesDeAdreca() { // Inici de la funció obreDesDeAdreca
  const article = document.getElementById(location.hash.slice(1)); // Busca l'article pel seu identificador
  if (article !== null && article.classList.contains("article")) { // Si existeix i és un article...
    filtraArticles("totes"); // ...treu el filtre perquè es vegi
    canviaArticle(article.querySelector(".llegir"), true); // ...l'obre
    article.scrollIntoView(); // ...i hi porta la pantalla
  } // Final de la condició
} // Final de la funció obreDesDeAdreca

filtres.forEach(function (boto) { // Per a cada botó de categoria...
  boto.addEventListener("click", function () { filtraArticles(boto.dataset.categoria); }); // ...filtra en fer clic
}); // Final del recorregut
document.querySelectorAll(".llegir").forEach(function (boto) { // Per a cada botó de llegir...
  boto.addEventListener("click", function () { canviaArticle(boto, boto.getAttribute("aria-expanded") === "false"); }); // ...obre o tanca l'article
}); // Final del recorregut
window.addEventListener("hashchange", obreDesDeAdreca); // Reacciona si canvia l'adreça
filtraArticles("totes"); // Comença mostrant tots els articles
obreDesDeAdreca(); // Obre l'article de l'adreça, si n'hi ha

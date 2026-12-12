import { rechercherFilms } from "./api.js";
import { creerCarteFilm } from "./ui.js";

const champ = document.querySelector("#recherche");
const liste = document.querySelector("#liste-films");
const bouton = document.querySelector("#charger-plus");
const message = document.querySelector("#message");

let texteCourant = "";
let page = 1;
let nombreAffiches = 0;
let numeroRecherche = 0;      // identifie la recherche 
let chargementEnCours = false; // pour le bouton charger plus

//met l'écran à zéro avant une nouvelle recherche
function reinitialiser() {
  liste.innerHTML = "";
  message.textContent = "";
  bouton.classList.add("cache");
  page = 1;
  nombreAffiches = 0;
}

//ajoute à la liste
async function chargerPage() {
  const monNumero = numeroRecherche;
  const texte = texteCourant;

  try {
    const resultat = await rechercherFilms(texte, page, null);

    // si une recherche plus récente a été lancée entre-temps on ignore cette réponse
    if (monNumero === numeroRecherche) {
      if (resultat.total === 0) {
        message.textContent = "Aucun film trouvé pour « " + texte + " ».";
      } else {
        resultat.films.forEach((film) => {
          liste.appendChild(creerCarteFilm(film, false));
        });
        nombreAffiches = nombreAffiches + resultat.films.length;

        if (nombreAffiches >= resultat.total) {
          bouton.classList.add("cache");
        } else {
          bouton.classList.remove("cache");
          page = page + 1;
        }
      }
    }
  } catch (erreur) {
    if (monNumero === numeroRecherche) {
      if (erreur.message === "Too many results.") {
        message.textContent = "Trop de résultats, précise ta recherche.";
      } else {
        message.textContent = "Erreur de recherche : " + erreur.message;
      }
    }
  }
}

// lance une nouvelle recherche
function lancerRecherche() {
  numeroRecherche = numeroRecherche + 1;
  chargementEnCours = false;
  reinitialiser();

  texteCourant = champ.value;
  if (texteCourant.length < 3) {
    message.textContent = "Tape au moins 3 caractères pour lancer la recherche.";  // au moins de 3 caractères sinon il y a trop de résultats
    return;
  }

  chargerPage();
}

async function chargerPlus() {
  if (chargementEnCours) {
    return;
  }
  chargementEnCours = true;
  await chargerPage();
  chargementEnCours = false;
}

// pour ne pas envoyer une requête a chaque lettre, on utilise _.debounce de Lodash la recherche part seulement quand l'utilisateur arrête de taper pendant 400 ms.
const rechercheRetardee = _.debounce(lancerRecherche, 400);

champ.addEventListener("input", rechercheRetardee);
bouton.addEventListener("click", chargerPlus);
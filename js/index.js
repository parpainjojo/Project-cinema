const API_KEY = "8c3de019";

const reponse = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=transformers`);
const donnees = await reponse.json();
console.log(donnees);

import { obtenirFilmParTitre, rechercherFilms } from "./api.js";
import { creerCarteFilm } from "./ui.js";

// Titre tendances
const TITRES_TENDANCE = [
  "Dune: Part Two",
  "Inside Out 2",
  "Kung Fu Panda 4",
  "Despicable Me 4",
  "Furiosa: A Mad Max Saga",
  "Godzilla x Kong: The New Empire",
];

const liste = document.querySelector("#liste-films");
const bouton = document.querySelector("#charger-plus");
const message = document.querySelector("#message");

const dejaAffiches = []; //films déjà à l'écran
let page = 1;
let chargementEnCours = false;

// Ajoute une carte
function ajouterFilm(film, avecResume) {
  const dejaLa = dejaAffiches.some((id) => id === film.imdbID);
  if (dejaLa) {
    return;
  }
  dejaAffiches.push(film.imdbID);
  liste.appendChild(creerCarteFilm(film, avecResume));
}

async function chargerTendances() {
  const promesses = TITRES_TENDANCE.map((titre) => obtenirFilmParTitre(titre));
  const resultats = await Promise.allSettled(promesses);

  resultats.forEach((resultat) => {
    if (resultat.status === "fulfilled") {
      ajouterFilm(resultat.value, true); // true : avec le petit résumé
    }
  });

  if (dejaAffiches.length === 0) {
    message.textContent = "Impossible de charger les films tendances.";
  }
}

async function chargerPlus() {
  if (chargementEnCours) {
    return;
  }
  chargementEnCours = true;
  message.textContent = "";

  try {
    const resultat = await rechercherFilms("les", page, 2024);

    resultat.films.forEach((film) => {
      ajouterFilm(film, false); //résumé
    });

    //page suivante
    if (page * 10 >= resultat.total) {
      bouton.classList.add("cache");
      message.textContent = "Tous les films de 2024 ont été chargés.";
    } else {
      page = page + 1;
    }
  } catch (erreur) {
    message.textContent = "Erreur de chargement : " + erreur.message;
  }

  chargementEnCours = false;
}

bouton.addEventListener("click", chargerPlus);
chargerTendances();



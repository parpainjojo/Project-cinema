import { obtenirFilm } from "./api.js";
import { formaterDateFr, posterOuDefaut } from "./utils.js";

const message = document.querySelector("#message");
const detail = document.querySelector("#detail");
const titre = document.querySelector("#titre");
const poster = document.querySelector("#poster");
const resume = document.querySelector("#resume");
const genre = document.querySelector("#genre");
const acteurs = document.querySelector("#acteurs");
const notes = document.querySelector("#notes");
const dvd = document.querySelector("#dvd");

async function afficherFilm() {
  // Lire l'identifiant du film
  const id = localStorage.getItem("filmId");
  if (id === null) {
    message.textContent = "Aucun film sélectionné. Retourne à l'accueil ou à la recherche.";
    return;
  }

  try {
    // Récupérer le film 
    const film = await obtenirFilm(id);

    // Remplir
    document.title = film.Title;
    titre.textContent = film.Title;
    poster.setAttribute("src", posterOuDefaut(film.Poster));
    poster.setAttribute("alt", "Affiche de " + film.Title);
    resume.textContent = film.Plot;
    genre.textContent = film.Genre;
    acteurs.textContent = film.Actors;
    dvd.textContent = formaterDateFr(film.DVD);

    //les notes
    film.Ratings.forEach((note) => {
      const li = document.createElement("li");
      li.textContent = `${note.Source} : ${note.Value}`;
      notes.appendChild(li);
    });

    //Afficher
    message.classList.add("cache");
    detail.classList.remove("cache");
  } catch (erreur) {
    message.textContent = "Impossible de charger le film (" + erreur.message + ").";
  }
}

afficherFilm();
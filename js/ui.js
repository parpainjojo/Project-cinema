import { posterOuDefaut } from "./utils.js";

export function creerCarteFilm(film, avecResume) {
  const carte = document.createElement("article");
  carte.classList.add("carte-film");

  const img = document.createElement("img");
  img.setAttribute("src", posterOuDefaut(film.Poster));
  img.setAttribute("alt", "Affiche de " + film.Title);

  const titre = document.createElement("h3");
  titre.textContent = film.Title;

  const lien = document.createElement("a");
  lien.setAttribute("href", "movie.html");
  lien.textContent = "En savoir plus";
  lien.addEventListener("click", () => {
    localStorage.setItem("filmId", film.imdbID);
  });

  carte.appendChild(img);
  carte.appendChild(titre);

  if (avecResume && film.Plot && film.Plot !== "N/A") {
    const resume = document.createElement("p");
    resume.textContent = film.Plot;
    carte.appendChild(resume);
  }

  carte.appendChild(lien);
  return carte;
}
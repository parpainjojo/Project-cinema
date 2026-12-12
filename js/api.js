const API_KEY = "8c3de019";
const BASE_URL = "https://www.omdbapi.com/";

// Détail complet d'un film 
export async function obtenirFilm(id) {
  const reponse = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  if (reponse.status !== 200) {
    throw new Error("Erreur HTTP " + reponse.status);
  }
  const data = await reponse.json();
  if (data.Response === "False") {
    throw new Error(data.Error);
  }
  return data;
}

// Détail d'un film par titre exact 
export async function obtenirFilmParTitre(titre) {
  const reponse = await fetch(`${BASE_URL}?apikey=${API_KEY}&t=${titre}`);
  if (reponse.status !== 200) {
    throw new Error("Erreur HTTP " + reponse.status);
  }
  const data = await reponse.json();
  if (data.Response === "False") {
    throw new Error(data.Error);
  }
  return data;
}

// Recherche par mot-clé, 10 résultats par page 
export async function rechercherFilms(texte, page, annee) {
  let url = `${BASE_URL}?apikey=${API_KEY}&s=${texte}&page=${page}&type=movie`;
  if (annee) {
    url = url + `&y=${annee}`;
  }
  const reponse = await fetch(url);
  if (reponse.status !== 200) {
    throw new Error("Erreur HTTP " + reponse.status);
  }
  const data = await reponse.json();
  if (data.Response === "False") {
    if (data.Error === "Movie not found!") {
      return { films: [], total: 0 };
    }
    throw new Error(data.Error);
  }
  return { films: data.Search, total: Number(data.totalResults) };
}
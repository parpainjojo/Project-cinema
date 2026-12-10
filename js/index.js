const API_KEY = "8c3de019";

const reponse = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=transformers`);
const donnees = await reponse.json();
console.log(donnees);
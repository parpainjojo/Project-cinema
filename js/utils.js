export function posterOuDefaut(url) {
  if (!url || url === "N/A") {
    return "images/pas-d-affiche.png";
  }
  return url;
}

const MOIS = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

// "12 Mar 2024" -> "12/03/2024"
export function formaterDateFr(dateOmdb) {
  if (!dateOmdb || dateOmdb === "N/A") {
    return "Non communiquée";
  }
  const morceaux = dateOmdb.split(" ");
  let jour = morceaux[0];
  if (jour.length === 1) {
    jour = "0" + jour;
  }
  return `${jour}/${MOIS[morceaux[1]]}/${morceaux[2]}`;
}
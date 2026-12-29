const echapper = (texte) =>
  String(texte ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Liste d'autorisation : http, https ou url relative (sans schéma).
const urlAutorisee = (url) => {
  const nette = String(url ?? "").replace(/[\u0000-\u0020\u007f-\u009f]/g, "");
  const schema = /^([a-z][a-z0-9+.-]*):/i.exec(nette);
  return !schema || /^https?$/i.test(schema[1]);
};

const itemResultat = ({ titre, url }) =>
  urlAutorisee(url)
    ? `<li><a href="${echapper(url)}">${echapper(titre)}</a></li>`
    : `<li>${echapper(titre)}</li>`;

export function pageRecherche(requete, resultats) {
  const liste = resultats ?? [];
  const corps = liste.length
    ? `<ul>${liste.map(itemResultat).join("")}</ul>`
    : "<p>Aucun résultat</p>";
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Résultats de recherche</title>
</head>
<body>
<h1>Résultats pour : ${echapper(requete)}</h1>
${corps}
</body>
</html>
`;
}

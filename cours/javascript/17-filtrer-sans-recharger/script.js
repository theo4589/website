body {
    font-family: Arial, sans-serif;
    color: darkslategray;
}

h1 {
    color: steelblue;
}

h2 {
    color: teal;
}

li {
    margin-bottom: 4px;
    color: black;
}

#race-vedette {
    color: purple;
}

.recommandee {
    font-weight: bold;
    color: seagreen;

}

nav ul {
    display: flex;
    gap: 16px;
    list-style: none;
    padding: 0;
}

nav a {
    color: darkslategray;
    text-decoration: none;
}

nav a:visited {
    color: darkslategray;
}

nav a:hover {
    color: seagreen;
    text-decoration: underline;
}

figure {
    border: 2px solid steelblue;
    padding: 8px;
    margin: 16px 0;
}

img {
    width: 300px;
}

figcaption {
    font-style: italic;
    margin-top: 4px;
}

table {
    border-collapse: collapse;
}

th,
td {
    border: 1px solid darkslategray;
    padding: 6px;
    text-align: left;
    vertical-align: top;
}

thead {
    background-color: steelblue;
    color: white;
}

tbody tr:nth-child(even) {
    background-color: whitesmoke;
}

input,
select,
textarea {
    border: 1px solid darkslategray;
    padding: 4px;
}

input:focus,
select:focus,
textarea:focus {
    outline: 2px solid steelblue;
    outline-offset: 1px;
}

input:valid {
    border-color: seagreen;
}

input:invalid {
    border-color: crimson;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

<div class="colonnes"><article>< !-- contenu déjà tapé à la Partie 10,
inchangé --></article><aside>< !-- contenu déjà tapé à la Partie 10,
inchangé --></aside></div>.colonnes {
    display: flex;
    gap: 24px;
}

.colonnes article {
    flex: 2;
}

.colonnes aside {
    flex: 1;
}

const titre = document.querySelector("h1");

titre.textContent = "Nova Sentinels vs Iron Phoenix";
titre.classList.add("titre-modifie");

console.log(titre.outerHTML);

const bouton = document.querySelector('#bouton-details');
const details = document.querySelector('#details-equipe');

bouton.addEventListener('click', function () {
  details.classList.toggle('cachee');

  if (details.classList.contains('cachee')) {
    bouton.textContent = 'Afficher les joueurs';
  } else {
    bouton.textContent = 'Masquer les joueurs';
  }
});

const joueurs = [
  { pseudo: "Nyx", poste: "Duelliste", scoreSaison: 4820 },
  { pseudo: "Marlow", poste: "Support", scoreSaison: 3110 },
  { pseudo: "Grim", poste: "Sentinelle", scoreSaison: 2740 },
  { pseudo: "Vex", poste: "Initiateur", scoreSaison: 3960 },
];

let lignesTableau = "";

for (const joueur of joueurs) {
  lignesTableau += "<tr><td>" + joueur.pseudo + "</td><td>" + joueur.poste + "</td><td>" + joueur.scoreSaison + "</td></tr>";
}

document.querySelector("#corps-tableau").innerHTML = lignesTableau;

console.log(lignesTableau);

const joueurs = [
  { pseudo: "Nyx", poste: "Duelliste", scoreSaison: 4820 },
  { pseudo: "Marlow", poste: "Support", scoreSaison: 3110 },
  { pseudo: "Grim", poste: "Sentinelle", scoreSaison: 2740 },
  { pseudo: "Vex", poste: "Initiateur", scoreSaison: 3960 },
];

const champRecherche = document.querySelector("#champ-recherche");
const corpsTableau = document.querySelector("#corps-tableau");

function afficherJoueurs(listeJoueurs) {
  let lignesTableau = "";

  for (const joueur of listeJoueurs) {
    lignesTableau += "<tr><td>" + joueur.pseudo + "</td><td>" + joueur.poste + "</td><td>" + joueur.scoreSaison + "</td></tr>";
  }

  corpsTableau.innerHTML = lignesTableau;
}

afficherJoueurs(joueurs);

champRecherche.addEventListener("input", function () {
  const texteRecherche = champRecherche.value.toLowerCase();

  const joueursFiltres = joueurs.filter(function (joueur) {
    return joueur.pseudo.toLowerCase().includes(texteRecherche);
  });

  afficherJoueurs(joueursFiltres);
});
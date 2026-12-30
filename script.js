const titre = document.querySelector('#titre-mois');
const jours = document.querySelector('#jours');

// la date affichée : le 1er du mois actuel
let date = new Date();
date.setDate(1);

// les dates cochées, gardées dans le navigateur
const lues = JSON.parse(localStorage.getItem('lues')) || [];

function afficher() {
    const annee = date.getFullYear();
    const mois = date.getMonth();
    titre.textContent = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    jours.innerHTML = '';

    // cases vides avant le 1er (la semaine commence lundi)
    const vides = (date.getDay() + 6) % 7;
    for (let i = 0; i < vides; i++) {
        jours.append(document.createElement('span'));
    }

    // un bouton par jour
    const total = new Date(annee, mois + 1, 0).getDate();
    for (let j = 1; j <= total; j++) {
        const bouton = document.createElement('button');
        const cle = `${annee}-${mois + 1}-${j}`;
        bouton.textContent = j;
        if (lues.includes(cle)) bouton.classList.add('lu');

        bouton.addEventListener('click', () => {
            if (lues.includes(cle)) {
                lues.splice(lues.indexOf(cle), 1);  // on enlève
            } else {
                lues.push(cle);                     // on ajoute
            }
            localStorage.setItem('lues', JSON.stringify(lues));
            bouton.classList.toggle('lu');
        });

        jours.append(bouton);
    }
}

document.querySelector('#precedent').addEventListener('click', () => {
    date.setMonth(date.getMonth() - 1);
    afficher();
});

document.querySelector('#suivant').addEventListener('click', () => {
    date.setMonth(date.getMonth() + 1);
    afficher();
});

afficher();

const lecteurs = document.querySelectorAll('.lecteur');

function majLecteur(lecteur, pages) {
    lecteur.querySelector('span').textContent = `${pages}/848 pages`;
    lecteur.querySelector('.barre div').style.width = `${pages / 848 * 100}%`;
}

// au chargement, on reprend les pages enregistrées
lecteurs.forEach((lecteur, i) => {
    const pages = localStorage.getItem(`pages-${i}`);
    if (pages !== null) majLecteur(lecteur, pages);
});

document.querySelector('.groupe button').addEventListener('click', () => {
    lecteurs.forEach((lecteur, i) => {
        const nom = lecteur.querySelector('img').nextSibling.textContent.trim();
        const reponse = prompt(`Pages lues par ${nom} ?`);
        if (!reponse) return;  // annuler = on ne change rien

        const pages = Number(reponse);
        if (pages >= 0 && pages <= 848) {
            majLecteur(lecteur, pages);
            localStorage.setItem(`pages-${i}`, pages);
        }
    });
});
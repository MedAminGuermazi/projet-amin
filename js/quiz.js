var questions = [
    { nom: "q1", reponse: "a", libelle: "HyperText Transfer Protocol", intitule: "Signification de l'acronyme HTTP" },
    { nom: "q2", reponse: "b", libelle: "Le navigateur du client", intitule: "Interprétation du code HTML statique" },
    { nom: "q3", reponse: "b", libelle: "&lt;!DOCTYPE html&gt;", intitule: "Première ligne d'un document HTML5" },
    { nom: "q4", reponse: "b", libelle: "&lt;nav&gt;", intitule: "Balise sémantique pour les liens de navigation" },
    { nom: "q5", reponse: "b", libelle: "colspan", intitule: "Attribut de fusion de colonnes dans un tableau" },
    { nom: "q6", reponse: "b", libelle: "method=\"get\"", intitule: "Méthode affichant les données dans l'URL" },
    { nom: "q7", reponse: "c", libelle: "Fichier externe .css lié via &lt;link&gt;", intitule: "Méthode CSS recommandée pour un site" },
    { nom: "q8", reponse: "b", libelle: "#entete", intitule: "Sélecteur CSS pour un attribut id" },
    { nom: "q9", reponse: "b", libelle: "padding", intitule: "Propriété CSS de marge intérieure" },
    { nom: "q10", reponse: "a", libelle: "parseInt()", intitule: "Conversion d'une chaîne en entier en JS" },
    { nom: "q11", reponse: "b", libelle: "===", intitule: "Opérateur d'égalité stricte (valeur et type)" },
    { nom: "q12", reponse: "b", libelle: "addEventListener()", intitule: "Méthode moderne de gestion d'événements JS" }
];

function initialiserQuiz() {
    var btnValider = document.getElementById("btn-valider-quiz");
    var btnReset = document.getElementById("btn-reset-quiz");

    if (btnValider != null) {
        btnValider.addEventListener("click", evaluerQuiz);
    }

    if (btnReset != null) {
        btnReset.addEventListener("click", effacerResultatQuiz);
    }
}

function effacerResultatQuiz() {
    var zoneResultat = document.getElementById("resultat-quiz");
    if (zoneResultat != null) {
        zoneResultat.innerHTML = "";
        zoneResultat.style.display = "none";
    }
}

function evaluerQuiz() {
    var formulaire = document.getElementById("form-quiz");
    var zoneResultat = document.getElementById("resultat-quiz");
    var score = 0;
    var nonRepondu = 0;
    var details = "<ol>";
    var i;
    var j;

    for (i = 0; i < questions.length; i++) {
        var q = questions[i];
        var radios = formulaire.elements[q.nom];
        var selection = "";

        for (j = 0; j < radios.length; j++) {
            if (radios[j].checked == true) {
                selection = radios[j].value;
            }
        }

        if (selection == "") {
            nonRepondu++;
            details += "<li><strong>" + q.intitule + " :</strong> <span class='etat-faux'>Non répondue</span> — Réponse : <strong>" + q.libelle + "</strong></li>";
        } else if (selection == q.reponse) {
            score++;
            details += "<li><strong>" + q.intitule + " :</strong> <span class='etat-juste'>Bonne réponse</span> (" + q.libelle + ")</li>";
        } else {
            details += "<li><strong>" + q.intitule + " :</strong> <span class='etat-faux'>Mauvaise réponse</span> — Réponse : <strong>" + q.libelle + "</strong></li>";
        }
    }

    details += "</ol>";

    if (nonRepondu > 0) {
        var continuer = confirm("Vous avez laissé " + nonRepondu + " question(s) sans réponse. Afficher le résultat ?");
        if (continuer == false) {
            return;
        }
    }

    var total = questions.length;
    var pourcentage = parseInt((score * 100) / total);
    var message = "Relisez les notions clés puis retentez le quizz.";
    if (pourcentage >= 80) {
        message = "Très bon travail, le cours est bien maîtrisé.";
    } else if (pourcentage >= 50) {
        message = "Bon résultat, quelques points restent à approfondir.";
    }

    zoneResultat.innerHTML = "<h3>Score : " + score + " / " + total + " (" + pourcentage + " %)</h3><p><strong>" + message + "</strong></p>" + details;
    zoneResultat.style.display = "block";
}

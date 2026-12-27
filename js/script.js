var reponsesQuiz = [
    { id: "q1a", nom: "q1", texte: "HyperText Markup Language" },
    { id: "q2a", nom: "q2", texte: "HyperText Transfer Protocol" },
    { id: "q3b", nom: "q3", texte: "&lt;a&gt;" },
    { id: "q4a", nom: "q4", texte: "&lt;nav&gt;" },
    { id: "q5b", nom: "q5", texte: "colspan" },
    { id: "q6a", nom: "q6", texte: "color" },
    { id: "q7b", nom: "q7", texte: "#monId" },
    { id: "q8a", nom: "q8", texte: "padding" },
    { id: "q9a", nom: "q9", texte: "alert()" },
    { id: "q10b", nom: "q10", texte: "document.getElementById()" }
];

function initialiserPage() {
    var btnValider = document.getElementById("btn-valider");
    var btnEffacer = document.getElementById("btn-effacer");

    if (btnValider != null) {
        btnValider.addEventListener("click", corrigerQuiz);
    }

    if (btnEffacer != null) {
        btnEffacer.addEventListener("click", effacerQuiz);
    }
}

function corrigerQuiz() {
    var formulaire = document.formQuiz;
    var zoneResultat = document.getElementById("resultat");
    var note = 0;
    var details = "";
    var i;
    var j;

    for (i = 0; i < reponsesQuiz.length; i++) {
        var question = reponsesQuiz[i];
        var boutonJuste = document.getElementById(question.id);
        var groupe = formulaire[question.nom];
        var repondue = false;

        for (j = 0; j < groupe.length; j++) {
            if (groupe[j].checked == true) {
                repondue = true;
            }
        }

        if (boutonJuste.checked == true) {
            note++;
            details += "<li><span class='etat-juste'>Correct</span> — " + question.texte + "</li>";
        } else if (repondue == false) {
            details += "<li><span class='etat-faux'>Sans réponse</span> — Réponse attendue : <strong>" + question.texte + "</strong></li>";
        } else {
            details += "<li><span class='etat-faux'>Incorrect</span> — Réponse attendue : <strong>" + question.texte + "</strong></li>";
        }
    }

    var appreciation = "Quelques notions à revoir, réessayez.";
    if (note >= 8) {
        appreciation = "Très bon résultat, les bases du web sont bien acquises.";
    } else if (note >= 5) {
        appreciation = "Résultat correct, continuez à pratiquer.";
    }

    var html = "<div class='score-banniere'><strong>Note : " + note + " / 10</strong><br />" + appreciation + "</div>";
    html += "<p><strong>Correction :</strong></p>";
    html += "<ol class='correction-liste'>" + details + "</ol>";

    zoneResultat.innerHTML = html;
    zoneResultat.style.display = "block";

    alert("Votre note est : " + note + " / 10");
}

function effacerQuiz() {
    var zoneResultat = document.getElementById("resultat");
    if (zoneResultat != null) {
        zoneResultat.innerHTML = "";
        zoneResultat.style.display = "none";
    }
}

function verifierContact() {
    var nom = document.getElementById("nom").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var alerte = document.getElementById("alerte-contact");

    if (nom == "" || email == "" || message == "") {
        alerte.innerHTML = "Veuillez remplir tous les champs avant l'envoi.";
        alerte.style.display = "block";
        return false;
    }

    alerte.style.display = "none";
    return confirm("Voulez-vous envoyer ce message ?");
}

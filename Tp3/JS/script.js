
// Récupérer le formulaire
const formulaire = document.getElementById("formInscription");

// Récupérer la zone du message
const message = document.getElementById("message");

// Événement lors de l'envoi du formulaire
formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les valeurs des champs
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const formation = document.getElementById("formation").value;
    const niveau = document.getElementById("niveau").value;

    // Vérifier que tous les champs sont remplis
    if (
        nom === "" ||
        prenom === "" ||
        email === "" ||
        telephone === "" ||
        formation === "" ||
        niveau === ""
    ) {
        message.className = "alert alert-danger mt-3";
        message.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    // Afficher le message de confirmation
    message.className = "alert alert-success mt-3";

    message.innerHTML = `
        <h5>Inscription réussie !</h5>
        Félicitations ${prenom} ${nom} !<br>
        Votre demande pour la formation
        <strong>${formation}</strong> a été prise en compte.<br>
        Niveau d'étude : <strong>${niveau}</strong>.
    `;

    // Vider les champs
    formulaire.reset();

});

// Masquer le message lorsqu'on réinitialise le formulaire
formulaire.addEventListener("reset", function() {
    message.className = "alert alert-success mt-3 d-none";
    message.textContent = "";
});

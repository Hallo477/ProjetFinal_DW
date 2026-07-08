/**
 * Portfolio Richard Kalonji - app.js
 * Script organisé en fonctions indépendantes :
 *  - navigation (menu mobile + surbrillance du lien actif)
 *  - validation du formulaire de contact
 *  - retours utilisateur (erreurs / confirmation)
 */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
   * 1. Navigation
   * ------------------------------------------------------------------- */

  function initNavigationMobile() {
    var toggle = document.getElementById("menuToggle");
    var nav = document.getElementById("nav-principale");

    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var estOuvert = nav.classList.toggle("ouvert");
      toggle.setAttribute("aria-expanded", String(estOuvert));
    });

    // Referme le menu mobile après le choix d'un lien.
    nav.addEventListener("click", function (evenement) {
      if (evenement.target.classList.contains("nav-link")) {
        nav.classList.remove("ouvert");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initSurbrillanceLienActif() {
    var liensNav = document.querySelectorAll(".nav-link");
    var sections = document.querySelectorAll("main .section");

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return;
    }

    var observateur = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (!entree.isIntersecting) {
            return;
          }

          var idSection = entree.target.getAttribute("id");

          liensNav.forEach(function (lien) {
            var cible = lien.getAttribute("href").replace("#", "");
            lien.classList.toggle("actif", cible === idSection);
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach(function (section) {
      observateur.observe(section);
    });
  }

  /* ---------------------------------------------------------------------
   * 2. Validation du formulaire de contact
   * ------------------------------------------------------------------- */

  var REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function afficherErreur(champ, idErreur, message) {
    var zoneErreur = document.getElementById(idErreur);
    var champParent = champ.closest(".form-field");

    if (zoneErreur) {
      zoneErreur.textContent = message;
    }

    if (champParent) {
      champParent.classList.add("champ-erreur");
    }
  }

  function effacerErreur(champ, idErreur) {
    var zoneErreur = document.getElementById(idErreur);
    var champParent = champ.closest(".form-field");

    if (zoneErreur) {
      zoneErreur.textContent = "";
    }

    if (champParent) {
      champParent.classList.remove("champ-erreur");
    }
  }

  function validerChampRequis(champ, idErreur, messageVide) {
    var valeur = champ.value.trim();

    if (valeur === "") {
      afficherErreur(champ, idErreur, messageVide);
      return false;
    }

    effacerErreur(champ, idErreur);
    return true;
  }

  function validerEmail(champ, idErreur) {
    var valeur = champ.value.trim();

    if (valeur === "") {
      afficherErreur(champ, idErreur, "L'adresse email est requise.");
      return false;
    }

    if (!REGEX_EMAIL.test(valeur)) {
      afficherErreur(champ, idErreur, "Le format de l'adresse email est invalide.");
      return false;
    }

    effacerErreur(champ, idErreur);
    return true;
  }

  function initValidationFormulaire() {
    var formulaire = document.getElementById("contactForm");

    if (!formulaire) {
      return;
    }

    var champNom = document.getElementById("nom");
    var champEmail = document.getElementById("email");
    var champObjet = document.getElementById("objet");
    var champMessage = document.getElementById("message");
    var zoneConfirmation = document.getElementById("formConfirmation");

    formulaire.addEventListener("submit", function (evenement) {
      evenement.preventDefault();
      zoneConfirmation.textContent = "";

      var nomValide = validerChampRequis(champNom, "erreur-nom", "Le nom est requis.");
      var emailValide = validerEmail(champEmail, "erreur-email");
      var objetValide = validerChampRequis(champObjet, "erreur-objet", "L'objet est requis.");
      var messageValide = validerChampRequis(champMessage, "erreur-message", "Le message est requis.");

      var formulaireValide = nomValide && emailValide && objetValide && messageValide;

      if (!formulaireValide) {
        var premierChampInvalide = formulaire.querySelector(".champ-erreur input, .champ-erreur textarea");
        if (premierChampInvalide) {
          premierChampInvalide.focus();
        }
        return;
      }

      // Aucun back-end : on simule l'envoi et on informe l'utilisateur.
      zoneConfirmation.textContent = "Message envoyé avec succès.";
      formulaire.reset();
    });

    // Efface le message d'erreur dès que l'utilisateur corrige un champ.
    [
      { champ: champNom, idErreur: "erreur-nom" },
      { champ: champEmail, idErreur: "erreur-email" },
      { champ: champObjet, idErreur: "erreur-objet" },
      { champ: champMessage, idErreur: "erreur-message" }
    ].forEach(function (paire) {
      paire.champ.addEventListener("input", function () {
        effacerErreur(paire.champ, paire.idErreur);
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 3. Initialisation
   * ------------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", function () {
    initNavigationMobile();
    initSurbrillanceLienActif();
    initValidationFormulaire();
  });
})();

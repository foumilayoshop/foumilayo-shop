/* =========================================================================
   FOUMILAYO SHOP — Configuration du paiement mobile money (Bénin)
   -------------------------------------------------------------------------
   Tout se règle ici. Ce fichier est le seul à modifier pour brancher la
   production : clés, numéro de réception, frais, zones de livraison.

   Agrégateur par défaut : FedaPay (Bénin)
     - MTN MoMo, Moov Money, Celtiis Cash
     - 1,80 % par paiement mobile money, prélevé au marchand, sans abonnement
     - retrait vers un compte mobile money : gratuit
   Alternatives prêtes à brancher : KkiaPay (1,5 % payé par le client +
   9 900 FCFA HT/mois) et CinetPay (MTN + Moov).
   ========================================================================= */

const PAIEMENT = {
  agregateur: {
    nom: "FedaPay",
    pays: "BJ",
    devise: "XOF",
    // Taux publié pour le Bénin au 3 octobre 2026 (mobile money, à la charge du marchand)
    commissionPct: 1.8,
    // "marchand" = la boutique absorbe les frais, le client paie le prix affiché
    // "client"  = les frais sont ajoutés au total payé par le client
    quiPaieFrais: "marchand",
    // Clés à remplacer par celles de ton compte marchand FedaPay.
    // ATTENTION : la clé secrète ne doit JAMAIS être ici, elle va côté serveur.
    clePublique: "",           // pk_live_...
    endpoint: "/api/paiement/initier"  // route serveur à créer
  },

  marchand: {
    boutique: "FOUMILAYO SHOP",
    // ↓ NUMÉRO QUI REÇOIT LES FONDS (à compléter)
    numeroReception: "",
    operateurReception: "",     // "mtn" | "moov" | "celtiis"
    telephoneBoutique: "0169281885",
    adresse: "Womey petit pas, première von à gauche après le bar Sous l'étage",
    ville: "Abomey-Calavi, Bénin"
  },

  // Opérateurs acceptés au Bénin via FedaPay
  operateurs: [
    { id: "mtn",     nom: "MTN MoMo",     couleur: "#ffcc00", couleur2: "#ff9900", prefixe: "01 6x / 01 5x" },
    { id: "moov",    nom: "Moov Money",   couleur: "#00a0e3", couleur2: "#0057b8", prefixe: "01 9x" },
    { id: "celtiis", nom: "Celtiis Cash", couleur: "#00d68f", couleur2: "#009e6a", prefixe: "01 4x" }
  ],

  // Livraison : 500 FCFA Abomey-Calavi / Cotonou, 1000 FCFA autres communes
  // Retrait à la boutique : gratuit
  zones: [
    { id: "calavi",  nom: "Abomey-Calavi",           prix: 500  },
    { id: "cotonou", nom: "Cotonou",                 prix: 500  },
    { id: "porto",   nom: "Porto-Novo",              prix: 1000 },
    { id: "autre",   nom: "Autre commune du Bénin",  prix: 1000 }
  ],
  retrait: {
    id: "retrait",
    nom: "Retrait à la boutique",
    prix: 0,
    adresse: "Womey petit pas, première von à gauche après le bar Sous l'étage",
    horaires: "Lundi – Samedi, 9h – 19h"
  },

};

// Mode démonstration : aucune somme n'est réellement débitée.
// À passer à false une fois la route serveur /api/paiement/initier en place.
PAIEMENT.modeDemonstration = true;
PAIEMENT.agregateur.modeDemonstration = true;

// Export pour le navigateur (le fichier est chargé avant app.js)
window.PAIEMENT = PAIEMENT;

// ===== FOUMILAYO SHOP — App =====
// TOI : ajoute/modifie tes produits dans la constante PRODUITS ci-dessous.
// Chaque produit : id, nom, prix (FCFA), categorie, image (émoji ou URL), badge optionnel.

const PRODUITS = [
  { id: 15, nom: "Montre sport noire", prix: 12000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-15.jpg", cover: "images/portes/porte-15.jpg", image: "images/montres/montre-1.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour le quotidien.", points: ["Léger et pratique", "Finitions soignées", "Se marie avec toutes vos tenues"] },
  { id: 16, nom: "Montre calculatrice grise", prix: 10000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-16.jpg", cover: "images/portes/porte-16.jpg", image: "images/montres/montre-2.jpg", badge: "Rétro", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour compléter une tenue.", points: ["Léger et pratique", "Se marie avec toutes vos tenues", "Finitions soignées"] },
  { id: 17, nom: "Montre cadran bleu", prix: 14000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-17.jpg", cover: "images/portes/porte-17.jpg", image: "images/montres/montre-3.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour les sorties.", points: ["Léger et pratique", "Se marie avec toutes vos tenues", "Finitions soignées"] },
  { id: 18, nom: "Montre G-Shock style", prix: 16000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-18.jpg", cover: "images/portes/porte-18.jpg", image: "images/montres/montre-4.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour compléter une tenue.", points: ["Finitions soignées", "Léger et pratique", "Se marie avec toutes vos tenues"] },
  { id: 19, nom: "Montre enfant Spiderman", prix: 9000, categorie: "enfant", type: "montre", porte: "images/portes/porte-19.jpg", cover: "images/portes/porte-19.jpg", image: "images/montres/montre-5.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 20, nom: "Montre rose strass", prix: 11000, categorie: "femme", type: "montre", porte: "images/portes/porte-20.jpg", cover: "images/portes/porte-20.jpg", image: "images/montres/montre-6.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 21, nom: "Montre bleue sport", prix: 13000, categorie: "homme", type: "montre", porte: "images/portes/porte-21.jpg", cover: "images/portes/porte-21.jpg", image: "images/montres/montre-7.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Tissu solide, tenue impeccable", "Coupe nette et moderne", "Facile à assortir"] },
  { id: 22, nom: "Montre bracelet rose", prix: 10000, categorie: "femme", type: "montre", porte: "images/portes/porte-22.jpg", cover: "images/portes/porte-22.jpg", image: "images/montres/montre-8.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 23, nom: "Montre bracelet blanc", prix: 10000, categorie: "femme", type: "montre", porte: "images/portes/porte-23.jpg", cover: "images/portes/porte-23.jpg", image: "images/montres/montre-9.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 24, nom: "Montre connectée grise", prix: 8000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-24.jpg", cover: "images/portes/porte-24.jpg", image: "images/montres/montre-10.jpg", badge: "Promo", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour les sorties.", points: ["Finitions soignées", "Se marie avec toutes vos tenues", "Léger et pratique"] },
  { id: 25, nom: "Montre sport camouflage", prix: 9500, categorie: "enfant", type: "montre", porte: "images/portes/porte-25.jpg", cover: "images/portes/porte-25.jpg", image: "images/montres/montre-11.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 26, nom: "Montre connectée noire", prix: 12000, categorie: "accessoires", type: "montre", porte: "images/portes/porte-26.jpg", cover: "images/portes/porte-26.jpg", image: "images/montres/montre-12.jpg", badge: "Smart", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour le quotidien.", points: ["Se marie avec toutes vos tenues", "Finitions soignées", "Léger et pratique"] },
  { id: 27, nom: "Montre dorée bracelet bleu", prix: 18000, categorie: "femme", type: "montre", porte: "images/portes/porte-27.jpg", cover: "images/portes/porte-27.jpg", image: "images/montres/montre-13.jpg", badge: "Élégante", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 28, nom: "Montre Minnie noire", prix: 11000, categorie: "enfant", type: "montre", porte: "images/portes/porte-28.jpg", cover: "images/portes/porte-28.jpg", image: "images/montres/montre-14.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 29, nom: "Montre verte G-Shock", prix: 15000, categorie: "homme", type: "montre", porte: "images/portes/porte-29.jpg", cover: "images/portes/porte-29.jpg", image: "images/montres/montre-15.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties décontractées.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 30, nom: "Montre CURREN dorée", prix: 17000, categorie: "homme", type: "montre", porte: "images/portes/porte-30.jpg", cover: "images/portes/porte-30.jpg", image: "images/montres/montre-16.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 31, nom: "Montre rose Mickey", prix: 10000, categorie: "enfant", type: "montre", porte: "images/portes/porte-31.jpg", cover: "images/portes/porte-31.jpg", image: "images/montres/montre-17.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 32, nom: "Montre sport rose léopard", prix: 9000, categorie: "enfant", type: "montre", porte: "images/portes/porte-32.jpg", cover: "images/portes/porte-32.jpg", image: "images/montres/montre-18.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 33, nom: "Lunettes strass fleurs roses", prix: 12000, categorie: "femme", type: "lunette", porte: "images/portes/porte-33.jpg", cover: "images/portes/porte-33.jpg", image: "images/lunettes/lunettes-1.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 34, nom: "Lunettes papillon strass", prix: 14000, categorie: "femme", type: "lunette", porte: "images/portes/porte-34.jpg", cover: "images/portes/porte-34.jpg", image: "images/lunettes/lunettes-2.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 35, nom: "Lunettes carrées dégradé violet", prix: 13000, categorie: "femme", type: "lunette", porte: "images/portes/porte-35.jpg", cover: "images/portes/porte-35.jpg", image: "images/lunettes/lunettes-3.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 36, nom: "Lunettes étoile rose doré", prix: 8000, categorie: "enfant", type: "lunette", porte: "images/portes/porte-36.jpg", cover: "images/portes/porte-36.jpg", image: "images/lunettes/lunettes-4.jpg", badge: "Fun", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 37, nom: "Lunettes fleurs cristal KEKER", prix: 15000, categorie: "femme", type: "lunette", porte: "images/portes/porte-37.jpg", cover: "images/portes/porte-37.jpg", image: "images/lunettes/lunettes-5.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 38, nom: "Lunettes papillon oursons", prix: 9000, categorie: "enfant", type: "lunette", porte: "images/portes/porte-38.jpg", cover: "images/portes/porte-38.jpg", image: "images/lunettes/lunettes-6.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 39, nom: "Lunettes sport bleu nuit", prix: 16000, categorie: "homme", type: "lunette", porte: "images/portes/porte-39.jpg", cover: "images/portes/porte-39.jpg", image: "images/lunettes/lunettes-7.jpg", badge: "Promo", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties décontractées.", points: ["Tissu solide, tenue impeccable", "Facile à assortir", "Coupe nette et moderne"] },
  { id: 40, nom: "Lunettes rimless perles noires", prix: 14000, categorie: "femme", type: "lunette", porte: "images/portes/porte-40.jpg", cover: "images/portes/porte-40.jpg", image: "images/lunettes/lunettes-8.jpg", badge: "Élégante", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 41, nom: "Lunettes ovales noires", prix: 11000, categorie: "homme", type: "lunette", porte: "images/portes/porte-41.jpg", cover: "images/portes/porte-41.jpg", image: "images/lunettes/lunettes-9.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau.", points: ["Facile à assortir", "Tissu solide, tenue impeccable", "Coupe nette et moderne"] },
  { id: 42, nom: "Lunettes cat-eye rose", prix: 13000, categorie: "femme", type: "lunette", porte: "images/portes/porte-42.jpg", cover: "images/portes/porte-42.jpg", image: "images/lunettes/lunettes-10.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 43, nom: "Lunettes papillon rose perles", prix: 10000, categorie: "femme", type: "lunette", porte: "images/portes/porte-43.jpg", cover: "images/portes/porte-43.jpg", image: "images/lunettes/lunettes-11.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 44, nom: "Lunettes aviateur fumées", prix: 17000, categorie: "homme", type: "lunette", porte: "images/portes/porte-44.jpg", cover: "images/portes/porte-44.jpg", image: "images/lunettes/lunettes-12.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Coupe nette et moderne", "Facile à assortir", "Tissu solide, tenue impeccable"] },
  { id: 45, nom: "Lunettes fleurs jaunes", prix: 12000, categorie: "femme", type: "lunette", porte: "images/portes/porte-45.jpg", cover: "images/portes/porte-45.jpg", image: "images/lunettes/lunettes-13.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 46, nom: "Lunettes oursons noires", prix: 9000, categorie: "enfant", type: "lunette", porte: "images/portes/porte-46.jpg", cover: "images/portes/porte-46.jpg", image: "images/lunettes/lunettes-14.jpg", badge: "Fun", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 47, nom: "Lunettes écaille mouchetées", prix: 13000, categorie: "femme", type: "lunette", porte: "images/portes/porte-47.jpg", cover: "images/portes/porte-47.jpg", image: "images/lunettes/lunettes-15.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 48, nom: "Lunettes Hello Kitty orange", prix: 8000, categorie: "enfant", type: "lunette", porte: "images/portes/porte-48.jpg", cover: "images/portes/porte-48.jpg", image: "images/lunettes/lunettes-16.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 49, nom: "Lunettes rondes dorées", prix: 15000, categorie: "femme", type: "lunette", porte: "images/portes/porte-49.jpg", cover: "images/portes/porte-49.jpg", image: "images/lunettes/lunettes-17.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 50, nom: "Lunettes rondes champagne", prix: 11000, categorie: "accessoires", type: "lunette", porte: "images/portes/porte-50.jpg", cover: "images/portes/porte-50.jpg", image: "images/lunettes/lunettes-18.jpg", badge: "", desc: "Lunettes rondes champagne en tissu wax authentique. Une pièce choisie pour les sorties, taillée pour durer.", points: ["Finitions soignées", "Se marie avec toutes vos tenues", "Léger et pratique"] },
  { id: 51, nom: "Sandales bébé beiges", prix: 7000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-51.jpg", cover: "images/portes/porte-51.jpg", image: "images/chaussures/chaussures-1.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 52, nom: "Baskets bébé marron", prix: 9000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-52.jpg", cover: "images/portes/porte-52.jpg", image: "images/chaussures/chaussures-2.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 53, nom: "Sandales lion bébé", prix: 8000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-53.jpg", cover: "images/portes/porte-53.jpg", image: "images/chaussures/chaussures-3.jpg", badge: "Coup de cœur", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 54, nom: "Sandales marron bébé", prix: 7000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-54.jpg", cover: "images/portes/porte-54.jpg", image: "images/chaussures/chaussures-4.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 55, nom: "Sac métal doré strass", prix: 18000, categorie: "femme", type: "sac", porte: "images/portes/porte-55.jpg", cover: "images/portes/porte-55.jpg", image: "images/sacs/sac-1.jpg", badge: "Soirée", galerie: ["images/sacs/sac-1b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 56, nom: "Sac cœur rouge métallisé", prix: 16000, categorie: "femme", type: "sac", porte: "images/portes/porte-56.jpg", cover: "images/portes/porte-56.jpg", image: "images/sacs/sac-2.jpg", badge: "Best", galerie: ["images/sacs/sac-2b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 57, nom: "Sac brun chocolat", prix: 20000, categorie: "femme", type: "sac", porte: "images/portes/porte-57.jpg", cover: "images/portes/porte-57.jpg", image: "images/sacs/sac-3.jpg", badge: "Nouveau", galerie: ["images/sacs/sac-3b.jpg", "images/sacs/sac-3c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 58, nom: "Sac bleu roi côtelé", prix: 17000, categorie: "femme", type: "sac", porte: "images/portes/porte-58.jpg", cover: "images/portes/porte-58.jpg", image: "images/sacs/sac-4.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 59, nom: "Sac bleu brodé perles dorées", prix: 22000, categorie: "femme", type: "sac", porte: "images/portes/porte-59.jpg", cover: "images/portes/porte-59.jpg", image: "images/sacs/sac-5.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 60, nom: "Sac rose matelassé perles", prix: 19000, categorie: "femme", type: "sac", porte: "images/portes/porte-60.jpg", cover: "images/portes/porte-60.jpg", image: "images/sacs/sac-6.jpg", badge: "Soirée", galerie: ["images/sacs/sac-6b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 61, nom: "Sac argenté anneaux", prix: 21000, categorie: "femme", type: "sac", porte: "images/portes/porte-61.jpg", cover: "images/portes/porte-61.jpg", image: "images/sacs/sac-7.jpg", badge: "Nouveau", galerie: ["images/sacs/sac-7b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 62, nom: "Pochette monogramme CAHRES", prix: 14000, categorie: "femme", type: "sac", porte: "images/portes/porte-62.jpg", cover: "images/portes/porte-62.jpg", image: "images/sacs/sac-8.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 63, nom: "Sac hobo motif FF", prix: 18000, categorie: "femme", type: "sac", porte: "images/portes/porte-63.jpg", cover: "images/portes/porte-63.jpg", image: "images/sacs/sac-9.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 64, nom: "Sac rose bandoulière", prix: 15000, categorie: "femme", type: "sac", porte: "images/portes/porte-64.jpg", cover: "images/portes/porte-64.jpg", image: "images/sacs/sac-10.jpg", badge: "", galerie: ["images/sacs/sac-10b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 65, nom: "Sac bordeaux matelassé", prix: 23000, categorie: "femme", type: "sac", porte: "images/portes/porte-65.jpg", cover: "images/portes/porte-65.jpg", image: "images/sacs/sac-11.jpg", badge: "Soirée", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 66, nom: "Sac jean & rose pompon", prix: 15000, categorie: "femme", type: "sac", porte: "images/portes/porte-66.jpg", cover: "images/portes/porte-66.jpg", image: "images/sacs/sac-12.jpg", badge: "Nouveau", galerie: ["images/sacs/sac-12b.jpg"], desc: "Sac jean & rose pompon en denim résistant. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 67, nom: "Sac boîte noire dorée", prix: 24000, categorie: "femme", type: "sac", porte: "images/portes/porte-67.jpg", cover: "images/portes/porte-67.jpg", image: "images/sacs/sac-13.jpg", badge: "Soirée", galerie: ["images/sacs/sac-13b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 68, nom: "Ballerines rose strass fille", prix: 9000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-68.jpg", cover: "images/portes/porte-68.jpg", image: "images/chaussures/chaussures-5.jpg", badge: "Élégante", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 69, nom: "Baskets satinées argent doré", prix: 8500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-69.jpg", cover: "images/portes/porte-69.jpg", image: "images/chaussures/chaussures-6.jpg", badge: "", desc: "Baskets satinées argent doré en satin lumineux. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 70, nom: "Mocassins crème nœud", prix: 9500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-70.jpg", cover: "images/portes/porte-70.jpg", image: "images/chaussures/chaussures-7.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 71, nom: "Ballerines beige boucle perles", prix: 10000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-71.jpg", cover: "images/portes/porte-71.jpg", image: "images/chaussures/chaussures-8.jpg", badge: "Coup de cœur", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 72, nom: "Souliers crème lacets nœud", prix: 9000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-72.jpg", cover: "images/portes/porte-72.jpg", image: "images/chaussures/chaussures-9.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 73, nom: "Ballerines noires perles", prix: 10500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-73.jpg", cover: "images/portes/porte-73.jpg", image: "images/chaussures/chaussures-10.jpg", badge: "Élégante", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 74, nom: "Ballerines brodées fleurs", prix: 11000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-74.jpg", cover: "images/portes/porte-74.jpg", image: "images/chaussures/chaussures-11.jpg", badge: "Coup de cœur", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 75, nom: "Chaussons rose bébé strass", prix: 7000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-75.jpg", cover: "images/portes/porte-75.jpg", image: "images/chaussures/chaussures-12.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 76, nom: "Sandales noires fleurs enfant", prix: 8500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-76.jpg", cover: "images/portes/porte-76.jpg", image: "images/chaussures/chaussures-13.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 77, nom: "Sandales rose ajourées bébé", prix: 6500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-77.jpg", cover: "images/portes/porte-77.jpg", image: "images/chaussures/chaussures-14.jpg", badge: "Promo", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 78, nom: "Baskets blanches à lacets", prix: 9500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-78.jpg", cover: "images/portes/porte-78.jpg", image: "images/chaussures/chaussures-15.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 79, nom: "Sandales blanches ajourées bébé", prix: 6500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-79.jpg", cover: "images/portes/porte-79.jpg", image: "images/chaussures/chaussures-16.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 80, nom: "Chaussures blanches velcro bébé", prix: 7000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-80.jpg", cover: "images/portes/porte-80.jpg", image: "images/chaussures/chaussures-17.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 81, nom: "Ballerines argentées pailletées", prix: 12000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-81.jpg", cover: "images/portes/porte-81.jpg", image: "images/chaussures/chaussures-18.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 82, nom: "Chaussons chats noir & blanc", prix: 7500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-82.jpg", cover: "images/portes/porte-82.jpg", image: "images/chaussures/chaussures-19.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 83, nom: "Chaussures noires à lacets", prix: 9500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-83.jpg", cover: "images/portes/porte-83.jpg", image: "images/chaussures/chaussures-20.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 84, nom: "Bottines camel à lacets", prix: 13500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-84.jpg", cover: "images/portes/porte-84.jpg", image: "images/chaussures/chaussures-21.jpg", badge: "Coup de cœur", galerie: ["images/chaussures/chaussures-21b.jpg", "images/chaussures/chaussures-21c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 85, nom: "Bottes noires à lacets", prix: 14500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-85.jpg", cover: "images/portes/porte-85.jpg", image: "images/chaussures/chaussures-22.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 86, nom: "Baskets Ari Jarno montantes", prix: 12500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-86.jpg", cover: "images/portes/porte-86.jpg", image: "images/chaussures/chaussures-23.jpg", badge: "Tendance", galerie: ["images/chaussures/chaussures-23b.jpg", "images/chaussures/chaussures-23c.jpg", "images/chaussures/chaussures-23d.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 87, nom: "Baskets Ari Jarno basses", prix: 11500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-87.jpg", cover: "images/portes/porte-87.jpg", image: "images/chaussures/chaussures-24.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 88, nom: "Ensemble t-shirt rouge & jean strass", prix: 18000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-88.jpg", cover: "images/portes/porte-88.jpg", image: "images/vetements/vetements-1.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-2.jpg", "images/vetements/vetements-1b.jpg", "images/vetements/vetements-2b.jpg"], desc: "Ensemble t-shirt rouge & jean strass en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 90, nom: "Baskets AC-SFR rose & turquoise", prix: 13000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-90.jpg", cover: "images/portes/porte-90.jpg", image: "images/chaussures/chaussures-25.jpg", badge: "Tendance", galerie: ["images/chaussures/chaussures-25b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 91, nom: "Baskets AC-SFR noir & menthe", prix: 13000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-91.jpg", cover: "images/portes/porte-91.jpg", image: "images/chaussures/chaussures-26.jpg", badge: "Nouveau", galerie: ["images/chaussures/chaussures-26b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 92, nom: "Baskets AIBAN violet & noir", prix: 14000, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-92.jpg", cover: "images/portes/porte-92.jpg", image: "images/chaussures/chaussures-27.jpg", badge: "Best", galerie: ["images/chaussures/chaussures-27b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 93, nom: "Baskets AC-SFR blanc & menthe", prix: 13500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-93.jpg", cover: "images/portes/porte-93.jpg", image: "images/chaussures/chaussures-28.jpg", badge: "Tendance", galerie: ["images/chaussures/chaussures-28b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 94, nom: "Baskets AC-SFR bleu ciel", prix: 13500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-94.jpg", cover: "images/portes/porte-94.jpg", image: "images/chaussures/chaussures-29.jpg", badge: "", galerie: ["images/chaussures/chaussures-29b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 95, nom: "Baskets rose & crème bébé", prix: 9500, categorie: "enfant", type: "chaussure", porte: "images/portes/porte-95.jpg", cover: "images/portes/porte-95.jpg", image: "images/chaussures/chaussures-30.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 96, nom: "Ensemble jean brodé & t-shirt marron", prix: 19000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-96.jpg", cover: "images/portes/porte-96.jpg", image: "images/vetements/vetements-5.jpg", badge: "", galerie: ["images/vetements/vetements-3.jpg", "images/vetements/vetements-4.jpg", "images/vetements/vetements-3b.jpg"], desc: "Ensemble jean brodé & t-shirt marron en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 98, nom: "Casquette jaune dino lunettes", prix: 5000, categorie: "enfant", type: "casquette", porte: "images/portes/porte-98.jpg", cover: "images/portes/porte-98.jpg", image: "images/casquettes/casquette-1.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 99, nom: "Casquette rose dino lunettes", prix: 5000, categorie: "enfant", type: "casquette", porte: "images/portes/porte-99.jpg", cover: "images/portes/porte-99.jpg", image: "images/casquettes/casquette-2.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 100, nom: "Casquette noire dino lunettes", prix: 5000, categorie: "enfant", type: "casquette", porte: "images/portes/porte-100.jpg", cover: "images/portes/porte-100.jpg", image: "images/casquettes/casquette-3.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 101, nom: "Casquette verte dino lunettes", prix: 5000, categorie: "enfant", type: "casquette", porte: "images/portes/porte-101.jpg", cover: "images/portes/porte-101.jpg", image: "images/casquettes/casquette-4.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 102, nom: "Casquette rouge dino lunettes", prix: 5000, categorie: "enfant", type: "casquette", porte: "images/portes/porte-102.jpg", cover: "images/portes/porte-102.jpg", image: "images/casquettes/casquette-5.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 103, nom: "Casquette rouge Kitty Roll", prix: 5500, categorie: "enfant", type: "casquette", porte: "images/portes/porte-103.jpg", cover: "images/portes/porte-103.jpg", image: "images/casquettes/casquette-6.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 104, nom: "Ensemble short strass & chemise SOCIETY", prix: 21000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-104.jpg", cover: "images/portes/porte-104.jpg", image: "images/vetements/vetements-6.jpg", badge: "Best", galerie: ["images/vetements/vetements-6b.jpg", "images/vetements/vetements-6c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 105, nom: "Ensemble Cute Kyla crème & fleuri", prix: 16000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-105.jpg", cover: "images/portes/porte-105.jpg", image: "images/vetements/vetements-7.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 106, nom: "Ensemble jean Motifactory 3 pièces", prix: 25000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-106.jpg", cover: "images/portes/porte-106.jpg", image: "images/vetements/vetements-8.jpg", badge: "Best", galerie: ["images/vetements/vetements-8b.jpg", "images/vetements/vetements-8c.jpg"], desc: "Ensemble jean Motifactory 3 pièces en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 107, nom: "Ensemble jean DJDKWR 3 pièces", prix: 24000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-107.jpg", cover: "images/portes/porte-107.jpg", image: "images/vetements/vetements-9.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-9b.jpg"], desc: "Ensemble jean DJDKWR 3 pièces en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 108, nom: "Ensemble salopette jean & t-shirt Bob Marley", prix: 23000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-108.jpg", cover: "images/portes/porte-108.jpg", image: "images/vetements/vetements-10.jpg", badge: "Best", galerie: ["images/vetements/vetements-10b.jpg", "images/vetements/vetements-10c.jpg"], desc: "Ensemble salopette jean & t-shirt Bob Marley en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 109, nom: "Ensemble chemise jean & short jean", prix: 20000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-109.jpg", cover: "images/portes/porte-109.jpg", image: "images/vetements/vetements-11.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-11b.jpg"], desc: "Ensemble chemise jean & short jean en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 110, nom: "Ensemble noir Best Time is NOW", prix: 18000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-110.jpg", cover: "images/portes/porte-110.jpg", image: "images/vetements/vetements-12.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-12b.jpg", "images/vetements/vetements-12c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 111, nom: "Ensemble noir acide Flowslive", prix: 17500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-111.jpg", cover: "images/portes/porte-111.jpg", image: "images/vetements/vetements-13.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 112, nom: "Ensemble jean AURORA 3 pièces", prix: 26000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-112.jpg", cover: "images/portes/porte-112.jpg", image: "images/vetements/vetements-14.jpg", badge: "Best", galerie: ["images/vetements/vetements-14b.jpg", "images/vetements/vetements-14c.jpg"], desc: "Ensemble jean AURORA 3 pièces en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 113, nom: "Ensemble jean Teddy & veste 3 pièces", prix: 25500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-113.jpg", cover: "images/portes/porte-113.jpg", image: "images/vetements/vetements-15.jpg", badge: "Best", galerie: ["images/vetements/vetements-15b.jpg", "images/vetements/vetements-15c.jpg"], desc: "Ensemble jean Teddy & veste 3 pièces en denim résistant. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 114, nom: "Ensemble jean NDUER veste & short", prix: 22000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-114.jpg", cover: "images/portes/porte-114.jpg", image: "images/vetements/vetements-16.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-16b.jpg"], desc: "Ensemble jean NDUER veste & short en denim résistant. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 115, nom: "Ensemble jean 77 veste & short", prix: 21500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-115.jpg", cover: "images/portes/porte-115.jpg", image: "images/vetements/vetements-17.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-17b.jpg", "images/vetements/vetements-17c.jpg", "images/vetements/vetements-17d.jpg", "images/vetements/vetements-17e.jpg"], desc: "Ensemble jean 77 veste & short en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 116, nom: "Ensemble jean papillons & t-shirt noeud rose", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-116.jpg", cover: "images/portes/porte-116.jpg", image: "images/vetements/vetements-18.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-18b.jpg"], desc: "Ensemble jean papillons & t-shirt noeud rose en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 117, nom: "Ensemble jean 77 & body BE HAPPY", prix: 16500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-117.jpg", cover: "images/portes/porte-117.jpg", image: "images/vetements/vetements-19.jpg", badge: "", galerie: ["images/vetements/vetements-19b.jpg"], desc: "Ensemble jean 77 & body BE HAPPY en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 118, nom: "Ensemble jean Chanel & t-shirt chat", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-118.jpg", cover: "images/portes/porte-118.jpg", image: "images/vetements/vetements-20.jpg", badge: "Best", galerie: ["images/vetements/vetements-20b.jpg", "images/vetements/vetements-20c.jpg"], desc: "Ensemble jean Chanel & t-shirt chat en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 119, nom: "T-shirt blanc Teddy REVION", prix: 6500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-119.jpg", cover: "images/portes/porte-119.jpg", image: "images/vetements/vetements-21.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 120, nom: "Ensemble jean étoiles & t-shirt tulle crème", prix: 17500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-120.jpg", cover: "images/portes/porte-120.jpg", image: "images/vetements/vetements-22.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-22b.jpg", "images/vetements/vetements-22c.jpg"], desc: "Ensemble jean étoiles & t-shirt tulle crème en tulle aérien. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 121, nom: "Ensemble jean strass & t-shirt crème appliqué", prix: 19000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-121.jpg", cover: "images/portes/porte-121.jpg", image: "images/vetements/vetements-23.jpg", badge: "", galerie: ["images/vetements/vetements-23b.jpg", "images/vetements/vetements-23c.jpg"], desc: "Ensemble jean strass & t-shirt crème appliqué en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 122, nom: "Ensemble jean papillon noir & t-shirt rose noeud", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-122.jpg", cover: "images/portes/porte-122.jpg", image: "images/vetements/vetements-24.jpg", badge: "Best", galerie: ["images/vetements/vetements-24b.jpg", "images/vetements/vetements-24c.jpg"], desc: "Ensemble jean papillon noir & t-shirt rose noeud en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 123, nom: "Ensemble jean strass & t-shirt rose appliqué", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-123.jpg", cover: "images/portes/porte-123.jpg", image: "images/vetements/vetements-25.jpg", badge: "Tendance", desc: "Ensemble jean strass & t-shirt rose appliqué en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 124, nom: "Ensemble jean & t-shirt rouge appliqué", prix: 17500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-124.jpg", cover: "images/portes/porte-124.jpg", image: "images/vetements/vetements-26.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-26b.jpg", "images/vetements/vetements-30.jpg", "images/vetements/vetements-30b.jpg"], desc: "Ensemble jean & t-shirt rouge appliqué en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 125, nom: "Ensemble jean noir étoiles & t-shirt chat", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-125.jpg", cover: "images/portes/porte-125.jpg", image: "images/vetements/vetements-27.jpg", badge: "Best", galerie: ["images/vetements/vetements-27b.jpg", "images/vetements/vetements-27c.jpg"], desc: "Ensemble jean noir étoiles & t-shirt chat en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 126, nom: "Ensemble jean papillons & t-shirt crème strass", prix: 18000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-126.jpg", cover: "images/portes/porte-126.jpg", image: "images/vetements/vetements-28.jpg", badge: "", galerie: ["images/vetements/vetements-28b.jpg", "images/vetements/vetements-28c.jpg", "images/vetements/vetements-28d.jpg"], desc: "Ensemble jean papillons & t-shirt crème strass en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 127, nom: "Ensemble jean papillons & t-shirt jaune Dior", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-127.jpg", cover: "images/portes/porte-127.jpg", image: "images/vetements/vetements-29.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-29b.jpg", "images/vetements/vetements-29c.jpg"], desc: "Ensemble jean papillons & t-shirt jaune Dior en denim résistant. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 128, nom: "T-shirt rose Dior & foulard", prix: 8000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-128.jpg", cover: "images/portes/porte-128.jpg", image: "images/vetements/vetements-31.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 129, nom: "T-shirt rose noeud sequins", prix: 7000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-129.jpg", cover: "images/portes/porte-129.jpg", image: "images/vetements/vetements-32.jpg", badge: "", galerie: ["images/vetements/vetements-32b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 130, nom: "T-shirt noir logo strass blanc", prix: 7500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-130.jpg", cover: "images/portes/porte-130.jpg", image: "images/vetements/vetements-33.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 131, nom: "T-shirt crème Dior perles & noeud", prix: 8000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-131.jpg", cover: "images/portes/porte-131.jpg", image: "images/vetements/vetements-34.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 132, nom: "Ensemble jean blanc strass 2 pièces", prix: 24500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-132.jpg", cover: "images/portes/porte-132.jpg", image: "images/vetements/vetements-35.jpg", badge: "Best", galerie: ["images/vetements/vetements-35b.jpg"], desc: "Ensemble jean blanc strass 2 pièces en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 133, nom: "Robe rouge froufrous & strass", prix: 22000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-133.jpg", cover: "images/portes/porte-133.jpg", image: "images/vetements/vetements-36.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 134, nom: "Ensemble veste & short blanc strass", prix: 24000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-134.jpg", cover: "images/portes/porte-134.jpg", image: "images/vetements/vetements-37.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 135, nom: "Robe crème tulle & noeud satin", prix: 21000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-135.jpg", cover: "images/portes/porte-135.jpg", image: "images/vetements/vetements-38.jpg", badge: "", galerie: ["images/vetements/vetements-38b.jpg"], desc: "Robe crème tulle & noeud satin en satin lumineux. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 136, nom: "Robe rose tulle froufrous", prix: 20000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-136.jpg", cover: "images/portes/porte-136.jpg", image: "images/vetements/vetements-39.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-39b.jpg"], desc: "Robe rose tulle froufrous en tulle aérien. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 137, nom: "Robe rose poudré volants", prix: 21500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-137.jpg", cover: "images/portes/porte-137.jpg", image: "images/vetements/vetements-40.jpg", badge: "", galerie: ["images/vetements/vetements-40b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 138, nom: "Robe bleu marine tulle & strass", prix: 23000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-138.jpg", cover: "images/portes/porte-138.jpg", image: "images/vetements/vetements-41.jpg", badge: "Best", galerie: ["images/vetements/vetements-41b.jpg"], desc: "Robe bleu marine tulle & strass en tulle aérien. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 139, nom: "Robe rose tulle & papillon brodé", prix: 22000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-139.jpg", cover: "images/portes/porte-139.jpg", image: "images/vetements/vetements-42.jpg", badge: "Best", galerie: ["images/vetements/vetements-42b.jpg"], desc: "Robe rose tulle & papillon brodé en tulle aérien. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 140, nom: "Robe rose tulle ceinture satin", prix: 20500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-140.jpg", cover: "images/portes/porte-140.jpg", image: "images/vetements/vetements-43.jpg", badge: "", desc: "Robe rose tulle ceinture satin en satin lumineux. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 141, nom: "Ensemble jean gris LV & t-shirt", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-141.jpg", cover: "images/portes/porte-141.jpg", image: "images/vetements/vetements-44.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-44b.jpg", "images/vetements/vetements-44c.jpg"], desc: "Ensemble jean gris LV & t-shirt en denim résistant. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 142, nom: "Ensemble jean bleu LIA & t-shirt", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-142.jpg", cover: "images/portes/porte-142.jpg", image: "images/vetements/vetements-45.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-45b.jpg", "images/vetements/vetements-45c.jpg"], desc: "Ensemble jean bleu LIA & t-shirt en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 143, nom: "Survêtement beige strass & t-shirt FASHION", prix: 27000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-143.jpg", cover: "images/portes/porte-143.jpg", image: "images/vetements/vetements-46.jpg", badge: "Best", galerie: ["images/vetements/vetements-46b.jpg", "images/vetements/vetements-46c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 144, nom: "Ensemble jean noir & veste strass", prix: 26500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-144.jpg", cover: "images/portes/porte-144.jpg", image: "images/vetements/vetements-47.jpg", badge: "Best", galerie: ["images/vetements/vetements-47b.jpg", "images/vetements/vetements-47c.jpg", "images/vetements/vetements-47d.jpg"], desc: "Ensemble jean noir & veste strass en denim résistant. Une pièce choisie pour anniversaires, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 145, nom: "Ensemble salopette étoiles & t-shirt noir", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-145.jpg", cover: "images/portes/porte-145.jpg", image: "images/vetements/vetements-48.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-48b.jpg", "images/vetements/vetements-48c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 146, nom: "Ensemble salopette jean & t-shirt blanc", prix: 19000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-146.jpg", cover: "images/portes/porte-146.jpg", image: "images/vetements/vetements-49.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-49b.jpg", "images/vetements/vetements-49c.jpg"], desc: "Ensemble salopette jean & t-shirt blanc en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 147, nom: "Ensemble jean noir strass & t-shirt Bob Marley", prix: 21000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-147.jpg", cover: "images/portes/porte-147.jpg", image: "images/vetements/vetements-50.jpg", badge: "Best", galerie: ["images/vetements/vetements-50b.jpg", "images/vetements/vetements-50c.jpg"], desc: "Ensemble jean noir strass & t-shirt Bob Marley en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 148, nom: "Ensemble jean délavé 3 pièces", prix: 23500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-148.jpg", cover: "images/portes/porte-148.jpg", image: "images/vetements/vetements-51.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-51b.jpg", "images/vetements/vetements-51c.jpg", "images/vetements/vetements-51d.jpg"], desc: "Ensemble jean délavé 3 pièces en denim résistant. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 149, nom: "Survêtement noir sport", prix: 20000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-149.jpg", cover: "images/portes/porte-149.jpg", image: "images/vetements/vetements-52.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 150, nom: "Ensemble JJDKWR Minnie", prix: 22000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-150.jpg", cover: "images/portes/porte-150.jpg", image: "images/vetements/vetements-53.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-53b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour fêtes de famille.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 151, nom: "Ensemble jean étoilé & t-shirt", prix: 19500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-151.jpg", cover: "images/portes/porte-151.jpg", image: "images/vetements/vetements-54.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-54b.jpg", "images/vetements/vetements-54c.jpg"], desc: "Ensemble jean étoilé & t-shirt en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 152, nom: "Ensemble jean délavé cargo", prix: 23000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-152.jpg", cover: "images/portes/porte-152.jpg", image: "images/vetements/vetements-55.jpg", badge: "Best", desc: "Ensemble jean délavé cargo en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Tissu doux pour la peau", "Lavage machine", "Confortable pour bouger librement"] },
  { id: 153, nom: "Ensemble noir & t-shirt jaune PAPA", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-153.jpg", cover: "images/portes/porte-153.jpg", image: "images/vetements/vetements-56.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour anniversaires.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 154, nom: "Ensemble noir & t-shirt jaune lunettes", prix: 19000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-154.jpg", cover: "images/portes/porte-154.jpg", image: "images/vetements/vetements-57.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 155, nom: "Ensemble sport blanc & marine", prix: 22000, categorie: "homme", type: "vetement", porte: "images/portes/porte-155.jpg", cover: "images/portes/porte-155.jpg", image: "images/vetements/vetements-58.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-58b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 156, nom: "Jupe noire tulle & satin", prix: 15000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-156.jpg", cover: "images/portes/porte-156.jpg", image: "images/vetements/vetements-59.jpg", badge: "Best", desc: "Jupe noire tulle & satin en satin lumineux. Une pièce choisie pour sorties du week-end, taillée pour durer.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 157, nom: "Ensemble blanc plissé", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-157.jpg", cover: "images/portes/porte-157.jpg", image: "images/vetements/vetements-60.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-60b.jpg", "images/vetements/vetements-60c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 158, nom: "Ensemble beige chemise & pantalon", prix: 23000, categorie: "femme", type: "vetement", porte: "images/portes/porte-158.jpg", cover: "images/portes/porte-158.jpg", image: "images/vetements/vetements-61b.jpg", badge: "Best", galerie: ["images/vetements/vetements-62b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 159, nom: "Ensemble fluide fleuri vert", prix: 25000, categorie: "femme", type: "vetement", porte: "images/portes/porte-159.jpg", cover: "images/portes/porte-159.jpg", image: "images/vetements/vetements-62.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-63.jpg", "images/vetements/vetements-63b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 160, nom: "Ensemble de travail GETEX", prix: 28000, categorie: "homme", type: "vetement", porte: "images/portes/porte-160.jpg", cover: "images/portes/porte-160.jpg", image: "images/vetements/vetements-64.jpg", badge: "Best", galerie: ["images/vetements/vetements-64c.jpg", "images/vetements/vetements-64d.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 161, nom: "Chaussures de sécurité GETEX", prix: 26000, categorie: "homme", type: "chaussure", porte: "images/portes/porte-161.jpg", cover: "images/portes/porte-161.jpg", image: "images/vetements/vetements-64b.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Tissu solide, tenue impeccable", "Facile à assortir", "Coupe nette et moderne"] },
  { id: 162, nom: "Short de travail navy GETEX", prix: 12000, categorie: "homme", type: "vetement", porte: "images/portes/porte-162.jpg", cover: "images/portes/porte-162.jpg", image: "images/vetements/vetements-65.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 163, nom: "Survêtement Adidas & Fila blanc marine", prix: 32000, categorie: "homme", type: "vetement", porte: "images/portes/porte-163.jpg", cover: "images/portes/porte-163.jpg", image: "images/vetements/vetements-66c.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties décontractées.", points: ["Tissu solide, tenue impeccable", "Coupe nette et moderne", "Facile à assortir"] },
  { id: 164, nom: "Débardeur Adidas Team Sports", prix: 14000, categorie: "homme", type: "vetement", porte: "images/portes/porte-164.jpg", cover: "images/portes/porte-164.jpg", image: "images/vetements/vetements-67.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties décontractées.", points: ["Facile à assortir", "Tissu solide, tenue impeccable", "Coupe nette et moderne"] },
  { id: 165, nom: "Ensemble training Adidas bleu", prix: 30000, categorie: "homme", type: "vetement", porte: "images/portes/porte-165.jpg", cover: "images/portes/porte-165.jpg", image: "images/vetements/vetements-68.jpg", badge: "Tendance", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Facile à assortir", "Tissu solide, tenue impeccable", "Coupe nette et moderne"] },
  { id: 166, nom: "Short & débardeur Adidas", prix: 22000, categorie: "homme", type: "vetement", porte: "images/portes/porte-166.jpg", cover: "images/portes/porte-166.jpg", image: "images/vetements/vetements-69.jpg", badge: "", galerie: ["images/vetements/vetements-69b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Facile à assortir", "Tissu solide, tenue impeccable", "Coupe nette et moderne"] },
  { id: 167, nom: "Pantalon Adidas FIB marine", prix: 18000, categorie: "homme", type: "vetement", porte: "images/portes/porte-167.jpg", cover: "images/portes/porte-167.jpg", image: "images/vetements/vetements-70.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties décontractées.", points: ["Coupe nette et moderne", "Facile à assortir", "Tissu solide, tenue impeccable"] },
  { id: 168, nom: "Pantalon Adidas FIB navy", prix: 18000, categorie: "homme", type: "vetement", porte: "images/portes/porte-168.jpg", cover: "images/portes/porte-168.jpg", image: "images/vetements/vetements-71.jpg", badge: "", galerie: ["images/vetements/vetements-71b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Facile à assortir", "Tissu solide, tenue impeccable", "Coupe nette et moderne"] },
  { id: 169, nom: "Pantalon fluide imprimé léopard rose", prix: 16000, categorie: "femme", type: "vetement", porte: "images/portes/porte-169.jpg", cover: "images/portes/porte-169.jpg", image: "images/vetements/vetements-72.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-72b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 170, nom: "Ensemble fluide bleu & turquoise", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-170.jpg", cover: "images/portes/porte-170.jpg", image: "images/vetements/vetements-73.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-73b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 171, nom: "Combinaison noire froncée", prix: 21000, categorie: "femme", type: "vetement", porte: "images/portes/porte-171.jpg", cover: "images/portes/porte-171.jpg", image: "images/vetements/vetements-74.jpg", badge: "Best", galerie: ["images/vetements/vetements-74b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 172, nom: "Ensemble satin lilas strass", prix: 26000, categorie: "femme", type: "vetement", porte: "images/portes/porte-172.jpg", cover: "images/portes/porte-172.jpg", image: "images/vetements/vetements-75.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-76.jpg"], desc: "Ensemble satin lilas strass en satin lumineux. Une pièce choisie pour week-ends, taillée pour durer.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 173, nom: "Ensemble rayé chemise & pantalon", prix: 25000, categorie: "femme", type: "vetement", porte: "images/portes/porte-173.jpg", cover: "images/portes/porte-173.jpg", image: "images/vetements/vetements-77.jpg", badge: "Best", galerie: ["images/vetements/vetements-77b.jpg", "images/vetements/vetements-77c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 174, nom: "Combinaison velours chocolat", prix: 22000, categorie: "femme", type: "vetement", porte: "images/portes/porte-174.jpg", cover: "images/portes/porte-174.jpg", image: "images/vetements/vetements-78.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-78b.jpg"], desc: "Combinaison velours chocolat en velours doux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 175, nom: "Ensemble velours vert & fleurs", prix: 28000, categorie: "femme", type: "vetement", porte: "images/portes/porte-175.jpg", cover: "images/portes/porte-175.jpg", image: "images/vetements/vetements-79.jpg", badge: "Best", galerie: ["images/vetements/vetements-79b.jpg"], desc: "Ensemble velours vert & fleurs en velours doux. Une pièce choisie pour sorties en ville, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 176, nom: "Top noir tulle volants", prix: 12000, categorie: "femme", type: "vetement", porte: "images/portes/porte-176.jpg", cover: "images/portes/porte-176.jpg", image: "images/vetements/vetements-80.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-80b.jpg"], desc: "Top noir tulle volants en tulle aérien. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 177, nom: "Boléro velours vert & fleurs", prix: 14000, categorie: "femme", type: "vetement", porte: "images/portes/porte-177.jpg", cover: "images/portes/porte-177.jpg", image: "images/vetements/vetements-81.jpg", badge: "", desc: "Boléro velours vert & fleurs en velours doux. Une pièce choisie pour bureau et after-work, taillée pour durer.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 178, nom: "Haut & pantalon satin fleuri", prix: 26000, categorie: "femme", type: "vetement", porte: "images/portes/porte-178.jpg", cover: "images/portes/porte-178.jpg", image: "images/vetements/vetements-82.jpg", badge: "Best", galerie: ["images/vetements/vetements-82b.jpg"], desc: "Haut & pantalon satin fleuri en satin lumineux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 179, nom: "Jupe longue vert & bordeaux", prix: 17000, categorie: "femme", type: "vetement", porte: "images/portes/porte-179.jpg", cover: "images/portes/porte-179.jpg", image: "images/vetements/vetements-83.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-83b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 180, nom: "Jupe fleurie marron fluide", prix: 15000, categorie: "femme", type: "vetement", porte: "images/portes/porte-180.jpg", cover: "images/portes/porte-180.jpg", image: "images/vetements/vetements-84.jpg", badge: "", galerie: ["images/vetements/vetements-84b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 181, nom: "Combinaison bleu lagon volants", prix: 22000, categorie: "femme", type: "vetement", porte: "images/portes/porte-181.jpg", cover: "images/portes/porte-181.jpg", image: "images/vetements/vetements-85.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-85b.jpg", "images/vetements/vetements-85c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 182, nom: "Top satin bleu fleuri dos nu", prix: 13000, categorie: "femme", type: "vetement", porte: "images/portes/porte-182.jpg", cover: "images/portes/porte-182.jpg", image: "images/vetements/vetements-86.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-86b.jpg"], desc: "Top satin bleu fleuri dos nu en satin lumineux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 183, nom: "Ensemble short & haut fleuri jaune", prix: 17000, categorie: "femme", type: "vetement", porte: "images/portes/porte-183.jpg", cover: "images/portes/porte-183.jpg", image: "images/vetements/vetements-87.jpg", badge: "Best", galerie: ["images/vetements/vetements-87b.jpg", "images/vetements/vetements-87c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 184, nom: "Ensemble pois noir & blanc", prix: 19000, categorie: "femme", type: "vetement", porte: "images/portes/porte-184.jpg", cover: "images/portes/porte-184.jpg", image: "images/vetements/vetements-88.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-88b.jpg", "images/vetements/vetements-88c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 185, nom: "Ensemble corail lin", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-185.jpg", cover: "images/portes/porte-185.jpg", image: "images/vetements/vetements-89.jpg", badge: "Best", galerie: ["images/vetements/vetements-89b.jpg", "images/vetements/vetements-89c.jpg"], desc: "Ensemble corail lin en lin respirant. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 186, nom: "Robe longue bleu roi satin", prix: 29000, categorie: "femme", type: "vetement", porte: "images/portes/porte-186.jpg", cover: "images/portes/porte-186.jpg", image: "images/vetements/vetements-90.jpg", badge: "Best", galerie: ["images/vetements/vetements-90b.jpg", "images/vetements/vetements-90c.jpg"], desc: "Robe longue bleu roi satin en satin lumineux. Une pièce choisie pour sorties en ville, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 187, nom: "Ensemble top & pantalon navy", prix: 21000, categorie: "femme", type: "vetement", porte: "images/portes/porte-187.jpg", cover: "images/portes/porte-187.jpg", image: "images/vetements/vetements-91.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-91b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 188, nom: "Survêtement Pindal rouge", prix: 28000, categorie: "homme", type: "vetement", porte: "images/portes/porte-188.jpg", cover: "images/portes/porte-188.jpg", image: "images/vetements/vetements-92c.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau.", points: ["Tissu solide, tenue impeccable", "Coupe nette et moderne", "Facile à assortir"] },
  { id: 189, nom: "Casque audio rouge & noir", prix: 8500, categorie: "accessoires", type: "audio", porte: "images/portes/porte-189.jpg", cover: "images/portes/porte-189.jpg", image: "images/vetements/vetements-93.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour les sorties.", points: ["Léger et pratique", "Finitions soignées", "Se marie avec toutes vos tenues"] },
  { id: 190, nom: "Ensemble tacheté bleu & olive", prix: 23000, categorie: "femme", type: "vetement", porte: "images/portes/porte-190.jpg", cover: "images/portes/porte-190.jpg", image: "images/vetements/vetements-94b.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-94.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 191, nom: "Gilet tacheté bleu & olive", prix: 13500, categorie: "femme", type: "vetement", porte: "images/portes/porte-191.jpg", cover: "images/portes/porte-191.jpg", image: "images/vetements/vetements-95.jpg", badge: "", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 192, nom: "Robe droite fleurs bleues", prix: 18000, categorie: "femme", type: "vetement", porte: "images/portes/porte-192.jpg", cover: "images/portes/porte-192.jpg", image: "images/vetements/vetements-96.jpg", badge: "Nouveau", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour week-ends.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 193, nom: "Jupe verte imprimé fleurs", prix: 14500, categorie: "femme", type: "vetement", porte: "images/portes/porte-193.jpg", cover: "images/portes/porte-193.jpg", image: "images/vetements/vetements-97.jpg", badge: "", galerie: ["images/vetements/vetements-98.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 194, nom: "Robe dorée pailletée", prix: 32000, categorie: "femme", type: "vetement", porte: "images/portes/porte-194.jpg", cover: "images/portes/porte-194.jpg", image: "images/vetements/vetements-99.jpg", badge: "Best", desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 195, nom: "Robe palmier vert d'eau", prix: 20000, categorie: "femme", type: "vetement", porte: "images/portes/porte-195.jpg", cover: "images/portes/porte-195.jpg", image: "images/vetements/vetements-101.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-101b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 196, nom: "Robe satin vert anis", prix: 22000, categorie: "femme", type: "vetement", porte: "images/portes/porte-196.jpg", cover: "images/portes/porte-196.jpg", image: "images/vetements/vetements-102.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-102b.jpg"], desc: "Robe satin vert anis en satin lumineux. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 197, nom: "Ensemble 2 pièces fleurs vertes", prix: 18500, categorie: "femme", type: "vetement", porte: "images/portes/porte-197.jpg", cover: "images/portes/porte-197.jpg", image: "images/vetements/vetements-103.jpg", badge: "", galerie: ["images/vetements/vetements-103b.jpg", "images/vetements/vetements-103c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 198, nom: "Robe satin orange & résille", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-198.jpg", cover: "images/portes/porte-198.jpg", image: "images/vetements/vetements-104.jpg", badge: "Best", galerie: ["images/vetements/vetements-104b.jpg"], desc: "Robe satin orange & résille en satin lumineux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 199, nom: "Ensemble 3 pièces satin lilas Strass", prix: 34000, categorie: "femme", type: "vetement", porte: "images/portes/porte-199.jpg", cover: "images/portes/porte-199.jpg", image: "images/vetements/vetements-105.jpg", badge: "Best", galerie: ["images/vetements/vetements-105b.jpg", "images/vetements/vetements-105c.jpg", "images/vetements/vetements-105d.jpg", "images/vetements/vetements-105e.jpg"], desc: "Ensemble 3 pièces satin lilas Strass en satin lumineux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 200, nom: "Robe tulle lilas imprimé", prix: 23000, categorie: "femme", type: "vetement", porte: "images/portes/porte-200.jpg", cover: "images/portes/porte-200.jpg", image: "images/vetements/vetements-106.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-106b.jpg"], desc: "Robe tulle lilas imprimé en tulle aérien. Une pièce choisie pour bureau et after-work, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 201, nom: "Robe rose dentelle fleurie", prix: 21000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-201.jpg", cover: "images/portes/porte-201.jpg", image: "images/vetements/vetements-107.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-107b.jpg"], desc: "Robe rose dentelle fleurie en dentelle délicate. Une pièce choisie pour fêtes de famille, taillée pour durer.", points: ["Lavage machine", "Tissu doux pour la peau", "Confortable pour bouger librement"] },
  { id: 202, nom: "Ensemble rayé rouge & blanc", prix: 22000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-202.jpg", cover: "images/portes/porte-202.jpg", image: "images/vetements/vetements-108.jpg", badge: "", galerie: ["images/vetements/vetements-108b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Confortable pour bouger librement", "Lavage machine", "Tissu doux pour la peau"] },
  { id: 203, nom: "Ensemble rose volants 2 pièces", prix: 18500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-203.jpg", cover: "images/portes/porte-203.jpg", image: "images/vetements/vetements-109.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-109b.jpg", "images/vetements/vetements-109c.jpg", "images/vetements/vetements-109d.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour école.", points: ["Tissu doux pour la peau", "Confortable pour bouger librement", "Lavage machine"] },
  { id: 204, nom: "Ensemble satin bordeaux & prune", prix: 28000, categorie: "femme", type: "vetement", porte: "images/portes/porte-204.jpg", cover: "images/portes/porte-204.jpg", image: "images/vetements/vetements-110.jpg", badge: "", galerie: ["images/vetements/vetements-110b.jpg", "images/vetements/vetements-110c.jpg", "images/vetements/vetements-110d.jpg"], desc: "Ensemble satin bordeaux & prune en satin lumineux. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 205, nom: "Jupe satin prune brodée", prix: 15000, categorie: "femme", type: "vetement", porte: "images/portes/porte-205.jpg", cover: "images/portes/porte-205.jpg", image: "images/vetements/vetements-111.jpg", badge: "", galerie: ["images/vetements/vetements-111b.jpg"], desc: "Jupe satin prune brodée en satin lumineux. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 206, nom: "Ensemble 2 pièces imprimé éclairs", prix: 19500, categorie: "femme", type: "vetement", porte: "images/portes/porte-206.jpg", cover: "images/portes/porte-206.jpg", image: "images/vetements/vetements-112.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-112b.jpg", "images/vetements/vetements-112c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux"] },
  { id: 207, nom: "Ensemble 2 pièces marine & or", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-207.jpg", cover: "images/portes/porte-207.jpg", image: "images/vetements/vetements-113.jpg", badge: "", galerie: ["images/vetements/vetements-113b.jpg", "images/vetements/vetements-113c.jpg", "images/vetements/vetements-113d.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 208, nom: "Ensemble floral rose poudré", prix: 23000, categorie: "femme", type: "vetement", porte: "images/portes/porte-208.jpg", cover: "images/portes/porte-208.jpg", image: "images/vetements/vetements-114.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-114b.jpg", "images/vetements/vetements-114c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 209, nom: "Robe jean fleurs blanches", prix: 17500, categorie: "enfant", type: "vetement", porte: "images/portes/porte-209.jpg", cover: "images/portes/porte-209.jpg", image: "images/vetements/vetements-115.jpg", badge: "", galerie: ["images/vetements/vetements-115b.jpg"], desc: "Robe jean fleurs blanches en denim résistant. Une pièce choisie pour école, taillée pour durer.", points: ["Confortable pour bouger librement", "Tissu doux pour la peau", "Lavage machine"] },
  { id: 210, nom: "Robe bleu roi boutonnée", prix: 19000, categorie: "enfant", type: "vetement", porte: "images/portes/porte-210.jpg", cover: "images/portes/porte-210.jpg", image: "images/vetements/vetements-116.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-116b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties du week-end.", points: ["Lavage machine", "Confortable pour bouger librement", "Tissu doux pour la peau"] },
  { id: 211, nom: "Ensemble gilet & pantalon chocolat", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-211.jpg", cover: "images/portes/porte-211.jpg", image: "images/vetements/vetements-117.jpg", badge: "", galerie: ["images/vetements/vetements-118.jpg", "images/vetements/vetements-118b.jpg", "images/vetements/vetements-118e.jpg", "images/vetements/vetements-118c.jpg", "images/vetements/vetements-118d.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 213, nom: "Robe rouge dentelle blanche", prix: 26000, categorie: "femme", type: "vetement", porte: "images/portes/porte-213.jpg", cover: "images/portes/porte-213.jpg", image: "images/vetements/vetements-119.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-119b.jpg"], desc: "Robe rouge dentelle blanche en dentelle délicate. Une pièce choisie pour sorties en ville, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 214, nom: "Robe longue satinée turquoise", prix: 29000, categorie: "femme", type: "vetement", porte: "images/portes/porte-214.jpg", cover: "images/portes/porte-214.jpg", image: "images/vetements/vetements-120.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-120c.jpg", "images/vetements/vetements-120d.jpg", "images/vetements/vetements-120e.jpg"], desc: "Robe longue satinée turquoise en satin lumineux. Une pièce choisie pour bureau et after-work, taillée pour durer.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 215, nom: "Corset doré fleurs roses Strass", prix: 27000, categorie: "femme", type: "vetement", porte: "images/portes/porte-215.jpg", cover: "images/portes/porte-215.jpg", image: "images/vetements/vetements-121.jpg", badge: "Best", galerie: ["images/vetements/vetements-121b.jpg", "images/vetements/vetements-121e.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 216, nom: "Robe longue bordeaux fleurs argentées", prix: 27000, categorie: "femme", type: "vetement", porte: "images/portes/porte-216.jpg", cover: "images/portes/porte-216.jpg", image: "images/vetements/vetements-122b.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-122c.jpg", "images/vetements/vetements-122d.jpg", "images/vetements/vetements-122e.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 217, nom: "Ensemble 2 pièces fleurs jaunes & safran", prix: 19500, categorie: "femme", type: "vetement", porte: "images/portes/porte-217.jpg", cover: "images/portes/porte-217.jpg", image: "images/vetements/vetements-123.jpg", badge: "", galerie: ["images/vetements/vetements-123b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Tissu sélectionné à la main", "Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée"] },
  { id: 218, nom: "Robe bustier bleu pétrole dentelle", prix: 23000, categorie: "femme", type: "vetement", porte: "images/portes/porte-218.jpg", cover: "images/portes/porte-218.jpg", image: "images/vetements/vetements-124.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-124b.jpg", "images/vetements/vetements-124c.jpg"], desc: "Robe bustier bleu pétrole dentelle en dentelle délicate. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 219, nom: "Ensemble 2 pièces soie rouge & or", prix: 21000, categorie: "femme", type: "vetement", porte: "images/portes/porte-219.jpg", cover: "images/portes/porte-219.jpg", image: "images/vetements/vetements-125.jpg", badge: "", galerie: ["images/vetements/vetements-125b.jpg"], desc: "Ensemble 2 pièces soie rouge & or en toucher soyeux. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 220, nom: "Ensemble blanc lin 2 pièces", prix: 25000, categorie: "homme", type: "vetement", porte: "images/portes/porte-220.jpg", cover: "images/portes/porte-220.jpg", image: "images/vetements/vetements-126.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-126b.jpg", "images/vetements/vetements-126c.jpg"], desc: "Ensemble blanc lin 2 pièces en lin respirant. Une pièce choisie pour événements de famille, taillée pour durer.", points: ["Coupe nette et moderne", "Facile à assortir", "Tissu solide, tenue impeccable"] },
  { id: 221, nom: "Ensemble soie violet 2 pièces", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-221.jpg", cover: "images/portes/porte-221.jpg", image: "images/vetements/vetements-127.jpg", badge: "", galerie: ["images/vetements/vetements-127b.jpg"], desc: "Ensemble soie violet 2 pièces en toucher soyeux. Une pièce choisie pour bureau et after-work, taillée pour durer.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 222, nom: "Ensemble veste & pantalon marine", prix: 26000, categorie: "homme", type: "vetement", porte: "images/portes/porte-222.jpg", cover: "images/portes/porte-222.jpg", image: "images/vetements/vetements-128.jpg", badge: "", galerie: ["images/vetements/vetements-128b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau.", points: ["Coupe nette et moderne", "Facile à assortir", "Tissu solide, tenue impeccable"] },
  { id: 223, nom: "Ensemble veste & pantalon rouge", prix: 24000, categorie: "homme", type: "vetement", porte: "images/portes/porte-223.jpg", cover: "images/portes/porte-223.jpg", image: "images/vetements/vetements-129.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-129b.jpg", "images/vetements/vetements-129c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour événements de famille.", points: ["Tissu solide, tenue impeccable", "Facile à assortir", "Coupe nette et moderne"] },
  { id: 224, nom: "Ensemble chemise & pantalon satin bleu ciel", prix: 26000, categorie: "homme", type: "vetement", porte: "images/portes/porte-224.jpg", cover: "images/portes/porte-224.jpg", image: "images/vetements/vetements-130.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-130b.jpg", "images/vetements/vetements-130c.jpg", "images/vetements/vetements-131.jpg"], desc: "Ensemble chemise & pantalon satin bleu ciel en satin lumineux. Une pièce choisie pour bureau, taillée pour durer.", points: ["Coupe nette et moderne", "Tissu solide, tenue impeccable", "Facile à assortir"] },
  { id: 225, nom: "Robe chocolat smocks & volants", prix: 19500, categorie: "femme", type: "vetement", porte: "images/portes/porte-225.jpg", cover: "images/portes/porte-225.jpg", image: "images/vetements/vetements-132.jpg", badge: "", galerie: ["images/vetements/vetements-132b.jpg", "images/vetements/vetements-132c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour bureau et after-work.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 226, nom: "Robe noire chevrons satinés", prix: 22000, categorie: "femme", type: "vetement", porte: "images/portes/porte-226.jpg", cover: "images/portes/porte-226.jpg", image: "images/vetements/vetements-133.jpg", badge: "", galerie: ["images/vetements/vetements-133b.jpg"], desc: "Robe noire chevrons satinés en satin lumineux. Une pièce choisie pour mariages et baptêmes, taillée pour durer.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 227, nom: "Ensemble 2 pièces voile orangé fleurs", prix: 21500, categorie: "femme", type: "vetement", porte: "images/portes/porte-227.jpg", cover: "images/portes/porte-227.jpg", image: "images/vetements/vetements-134.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-134b.jpg", "images/vetements/vetements-134c.jpg"], desc: "Ensemble 2 pièces voile orangé fleurs en voile léger. Une pièce choisie pour bureau et after-work, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 228, nom: "Jupe paréo fleurs jaunes & safran", prix: 15000, categorie: "femme", type: "vetement", porte: "images/portes/porte-228.jpg", cover: "images/portes/porte-228.jpg", image: "images/vetements/vetements-228.jpg", badge: "", galerie: ["images/vetements/vetements-228b.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Entretien facile, lavage doux", "Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main"] },
  { id: 229, nom: "Robe satin gris brodée fleurs roses", prix: 24000, categorie: "femme", type: "vetement", porte: "images/portes/porte-229.jpg", cover: "images/portes/porte-229.jpg", image: "images/vetements/vetements-229.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-229b.jpg", "images/vetements/vetements-229c.jpg"], desc: "Robe satin gris brodée fleurs roses en satin lumineux. Une pièce choisie pour cérémonies, taillée pour durer.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 230, nom: "Robe fuchsia fleurs argentées", prix: 23500, categorie: "femme", type: "vetement", porte: "images/portes/porte-230.jpg", cover: "images/portes/porte-230.jpg", image: "images/vetements/vetements-230.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-230b.jpg", "images/vetements/vetements-230c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Entretien facile, lavage doux", "Tissu sélectionné à la main", "Coupe flatteuse, confort toute la journée"] },
  { id: 231, nom: "Ensemble chemise & jupe bleu ciel", prix: 22000, categorie: "femme", type: "vetement", porte: "images/portes/porte-231.jpg", cover: "images/portes/porte-231.jpg", image: "images/vetements/vetements-231.jpg", badge: "", galerie: ["images/vetements/vetements-231b.jpg", "images/vetements/vetements-231c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour mariages et baptêmes.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 232, nom: "Robe bustier violette & châle assorti", prix: 26000, categorie: "femme", type: "vetement", porte: "images/portes/porte-232.jpg", cover: "images/portes/porte-232.jpg", image: "images/vetements/vetements-232.jpg", badge: "Best", galerie: ["images/vetements/vetements-232b.jpg", "images/vetements/vetements-232c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour sorties en ville.", points: ["Coupe flatteuse, confort toute la journée", "Entretien facile, lavage doux", "Tissu sélectionné à la main"] },
  { id: 233, nom: "Robe marine pois & fleurs brodées", prix: 27000, categorie: "femme", type: "vetement", porte: "images/portes/porte-233.jpg", cover: "images/portes/porte-233.jpg", image: "images/vetements/vetements-233.jpg", badge: "", galerie: ["images/vetements/vetements-233b.jpg", "images/vetements/vetements-233c.jpg"], desc: "Une pièce sélectionnée par FOUMILAYO SHOP pour cérémonies.", points: ["Coupe flatteuse, confort toute la journée", "Tissu sélectionné à la main", "Entretien facile, lavage doux"] },
  { id: 234, nom: "Robe fleurie aquarelle ceinture rose", prix: 21000, categorie: "femme", type: "vetement", image: "images/vetements/vetements-234.jpg", porte: "images/portes/porte-234.jpg", cover: "images/portes/porte-234.jpg", badge: "Nouveau", galerie: ["images/vetements/vetements-234b.jpg"], desc: "Une robe fluide à l'imprimé aquarelle pastel, resserrée par une ceinture satin rose. Idéale pour un baptême, un brunch ou une sortie en ville.", points: ["Imprimé floral aquarelle unique", "Ceinture satin rose amovible", "Coupe ajustée, longueur genou"] },
  { id: 235, nom: "Robe bustier noire tulle & satin", prix: 23000, categorie: "femme", type: "vetement", image: "images/vetements/vetements-235.jpg", porte: "images/portes/porte-235.jpg", cover: "images/portes/porte-235.jpg", badge: "", galerie: ["images/vetements/vetements-235b.jpg"], desc: "Petite robe bustier en tulle et satin noir, buste drapé et jupe à volants légers. La pièce sûre pour vos soirées.", points: ["Bustier drapé maintenu", "Tulle superposé effet volume", "Noir intemporel, facile à assortir"] },
  { id: 236, nom: "Robe rouge mousseline volants", prix: 20000, categorie: "femme", type: "vetement", image: "images/vetements/vetements-236.jpg", porte: "images/portes/porte-236.jpg", cover: "images/portes/porte-236.jpg", badge: "Tendance", galerie: ["images/vetements/vetements-236b.jpg"], desc: "Robe rouge en mousseline avec bande de dentelle sous la poitrine et bas en mouchoirs qui bouge à chaque pas.", points: ["Mousseline légère et respirante", "Bande dentelle sous poitrine", "Ourlet mouchoirs, tombé fluide"] },
  { id: 237, nom: "Robe longue plissée turquoise", prix: 28000, categorie: "femme", type: "vetement", image: "images/vetements/vetements-237.jpg", porte: "images/portes/porte-237.jpg", cover: "images/portes/porte-237.jpg", badge: "Best", galerie: ["images/vetements/vetements-237b.jpg"], desc: "Robe longue en plissé turquoise, bretelles fines et décolleté drapé. Une silhouette élégante pour cérémonies et mariages.", points: ["Plissé froissé effet soie", "Longueur maxi, fente de marche", "Bleu turquoise profond"] },
];



let panier = [];
const grid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartPanel = document.getElementById('cart-panel');
const closeCart = document.getElementById('close-cart');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

// Affiche une photo si c'est un chemin de fichier, sinon l'émoji

/* ---------- Description courte (style fiche boutique) ---------- */
const DESC_TYPES = {
  vetement: {
    femme: ["Coupe flatteuse et tissu fluide, parfaite pour les cérémonies comme pour les sorties du week-end.",
            "Un tombé léger et confortable, facile à assortir avec vos accessoires préférés.",
            "Une silhouette élégante qui met la matière en valeur, du matin jusqu'au soir."],
    homme: ["Coupe nette et confortable, impeccable au bureau comme en sortie.",
            "Bien taillée et facile à porter, cette pièce tient la journée sans faux pli.",
            "Une matière agréable au porté et une finition soignée."],
    enfant: ["Confortable et facile à enfiler, l'enfant bouge librement sans être gêné.",
              "Douce sur la peau, résistante au lavage, pensée pour les enfants qui jouent.",
              "Un modèle coloré et solide, qui supporte les journées de récréation."],
    accessoires: ["Un accessoire qui rehausse la tenue en un geste.", "Un détail bien fini, facile à marier."]
  },
  chaussure: { femme: ["Confortable et bien maintenue, pour marcher sans effort toute la journée."],
               homme: ["Solide et confortable, un bon maintien au quotidien."],
               enfant: ["Légère et souple, facile à enfiler par un enfant."],
               accessoires: ["Confortable et bien maintenue au pied."] },
  sac: { femme: ["Bien structuré, assez spacieux pour l'essentiel et assez chic pour le soir."],
         accessoires: ["Pratique et soigné, au format juste pour le quotidien."] },
  lunette: { femme: ["Protège du soleil et rehausse le visage, monture légère."],
             homme: ["Monture légère et solide, protection anti-UV au quotidien."],
             enfant: ["Légère et colorée, pensée pour les petits yeux sensibles."] },
  montre: { femme: ["Bien lisible, bracelet ajustable et finition soignée."],
            homme: ["Boîtier solide, bracelet ajustable, finition soignée."],
            enfant: ["Colorée et solide, facile à régler pour un enfant."] },
  casquette: { enfant: ["Légère et respirante, elle protège du soleil pendant les jeux."] },
  audio: { accessoires: ["Son clair, bon maintien sur les oreilles et confort longue durée."] }
};
function courteDesc(p) {
  if (p.desc && p.desc.length > 0) return p.desc;
  const parType = DESC_TYPES[p.type] || DESC_TYPES.vetement;
  const choix = parType[p.categorie] || parType.femme || parType.accessoires || Object.values(parType)[0];
  return choix[Number(p.id) % choix.length];
}


/* ---------- Couverture de repli : silhouette « porté » (planche lookbook) ----------
   Tant que la photo mannequin dédiée n'existe pas, la carte affiche une planche
   silhouettée cohérente plutôt qu'une photo à plat. Dès qu'une image
   images/portes/porte-<id>.jpg est livrée, elle prend automatiquement la place. */
const SILHOUETTES = {
  /* silhouette pleine, dessinée en 200x420 (origine en haut) */
  femme: "M100 18c13 0 23 11 23 25s-10 25-23 25-23-11-23-25 10-25 23-25z"
       + "M88 74h24l4 16h-32z"
       + "M74 96c8-8 18-10 26-10s18 2 26 10l18 12-10 20-12-8 8 40-4 92h-12l-6-70-6 70H90l-4-92 8-40-12 8-10-20z"
       + "M96 260h10l6 130h-12zM104 260h-10l-6 130h12z",
  homme: "M100 18c13 0 24 11 24 26s-11 26-24 26-24-11-24-26 11-26 24-26z"
       + "M72 92c8-9 18-12 28-12s20 3 28 12l16 14-12 22-10-8 6 44-4 84h-14l-6-64-6 64H86l-4-84 6-44-10 8-12-22z"
       + "M96 252h8l4 140h-12zM104 252h-8l-4 140h12z",
  enfant: "M100 24c13 0 23 11 23 25s-10 25-23 25-23-11-23-25 10-25 23-25z"
       + "M78 96c7-8 15-11 22-11s15 3 22 11l14 12-9 18-10-7 6 38-4 66h-11l-5-50-5 50H88l-4-66 6-38-10 7-9-18z"
       + "M94 224h8l3 96h-11zM106 224h-8l-3 96h11z"
};
const XMLESC = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function silhouetteCover(p) {
  const g = p.categorie === 'homme' ? SILHOUETTES.homme : p.categorie === 'enfant' ? SILHOUETTES.enfant : SILHOUETTES.femme;
  const teintes = {
    femme:     ['#f9dbe9', '#e9d2f7', '#fdf1f7'],
    homme:     ['#d8e6f5', '#bcd0ea', '#eef5fc'],
    enfant:    ['#ffe9c2', '#ffd39a', '#fff6e6'],
    accessoires:['#f3e3d3', '#e6cdb8', '#fdf5ee']
  };
  const t = teintes[p.categorie] || teintes.femme;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 330" width="900" height="1142">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient>
<linearGradient id="fig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2140" stop-opacity=".88"/><stop offset="1" stop-color="#3a2d57" stop-opacity=".62"/></linearGradient>
</defs>
<rect width="260" height="330" fill="url(#bg)"/>
<ellipse cx="130" cy="300" rx="62" ry="9" fill="#2a2140" opacity=".10"/>
<g transform="translate(60,10) scale(0.7)" fill="url(#fig)"><path d="${g}"/></g>
<rect x="0" y="306" width="260" height="24" fill="#2a2140" opacity=".07"/>
<text x="130" y="322" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.2" fill="#2a2140" opacity=".55">APERÇU PORTÉ</text>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function badgeSilhouette(p) {
  const g = p.categorie === 'homme' ? SILHOUETTES.homme : p.categorie === 'enfant' ? SILHOUETTES.enfant : SILHOUETTES.femme;
  return `<svg viewBox="0 0 200 420" width="26" height="34" aria-hidden="true"><path d="${g}" fill="currentColor"/></svg>`;
}
function couverture(p) { return p.porte || p.image; }

function renduImage(image, alt = '') {
  const estChemin = /[\/\.]/.test(image) && !/^\p{Emoji}/u.test(image);
  return estChemin
    ? `<img src="${image}" alt="${alt}" loading="lazy">`
    : image;
}

// Rend les produits
let etatBoutique = { filtre: 'tous', recherche: '', tri: 'recent' };

function produitsFiltres() {
  const filter = etatBoutique.filtre;
  let liste = filter === 'tous'
    ? PRODUITS
    : filter === 'montre'
      ? PRODUITS.filter(p => p.type === 'montre')
      : filter === 'lunette'
        ? PRODUITS.filter(p => p.type === 'lunette')
        : filter === 'chaussure'
          ? PRODUITS.filter(p => p.type === 'chaussure')
          : filter === 'sac'
            ? PRODUITS.filter(p => p.type === 'sac')
            : filter === 'vetement'
              ? PRODUITS.filter(p => p.type === 'vetement')
              : filter === 'casquette'
                ? PRODUITS.filter(p => p.type === 'casquette')
                : filter === 'audio'
                  ? PRODUITS.filter(p => p.type === 'audio')
                  : PRODUITS.filter(p => p.categorie === filter);

  const q = etatBoutique.recherche.trim().toLowerCase();
  if (q) {
    const mots = q.split(/\s+/);
    liste = liste.filter(p => {
      const cible = `${p.nom} ${p.categorie} ${p.type || ''}`.toLowerCase();
      return mots.every(m => cible.includes(m));
    });
  }

  const tri = etatBoutique.tri;
  if (tri === 'prix-asc') liste = [...liste].sort((a, b) => a.prix - b.prix);
  else if (tri === 'prix-desc') liste = [...liste].sort((a, b) => b.prix - a.prix);
  else if (tri === 'nom') liste = [...liste].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  else liste = [...liste].sort((a, b) => b.id - a.id);

  return liste;
}

function renderProduits(filter = etatBoutique.filtre) {
  if (filter) etatBoutique.filtre = filter;
  grid.innerHTML = '';
  const filtrés = produitsFiltres();

  const compteur = document.getElementById('shop-count');
  if (compteur) {
    compteur.innerHTML = filtrés.length
      ? `<b>${filtrés.length}</b> article${filtrés.length > 1 ? 's' : ''}`
      : `Aucun résultat`;
  }

  if (!filtrés.length) {
    grid.innerHTML = `<div class="shop-empty"><span class="big">🔍</span>
      Aucun article pour « <b>${etatBoutique.recherche}</b> ».<br>
      Essayez « robe », « ensemble », « sac » ou changez de catégorie.</div>`;
    return;
  }

  filtrés.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card' + (p.porte ? ' has-porte' : '') + (p.porte ? '' : ' is-silhouette');
    card.style.animationDelay = `${Math.random() * 0.3}s`;
    card.innerHTML = `
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <div class="product-img" data-id="${p.id}" role="button" tabindex="0" data-views='${JSON.stringify([...(p.porte ? [p.porte] : []), p.image, ...(p.galerie || [])])}'>
        ${p.porte ? '<span class="video-pill">Porté</span>' : ''}
        ${renduImage(couverture(p), p.nom)}
        ${p.porte ? '' : `<span class="sil-badge" title="Aperçu porté">${badgeSilhouette(p)}</span>`}
        ${(() => { const n = (p.porte?1:0) + 1 + ((p.galerie||[]).length); return n>1 ? `<span class="scrub-dots">${Array.from({length:n},(_,i)=>`<i class="scrub-dot${i===0?' on':''}"></i>`).join('')}</span>` : ''; })()}
        ${((p.galerie && p.galerie.length) || p.porte) ? `<span class="gallery-pill"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3v10H4z"/><circle cx="12" cy="13" r="3"/></svg> ${(p.galerie ? p.galerie.length : 0) + 1 + (p.porte ? 1 : 0)} vues</span>` : ''}
      </div>
      <div class="product-info">
        <span class="cat">${p.categorie}</span>
        <h3>${p.nom}</h3>
        <p class="product-desc">${courteDesc(p)}</p>
        <div class="price">${p.prix.toLocaleString()} FCFA</div>
        <div class="product-actions">
          <button class="btn-add" data-id="${p.id}">Ajouter</button>
          <button class="btn-wish" data-id="${p.id}" aria-label="Favoris">♡</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Galerie : clic sur l'image
  document.querySelectorAll('.product-img[data-id]').forEach(el => {
    el.addEventListener('click', () => ouvrirGalerie(Number(el.dataset.id)));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrirGalerie(Number(el.dataset.id)); }
    });
  });

  // Boutons ajouter
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = Number(e.currentTarget.dataset.id);
      ajouterPanier(id);
    });
  });

  // Boutons wishlist
  document.querySelectorAll('.btn-wish').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const heart = e.currentTarget;
      heart.textContent = heart.textContent === '♡' ? '♥' : '♡';
      heart.style.color = heart.textContent === '♥' ? 'var(--primary)' : '#fff';
    });
  });
}

// Panier
function ajouterPanier(id) {
  const produit = PRODUITS.find(p => p.id === id);
  const existant = panier.find(i => i.id === id);
  if (existant) existant.qty += 1;
  else panier.push({ ...produit, qty: 1 });
  majPanier();
  ouvrirPanier();
}

function supprimerPanier(id) {
  panier = panier.filter(i => i.id !== id);
  majPanier();
}

function modifierQte(id, delta) {
  const item = panier.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) supprimerPanier(id);
  else majPanier();
}

function majPanier() {
  // Count
  const totalQte = panier.reduce((s, i) => s + i.qty, 0);
  cartCountEl.textContent = totalQte;

  // Liste
  cartItemsEl.innerHTML = '';
  if (panier.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty">Votre panier est vide</p>';
    cartTotalEl.textContent = '0 FCFA';
    return;
  }

  let total = 0;
  panier.forEach(item => {
    total += item.prix * item.qty;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-img">${renduImage(item.image, item.nom)}</div>
      <div class="cart-item-info">
        <h4>${item.nom}</h4>
        <div class="price">${item.prix.toLocaleString()} FCFA</div>
      </div>
      <div class="cart-item-qty">
        <button data-id="${item.id}" data-delta="-1">−</button>
        <span>${item.qty}</span>
        <button data-id="${item.id}" data-delta="1">+</button>
      </div>
      <span class="remove-item" data-id="${item.id}">✕</span>
    `;
    cartItemsEl.appendChild(el);
  });

  cartTotalEl.textContent = total.toLocaleString() + ' FCFA';

  // Events quantité / supprimer
  cartItemsEl.querySelectorAll('button[data-delta]').forEach(btn => {
    btn.addEventListener('click', () => {
      modifierQte(Number(btn.dataset.id), Number(btn.dataset.delta));
    });
  });
  cartItemsEl.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => {
      supprimerPanier(Number(btn.dataset.id));
    });
  });
}

function ouvrirPanier() {
  cartOverlay.classList.add('open');
  cartPanel.classList.add('open');
}
function fermerPanier() {
  cartOverlay.classList.remove('open');
  cartPanel.classList.remove('open');
}

cartBtn.addEventListener('click', ouvrirPanier);
closeCart.addEventListener('click', fermerPanier);
cartOverlay.addEventListener('click', fermerPanier);

// ===== Agrégateur de paiement — mobile money Bénin (FedaPay) =====
const CFG = window.PAIEMENT;
const ckOverlay = document.getElementById('checkout-overlay');
const payNow = document.getElementById('pay-now');
const recapEl = document.getElementById('ck-recap');
const finalEl = document.getElementById('ck-final');
let moyenChoisi = null;
let modeReception = 'livraison';   // 'livraison' | 'retrait'
let zoneChoisie = 'calavi';
let etatPaiement = 'idle';
let derniereCommande = null;

const sousTotal = () => panier.reduce((s, i) => s + i.prix * i.qty, 0);
const fmt = n => Math.round(n).toLocaleString('fr-FR') + ' FCFA';

/* Validation d'un numéro béninois : 10 chiffres après l'indicatif 229,
   l'opérateur se déduit du préfixe (MTN, Moov, Celtiis…). */
function numeroBeninoisValide(brut) {
  const n = String(brut || '').replace(/[^0-9+]/g, '').replace(/^\+?229/, '');
  return /^[0-9]{10}$/.test(n);
}

function fraisZone() {
  if (modeReception === 'retrait') return 0;
  const z = CFG.zones.find(x => x.id === zoneChoisie);
  return z ? z.prix : 1000;
}
function commission() {
  return CFG.agregateur.quiPaieFrais === 'client'
    ? sousTotal() * CFG.agregateur.commissionPct / 100
    : 0;
}
function totalCommande() {
  return sousTotal() + fraisZone() + commission();
}
function nomOperateur(id) {
  const o = CFG.operateurs.find(x => x.id === id);
  return o ? o.nom : id;
}

function allerEtape(n) {
  document.querySelectorAll('.step').forEach(s => s.classList.toggle('active', s.dataset.step === String(n)));
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 500); }, 2600);
}

function majRecap() {
  if (!moyenChoisi) { recapEl.classList.remove('show'); return; }
  const st = sousTotal(), liv = fraisZone(), com = commission();
  const libelle = modeReception === 'retrait' ? 'Retrait boutique' : 'Livraison (' + (CFG.zones.find(z => z.id === zoneChoisie) || {}).nom + ')';
  recapEl.innerHTML = `
    <div class="line"><span>Sous-total (${panier.length} art.)</span><span>${fmt(st)}</span></div>
    <div class="line"><span>${libelle}</span><span>${liv === 0 ? 'Gratuit' : fmt(liv)}</span></div>
    ${com > 0 ? `<div class="line"><span>Frais ${CFG.agregateur.nom}</span><span>${fmt(com)}</span></div>` : ''}
    <div class="line"><span>Paiement</span><span>${nomOperateur(moyenChoisi)}</span></div>
    <div class="line total"><span>Total à payer</span><span>${fmt(totalCommande())}</span></div>`;
  recapEl.classList.add('show');
}

// --- Ouverture du tunnel ---
checkoutBtn.addEventListener('click', () => {
  if (panier.length === 0) return toast('Votre panier est vide');
  fermerPanier();
  allerEtape(1);
  majMode();
  ckOverlay.classList.add('open');
});

document.getElementById('close-checkout').addEventListener('click', () => ckOverlay.classList.remove('open'));
ckOverlay.addEventListener('click', e => { if (e.target === ckOverlay) ckOverlay.classList.remove('open'); });

// --- Mode de réception ---
function majMode() {
  document.querySelectorAll('.mode-opt').forEach(b => b.classList.toggle('selected', b.dataset.mode === modeReception));
  const enLivraison = modeReception === 'livraison';
  const zw = document.getElementById('ck-zone-wrap');
  const rb = document.getElementById('ck-retrait-box');
  if (zw) zw.style.display = enLivraison ? '' : 'none';
  if (rb) rb.style.display = enLivraison ? 'none' : 'block';
  majRecap();
}
document.querySelectorAll('.mode-opt').forEach(b => {
  b.addEventListener('click', () => { modeReception = b.dataset.mode; majMode(); });
});
const selZone = document.getElementById('ck-zone');
if (selZone) selZone.addEventListener('change', () => { zoneChoisie = selZone.value; majRecap(); });

// --- Étape 1 -> 2 ---
document.querySelector('[data-next="2"]').addEventListener('click', () => {
  const nom = document.getElementById('ck-nom').value.trim();
  const tel = document.getElementById('ck-tel').value.trim();
  const adr = document.getElementById('ck-adresse');
  if (!nom || !tel) return toast('Renseignez votre nom et téléphone');
  if (modeReception === 'livraison' && adr && !adr.value.trim()) return toast('Précisez votre adresse de livraison');
  const champPay = document.getElementById('ck-pay-tel');
  if (champPay && !champPay.value.trim()) champPay.value = tel;
  allerEtape(2); majRecap();
});
document.querySelector('[data-prev="1"]').addEventListener('click', () => allerEtape(1));

// --- Choix de l'opérateur ---
document.querySelectorAll('.pay-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.pay-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    moyenChoisi = opt.dataset.pay;
    payNow.disabled = false;
    payNow.textContent = 'Payer ' + fmt(totalCommande());
    majRecap();
  });
});

// --- Paiement : appel de l'agrégateur ---
async function initierPaiement(commande) {
  // En production : POST vers la route serveur qui appelle FedaPay avec la clé secrète
  // et renvoie { url: "https://checkout.fedapay.com/..." } ou { statut: "en_attente" }.
  if (CFG.agregateur.modeDemonstration) {
    await new Promise(r => setTimeout(r, 1800));
    return { statut: 'demande_envoyee', transaction: 'DEMO-' + Date.now().toString().slice(-8) };
  }
  const rep = await fetch(CFG.agregateur.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(commande)
  });
  if (!rep.ok) throw new Error('agregateur_indisponible');
  return rep.json();
}

payNow.addEventListener('click', async () => {
  const telPay = (document.getElementById('ck-pay-tel') || {}).value || '';
  if (etatPaiement === 'en_cours') return;
  if (!numeroBeninoisValide(telPay)) {
    return toast('Numéro mobile money invalide (+229 01 XX XX XX XX)');
  }

  etatPaiement = 'en_cours';
  payNow.disabled = true;
  payNow.innerHTML = '<span class="spinner"></span>Demande envoyée…';

  const commande = {
    montant: totalCommande(),
    sousTotal: sousTotal(),
    livraison: fraisZone(),
    commission: commission(),
    devise: CFG.agregateur.devise,
    operateur: moyenChoisi,
    telephonePaiement: telPay,
    client: {
      nom: document.getElementById('ck-nom').value.trim(),
      telephone: document.getElementById('ck-tel').value.trim(),
      adresse: modeReception === 'livraison' ? document.getElementById('ck-adresse').value.trim() : null
    },
    reception: modeReception === 'livraison'
      ? { type: 'livraison', zone: zoneChoisie }
      : { type: 'retrait', lieu: CFG.retrait.adresse },
    articles: panier.map(i => ({ id: i.id, nom: i.nom, qty: i.qty, prix: i.prix }))
  };

  try {
    const res = await initierPaiement(commande);
    derniereCommande = {
      ...commande,
      reference: 'FS-' + Date.now().toString().slice(-6) + '-' + Math.floor(Math.random() * 900 + 100),
      transaction: res.transaction || null
    };

    document.getElementById('ck-confirm-text').textContent =
      `Une demande de paiement de ${fmt(commande.montant)} a été envoyée sur votre ${nomOperateur(moyenChoisi)} au ${telPay}. ` +
      `Validez la transaction sur votre téléphone pour confirmer la commande.`;
    document.getElementById('ck-ref').textContent = derniereCommande.reference;

    finalEl.innerHTML = `
      <div class="line"><span>Articles</span><span>${fmt(commande.sousTotal)}</span></div>
      <div class="line"><span>${commande.reception.type === 'retrait' ? 'Retrait boutique' : 'Livraison'}</span><span>${commande.livraison === 0 ? 'Gratuit' : fmt(commande.livraison)}</span></div>
      <div class="line"><span>Opérateur</span><span>${nomOperateur(moyenChoisi)}</span></div>
      <div class="line total"><span>Total payé</span><span>${fmt(commande.montant)}</span></div>
      ${CFG.agregateur.modeDemonstration ? '<p class="muted small" style="margin-top:.6rem">Mode démonstration — aucune somme n\'a été débitée. Branchez la route serveur pour encaisser réellement.</p>' : ''}`;

    allerEtape(3);
    etatPaiement = 'paye';
    panier = []; majPanier();
    moyenChoisi = null;
    payNow.textContent = 'Payer maintenant';
    document.querySelectorAll('.pay-option').forEach(o => o.classList.remove('selected'));
  } catch (e) {
    console.error('[paiement]', e);
    etatPaiement = 'erreur';
    payNow.disabled = false;
    payNow.textContent = 'Réessayer le paiement';
    toast('Le paiement n\'a pas abouti. Vérifiez votre numéro et réessayez.');
  }
});

document.getElementById('ck-done').addEventListener('click', () => ckOverlay.classList.remove('open'));

// Filtres
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProduits(btn.dataset.filter);
  });
});

// Bandeau "défilé" : vignettes des produits qui ont une vidéo
function renderDefile() {
  const strip = document.getElementById('defile-strip');
  if (!strip) return;
  const avecPorte = PRODUITS.filter(p => p.porte);
  strip.innerHTML = avecPorte.slice(-4).reverse().map(p => `
    <div class="defile-card" data-id="${p.id}">
      <img src="${p.cover || p.porte}" alt="${p.nom} porté">
      <div class="label">${p.nom}</div>
    </div>`).join('');
  strip.querySelectorAll('.defile-card').forEach(c => {
    c.addEventListener('click', () => ouvrirGalerie(Number(c.dataset.id)));
  });
}


/* ---------- Scrolling scrub de la galerie ----------
   Chaque produit possède une "galerie à défilement" : en faisant défiler horizontalement
   la galerie, on parcourt les vues (mannequin -> pièce -> détails) de façon continue.
   Sur la carte, un léger parallaxe/scrub est piloté par la position de scroll vertical. */
const scrubObservers = new WeakMap();
let scrubTicking = false;

function initScrubGaleries() {
  document.querySelectorAll('.lb-strip').forEach(strip => {
    if (strip.dataset.scrubReady === '1') return;
    strip.dataset.scrubReady = '1';
    let startX = 0, startLeft = 0, dragging = false;
    strip.addEventListener('pointerdown', e => {
      dragging = true; startX = e.clientX; startLeft = strip.scrollLeft;
      strip.classList.add('is-dragging');
      strip.setPointerCapture(e.pointerId);
    });
    strip.addEventListener('pointermove', e => {
      if (!dragging) return;
      strip.scrollLeft = startLeft - (e.clientX - startX);
    });
    ['pointerup','pointercancel','pointerleave'].forEach(ev =>
      strip.addEventListener(ev, () => { dragging = false; strip.classList.remove('is-dragging'); })
    );
    strip.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // déjà horizontal
      strip.scrollLeft += e.deltaY;
      e.preventDefault();
    }, { passive: false });
  });
}

function scrubAuScroll() {
  if (scrubTicking) return;
  scrubTicking = true;
  requestAnimationFrame(() => {
    if (window.innerWidth < 900) { scrubTicking = false; return; }
    const vh = window.innerHeight;
    document.querySelectorAll('.product-card').forEach(card => {
      const r = card.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      const img = card.querySelector('.product-img img');
      if (!img) return;

      // parallaxe verticale très légère
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      img.style.transform = `translateY(${(p * -7).toFixed(1)}px)`;

      // scrubbing des vues : la photo change en continu pendant le défilement
      const zone = card.querySelector('.product-img');
      let vues = [];
      try { vues = JSON.parse(zone.dataset.views || '[]'); } catch (e) { vues = []; }
      if (vues.length < 2) return;
      const prog = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const idx = Math.min(vues.length - 1, Math.floor(prog * vues.length));
      const cible = vues[idx];
      if (zone.dataset.cur !== String(idx)) {
        zone.dataset.cur = String(idx);
        const dots0 = card.querySelectorAll('.scrub-dot');
        dots0.forEach((d, i) => d.classList.toggle('on', i === idx));
        if (img.getAttribute('src') === cible) return;
        img.style.opacity = '0.35';
        const suivante = new Image();
        suivante.onload = () => { img.src = cible; img.style.opacity = '1'; };
        suivante.onerror = () => { img.style.opacity = '1'; };
        suivante.src = cible;
      }
    });
    scrubTicking = false;
  });
}

window.addEventListener('scroll', scrubAuScroll, { passive: true });
window.addEventListener('resize', scrubAuScroll);

// Init
renderProduits();
renderDefile();
initScrubGaleries();
scrubAuScroll();


// ===== Galerie / Lightbox =====
let galerieEtat = { images: [], index: 0, nom: '' };

function ouvrirGalerie(id) {
  const p = PRODUITS.find(x => x.id === id);
  if (!p || typeof p.image !== 'string' || !/[\/.]/.test(p.image)) return;
  galerieEtat.images = [...(p.porte ? [p.cover || p.porte] : []), p.image, ...(p.galerie || [])];
  galerieEtat.apercu = p.porte ? null : silhouetteCover(p);
  galerieEtat.porte = p.porte || null;
  galerieEtat.index = 0;
  galerieEtat.nom = p.nom;
  galerieEtat.id = p.id;
  afficherGalerie();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function afficherGalerie() {
  const { images, index, nom, porte } = galerieEtat;
  const src = images[index];
  const estPorte = !!porte && index === 0;

  const img = document.getElementById('lb-img');
  img.src = src;
  img.alt = estPorte ? nom + ' porté par une mannequin' : nom;

  document.getElementById('lb-title').textContent = nom;
  document.getElementById('lb-count').textContent = `${index + 1} / ${images.length}`;

  const badge = document.getElementById('lb-badge');
  if (badge) badge.style.display = estPorte ? 'block' : 'none';

  const desc = document.getElementById('lb-desc');
  if (desc) {
    const p = PRODUITS.find(x => x.id === galerieEtat.id);
    if (p) {
      const texte = courteDesc(p);
      const pts = (p.points || []).map(t => `<li>${t}</li>`).join('');
      desc.innerHTML = `<p class="lb-desc-txt">${texte}</p>${pts ? `<ul class="lb-points">${pts}</ul>` : ''}`;
    } else {
      desc.innerHTML = '';
    }
  }

  const thumbs = document.getElementById('lb-thumbs');
  thumbs.innerHTML = images.map((s2, i2) =>
    `<img src="${s2}" alt="" class="lb-thumb${i2 === index ? ' active' : ''}${porte && i2 === 0 ? ' is-porte' : ''}" data-i="${i2}">`
  ).join('');
  thumbs.querySelectorAll('.lb-thumb').forEach(t => {
    t.addEventListener('click', () => { galerieEtat.index = Number(t.dataset.i); afficherGalerie(); });
  });

  if (typeof initScrubGaleries === 'function') setTimeout(initScrubGaleries, 0);

  const nav = images.length > 1;
  document.getElementById('lb-prev').style.display = nav ? 'grid' : 'none';
  document.getElementById('lb-next').style.display = nav ? 'grid' : 'none';
}

function fermerGalerie() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  // --- Barre de recherche ---
  const input = document.getElementById('shop-search-input');
  const clearBtn = document.getElementById('shop-search-clear');
  if (input) {
    let t;
    input.addEventListener('input', () => {
      etatBoutique.recherche = input.value;
      clearBtn.classList.toggle('show', !!input.value);
      clearTimeout(t);
      t = setTimeout(() => renderProduits(), 160);
    });
    clearBtn.addEventListener('click', () => {
      input.value = ''; etatBoutique.recherche = '';
      clearBtn.classList.remove('show'); renderProduits(); input.focus();
    });
  }
  const select = document.getElementById('shop-sort');
  if (select) select.addEventListener('change', () => { etatBoutique.tri = select.value; renderProduits(); });

  // --- Retour en haut + navbar compacte ---
  const toTop = document.getElementById('to-top');
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (toTop) toTop.classList.toggle('show', y > 700);
    if (navbar) navbar.classList.toggle('scrolled', y > 40);
  }, { passive: true });
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.getElementById('lb-close').addEventListener('click', fermerGalerie);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') fermerGalerie();
  });
  document.getElementById('lb-prev').addEventListener('click', () => {
    const t1 = galerieEtat.images.length;
    galerieEtat.index = (galerieEtat.index - 1 + t1) % t1;
    afficherGalerie();
  });
  document.getElementById('lb-next').addEventListener('click', () => {
    const t2 = galerieEtat.images.length;
    galerieEtat.index = (galerieEtat.index + 1) % t2;
    afficherGalerie();
  });
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') fermerGalerie();
    if (e.key === 'ArrowLeft') document.getElementById('lb-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lb-next').click();
  });
});

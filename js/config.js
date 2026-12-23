/*
 * CONFIGURATION CENTRALE — LA BONNE TABLE
 * Modifie les coordonnées, horaires, taux de conversion et prix ici uniquement.
 * WhatsApp : indicatif international sans +, sans espace (ex. 243XXXXXXXXX).
 * Le taux USD/CDF est indicatif : vérifie-le et actualise-le avant publication.
 */
window.RESTAURANT_CONFIG = {
  name: "La Bonne Table",
  tagline: "La générosité du goût, le plaisir du partage.",
  description: "Restaurant chaleureux proposant des saveurs congolaises et internationales, préparées avec soin.",
  address: "[BOMA ROND POINT PÊCHEUR]",
  phone: "+243896636125",
  whatsapp: "243896636125",
  email: "ilobibiche36@gmail.com",
  mapQuery: "[ADRESSE]",
  currency: {
    usdToCdf: 2800,
    cdfLabel: "FC",
    note: "Conversion indicative selon le taux configuré par le restaurant."
  },
  hours: [
    { day: "Lundi", time: "9h30 à 18h00" },
    { day: "Mardi", time: "9h30 à 18h00" },
    { day: "Mercredi", time: "9h30 à 18h00" },
    { day: "Jeudi", time: "9h30 à 18h00" },
    { day: "Vendredi", time: "9h30 à 18h00" },
    { day: "Samedi", time: "9h30 à 15h00" },
    { day: "Dimanche", time: "fermé" }
  ],
  social: {
    facebook: "",
    instagram: ""
  },
  menu: [
    { id: "samoussas", name: "Samoussas maison", category: "entrees", description: "Feuilletés croustillants, garniture savoureuse et sauce maison.", price: 4, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=82", tag: "À partager" },
    { id: "salade", name: "Salade fraîcheur", category: "entrees", description: "Légumes croquants, herbes fraîches et vinaigrette délicate.", price: 5, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82", tag: "Frais" },
    { id: "poulet-moambe", name: "Poulet à la moambe", category: "congolais", description: "Poulet mijoté dans une sauce onctueuse à la pâte d’arachide, accompagné de riz.", price: 12, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=82", tag: "Spécialité" },
    { id: "pondu", name: "Pondu & accompagnement", category: "congolais", description: "Feuilles de manioc préparées à la congolaise, avec accompagnement au choix.", price: 10, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82", tag: "Tradition" },
    { id: "makayabu", name: "Poisson salé & chikwangue", category: "congolais", description: "Une assiette généreuse inspirée des recettes du pays.", price: 11, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=82", tag: "Maison" },
    { id: "grillade", name: "Grillade du chef", category: "internationaux", description: "Viande grillée, légumes de saison et pommes de terre rôties.", price: 14, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=82", tag: "Populaire" },
    { id: "poulet-roti", name: "Poulet rôti", category: "internationaux", description: "Poulet doré aux herbes, servi avec garniture au choix.", price: 12, image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=82", tag: "Classique" },
    { id: "poisson-grille", name: "Poisson grillé", category: "internationaux", description: "Poisson tendre, citron, herbes et accompagnement du jour.", price: 13, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=82", tag: "Équilibré" },
    { id: "fondant", name: "Fondant au chocolat", category: "desserts", description: "Cœur chocolaté, texture fondante et touche gourmande.", price: 5, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=82", tag: "Gourmand" },
    { id: "salade-fruits", name: "Salade de fruits", category: "desserts", description: "Un mélange coloré de fruits frais selon la saison.", price: 4, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=82", tag: "Frais" },
    { id: "jus", name: "Jus naturel", category: "boissons", description: "Jus de fruits préparé avec soin, selon disponibilité.", price: 3, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=82", tag: "Maison" },
    { id: "eau", name: "Eau minérale", category: "boissons", description: "Eau fraîche plate ou pétillante selon disponibilité.", price: 1.5, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=82", tag: "Fraîcheur" }
  ]
};

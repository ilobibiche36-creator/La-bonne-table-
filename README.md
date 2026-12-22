# La Bonne Table — site web statique

Site vitrine responsive en HTML, CSS et JavaScript, sans base de données ni abonnement technique obligatoire pour les fichiers du site.

## Fichiers principaux

- `index.html` : accueil
- `apropos.html` : à propos
- `menu.html` : menu, filtres et prix en USD/CDF
- `services.html` : sur place, à emporter, livraison et traiteur
- `reservation.html` : demande de réservation via WhatsApp
- `commande.html` : panier et demande de commande via WhatsApp
- `evenements.html` : mariages, anniversaires et repas d'entreprise
- `galerie.html` : galerie filtrable avec agrandissement des photos
- `avis-faq.html` : exemples d'avis explicitement signalés et FAQ
- `contact.html` : coordonnées, horaires, carte et formulaire WhatsApp
- `js/config.js` : configuration centrale à modifier
- `css/styles.css` : design responsive
- `js/app.js` : navigation, panier et comportements des formulaires

## 1. Configurer le restaurant

Ouvre `js/config.js` dans un éditeur de texte et remplace les valeurs suivantes :

1. `address` et `mapQuery` : adresse complète du restaurant.
2. `phone` : numéro de téléphone avec indicatif international.
3. `whatsapp` : numéro WhatsApp au format international, uniquement des chiffres, sans `+`, espaces ni tirets. Exemple de format : `243XXXXXXXXX` (remplacer les X par le vrai numéro).
4. `email` : adresse e-mail réelle.
5. `hours` : horaires exacts pour chaque jour.
6. `currency.usdToCdf` : taux USD/CDF que le restaurant souhaite appliquer et actualiser.
7. `menu` : nom, description, prix, catégorie et image de chaque plat.
8. `social` : liens des pages Facebook et Instagram si disponibles.

Les prix du menu sont des valeurs de démonstration modifiables dans ce même fichier. Les prix en CDF sont calculés à partir du taux configuré ; ils ne sont pas un taux de change en temps réel. Vérifie le taux, les prix et les disponibilités avant de publier le site.

Tant que le vrai numéro WhatsApp n'est pas renseigné, les formulaires affichent un message explicatif au lieu d'envoyer un message à un faux numéro.

## 2. Voir le site

### Sur ordinateur

- Décompresse l'archive ZIP.
- Ouvre le dossier `la-bonne-table`.
- Double-clique sur `index.html` pour voir la page d'accueil.
- Les liens de navigation permettent d'ouvrir les 9 autres pages.

### Sur Android

- Télécharge puis décompresse le ZIP avec le gestionnaire de fichiers ou une application d'archives.
- Ouvre `index.html` avec Chrome depuis le dossier décompressé.
- Pour modifier le texte, les coordonnées ou les prix, utilise un éditeur de code/texte Android et ouvre `js/config.js`.

Les polices et photographies sont chargées depuis Internet ; sans connexion, le site garde une mise en page fonctionnelle et utilise des polices de remplacement, mais les photos distantes peuvent ne pas apparaître.

## 3. Mettre le site en ligne gratuitement

Option simple : **GitHub Pages**.

1. Crée un compte sur GitHub.
2. Crée un nouveau dépôt public, par exemple `la-bonne-table`.
3. Téléverse tous les fichiers et dossiers contenus dans ce dossier (les fichiers doivent se trouver à la racine du dépôt, avec `index.html` à la racine).
4. Dans le dépôt, ouvre **Settings → Pages**.
5. Dans la partie de publication, sélectionne **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, puis enregistre.
6. GitHub affichera l'adresse publique du site après la publication.

Tu peux également publier le même dossier sur un hébergeur statique compatible. Le site n'a pas besoin de PHP ou de base de données.

## 4. Points à vérifier avant publication

- Remplacer `[ADRESSE]` et toutes les coordonnées de démonstration.
- Vérifier le taux de conversion et chacun des prix.
- Remplacer les avis d'exemple par de vrais avis autorisés, ou supprimer cette section.
- Vérifier que les services annoncés sont effectivement proposés (notamment la livraison et le traiteur).
- Remplacer les photos d'illustration par des photos réelles du restaurant si possible.
- Tester les formulaires après avoir renseigné le numéro WhatsApp.
- Ajouter le nom de domaine réel aux réglages de référencement si tu en achètes un.

## 5. Fonctionnement et limites

- Le site est statique : aucune donnée de commande ou de réservation n'est envoyée à une base de données.
- Le panier est conservé dans le stockage local du navigateur sur l'appareil utilisé.
- Les formulaires construisent un message et ouvrent WhatsApp ; le client doit encore appuyer sur **Envoyer** dans WhatsApp.
- La disponibilité d'une réservation, d'un plat ou d'une livraison doit être confirmée par le restaurant.
- Les photos de la maquette proviennent d'URL d'images Unsplash et sont remplaçables dans `js/config.js` ou dans `galerie.html`.
- Le site utilise Playfair Display et Lato via Google Fonts ; des polices de remplacement sont prévues si le service est indisponible.

## Licence des photos

Les URL de photos sont des images Unsplash prévues pour une maquette. Avant usage commercial, vérifie les conditions applicables de la source et garde une trace des images retenues. Les photographies propres au restaurant sont préférables et rendent la présentation plus authentique.

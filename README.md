# Projet-cinema-js
Un mini site web pour le cinéma avec HTML/CSS et JS
PRESENTATION DU PROJET.
Ce projet consiste en la realisation d'un mini site de cinéma pour un petit village isolé souhaite proposer des films à l'affiche.

FONCTIONALITES
-La page Acceuil
Affichage de films issus de l'API OMDb.
Affichage des affiches, titres et années de sortie.
Affichage d'un résumé des films.
Lien vers la page des détails de chaque film.
Bouton « Charger plus de films ».

-La page Recherche
Recherche de films par titre.
Affichage dynamique des résultats sans rechargement de la page.
Recherche en temps réel avec un délai de 500 ms grâce à Lodash.
Affichage des affiches et des titres.
Bouton pour charger davantage de résultats.

-La page Film
Affichage du titre du film.
Affichage de son poster.
Résumé complet du film.
Genre et acteurs.
Note IMDb.
Date de sortie DVD au format français.

-Bouton changement de théme
Bouton permettant de passer du thème sombre au thème clair.
Utilisation de JS et CSS pour la gestion du changement.

-Technologies Utilisées
HTML : structure des pages.
CSS : mise en forme et responsive design.
JavaScript : interactions et récupération des données.
OMDb API : récupération des informations des films.
Lodash : gestion du délai de recherche avec debounce.
Git et GitHub : gestion des versions du projet.


INSTALLATION ET LANCEMENT
-Récupération du projet avec un "git clone URL_DU_DEPOT";
-Accéder au dossier en faisant "cd Projet-cinema-js";

MISE EN MARCHE DE L'API
Créer un fichier api.js à la racine du projet.
Ajouter " export const apikey = "TA_CLE_API" en remplacant TA_CLE_API par votre clé API personnelle.

Lancer le site
Ouvrir le projet dans Visual Studio Code.
Utiliser l'extension Live Server pour lancer le fichier index.html.
Le site doit être lancé avec un serveur HTTP pour permettre le fonctionnement des modules JavaScript.

Le fichier api.js contient la clé API personnelle.
Il est volontairement exclu du dépôt GitHub grâce au fichier .gitignore pour éviter de publier accidentellement cette clé.
Le contenu du .gitignore est: /api.js. Ce fichier api.js doit être créer localement avant de lancer le projet.

API utilisée
C'est l'API OMDB qui est utilisée et ci-joint le site officel https://www.omdbapi.com/apikey.aspx.
 
 AUTEURS
 Walid Librine
 Mamana Kone Ongram

 Dépôt GitHub
Lien du dépôt : https://github.com/Kone-Ongram/Projet-cinema-js.git





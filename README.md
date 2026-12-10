# 🌿 FloraDesk — Gestion intelligente des plantes

**FloraDesk** est une application web développée en JavaScript permettant de gérer facilement un inventaire de plantes. Elle offre une interface simple et intuitive pour ajouter, modifier, supprimer, rechercher et organiser les plantes, tout en consultant les conditions météorologiques d'une ville.

## ✨ Fonctionnalités

### 🌱 Gestion des plantes (CRUD)
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Afficher les plantes sous forme de cartes.
- Enregistrer les données dans le navigateur avec `localStorage`.

### 🔍 Recherche, filtrage et tri
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes par :
  - Nom (A-Z / Z-A).
  - Prix croissant / décroissant.
  - Quantité croissante / décroissante.

### 📊 Tableau de bord
- Nombre total de plantes enregistrées.
- Quantité totale en stock.
- Valeur totale du stock en DH.

### ☀️ Intégration météo
- Rechercher une ville.
- Récupérer ses coordonnées géographiques.
- Afficher les informations météorologiques :
  - Température.
  - Humidité.
  - Vitesse du vent.
  - Précipitations.
  - Altitude.

### 💾 Stockage local
- Chargement initial des données depuis `plants.json`.
- Sauvegarde des modifications dans `localStorage`.
- Conservation des données après actualisation de la page.

### ✅ Validation
- Vérification des champs du formulaire.
- Validation des données avant l'ajout d'une plante.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| CSS3 | Mise en forme |
| Tailwind CSS | Design responsive |
| JavaScript | Logique et fonctionnalités |
| Fetch API | Récupération des données météo |
| Open-Meteo API | Données météorologiques |
| LocalStorage | Sauvegarde locale |
| JSON | Données initiales des plantes |
quelque image : 
![alt text](image.png)
![alt text](image-3.png)
## 📁 Structure du projet



```text
FloraDesk/
│
├── index.html
├── api.js
├── local.js
├── meteoAPI.js
├── validations.js



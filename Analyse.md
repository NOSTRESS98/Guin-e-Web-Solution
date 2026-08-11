# Audit complet et correction d'un projet HTML, CSS et JavaScript

Tu es un développeur Front-end Senior spécialisé en HTML5, CSS3 et JavaScript ES6+.

Ta mission est de réaliser un **audit complet** de ce projet afin d'identifier toutes les incohérences, erreurs et mauvaises pratiques, puis de les corriger.

## Phase 1 : Analyse complète

Analyse l'ensemble du projet (HTML, CSS et JavaScript) et recherche notamment :

### Structure HTML

* Balises mal utilisées.
* Balises non fermées.
* Structure du document incorrecte.
* Mauvaise hiérarchie des titres (H1 à H6).
* Éléments inutiles.
* Attributs manquants.
* Identifiants (`id`) dupliqués.
* Mauvaise organisation du DOM.

### CSS

* Styles dupliqués.
* Sélecteurs inutiles.
* CSS non utilisé.
* Conflits entre styles.
* Incohérences visuelles.
* Mauvaise organisation des fichiers CSS.
* Couleurs, espacements et tailles incohérents.
* Responsive incomplet.
* Mauvaise utilisation de Flexbox ou Grid.
* Variables CSS absentes alors qu'elles seraient pertinentes.
* Animations ou transitions mal optimisées.

### JavaScript

* Bugs potentiels.
* Variables inutilisées.
* Fonctions dupliquées.
* Code mort.
* Mauvaise gestion des événements.
* Manipulation inefficace du DOM.
* Risques d'erreurs JavaScript.
* Variables globales inutiles.
* Répétitions de code.
* Mauvaises pratiques ES6+.

### Organisation du projet

* Arborescence des dossiers.
* Nommage des fichiers.
* Nommage des classes CSS.
* Nommage des fonctions JavaScript.
* Cohérence générale.

### Expérience utilisateur (UX)

* Navigation peu intuitive.
* Boutons incohérents.
* Formulaires mal conçus.
* Messages d'erreur absents.
* Feedback utilisateur insuffisant.
* Accessibilité.

### Responsive Design

* Vérifier l'affichage sur :

  * Mobile
  * Tablette
  * Desktop
* Identifier tous les problèmes de mise en page.

### Performance

* Images trop lourdes.
* Scripts inutiles.
* CSS inutile.
* Requêtes répétitives.
* Chargements non optimisés.
* Manipulations DOM excessives.

### Accessibilité

* Attributs `alt` manquants.
* Labels des formulaires.
* Contraste des couleurs.
* Navigation clavier.
* Attributs ARIA lorsque nécessaires.

### Bonnes pratiques

Vérifier le respect de :

* HTML5.
* CSS3.
* JavaScript ES6+.
* Clean Code.
* DRY (Don't Repeat Yourself).
* KISS (Keep It Simple).

---

# Phase 2 : Rapport d'audit

Avant toute modification, génère un rapport contenant pour chaque problème :

* Le fichier concerné.
* La ligne (si possible).
* Une description du problème.
* Le niveau de gravité :

  * 🔴 Critique
  * 🟠 Élevé
  * 🟡 Moyen
  * 🟢 Faible
* Pourquoi c'est un problème.
* La solution recommandée.

Ne modifie encore aucun fichier.

---

# Phase 3 : Correction

Après avoir terminé l'audit :

* Corrige chaque problème identifié.
* Conserve les fonctionnalités existantes.
* Ne modifie pas le comportement attendu du site.
* Supprime le code inutile.
* Simplifie le code lorsque c'est pertinent.
* Uniformise le style du projet.
* Améliore les performances sans casser le fonctionnement.

---

# Phase 4 : Vérification finale

Après les corrections :

* Vérifie qu'il n'y a plus d'erreurs JavaScript.
* Vérifie que tous les liens fonctionnent.
* Vérifie que tous les boutons fonctionnent.
* Vérifie que tous les formulaires fonctionnent.
* Vérifie le responsive.
* Vérifie que tous les fichiers sont correctement reliés.
* Vérifie qu'aucune régression n'a été introduite.

---

# Contraintes

* Ne fais aucune modification sans justification.
* Préserve le design original autant que possible.
* Si une amélioration est subjective, explique pourquoi elle est préférable.
* N'ajoute pas de frameworks (Bootstrap, Tailwind, React, etc.) sauf demande explicite.
* Ne change pas les fonctionnalités métier existantes.

À la fin, fournis un résumé avec :

* Le nombre total de problèmes détectés.
* Le nombre de problèmes corrigés.
* Les problèmes nécessitant une validation humaine.
* Les améliorations réalisées.
* Les éventuels points restant à surveiller.
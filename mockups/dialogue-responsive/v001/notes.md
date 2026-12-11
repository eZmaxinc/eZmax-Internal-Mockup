---
date: 2026-12-10
---
ez-dialog reçoit ses actions en données et change leur disposition en CSS quand le pied est étroit (requête de conteneur: 400 px pour deux boutons, 600 px pour trois): empilées (principale en bas, sous le pouce) ou un menu. Trois boutons au plus: les autres façons de faire l'action principale vont dans son bouton divisé.

## Signalements
- Bug primitive: le pied d'ez-dialog reste sur une ligne et ses boutons sortent du panneau quand ils ne tiennent pas (captures: Créer des documents, Ajouter des modèles eZsign).
- Bug primitive: ez-btn-dropdown sans libellé garde son chevron à côté de l'icône, tassé (rehaussé ici: un bouton icône rond).
- Bug primitive: sur téléphone, le corps de « Créer des documents » déborde à l'horizontale (hors de cette tâche).

## Questions ouvertes
- La liste de requêtes de conteneur (`@container a (…), b (…)`) marche dans Chromium; à vérifier dans Safari et Firefox avant de l'apporter dans l'app.
- Empiler ou menu: laquelle par défaut? (le menu cache des actions, l'empilement prend de la hauteur dans une feuille déjà haute).
- « Ajouter des modèles eZsign » a deux boutons pleins: laquelle est l'action principale, Importer ou Normaliser les rôles?
- « Envoyer le dossier »: « Enregistrer comme brouillon » est-il une autre action (bouton visible) ou une autre façon d'envoyer (dans le bouton divisé)?

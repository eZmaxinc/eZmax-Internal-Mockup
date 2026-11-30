---
based_on: v001
date: 2026-11-30
---
Modèle D · Débloquez la fonctionnalité, dans le ez-dialog de la prod: le forfait du user à côté du forfait requis, les actions dans la bande du pied.

## Signalements
- ez-dialog rehaussé (EzDialog.vue): slot `#title`, pour une icône à côté du titre dans la bande d'en-tête; le pied centre ses actions verticalement (un lien à côté des boutons restait collé en haut).
- Icône manquante: lock_open n'est pas dans ez.icons, dessinée localement; la flèche entre les forfaits prend chevronRight (arrow_forward manque aussi).
- Mock manquant: le nom de la fonctionnalité avec son article (« l'envoi en lot »), ajouté localement (unlockLabel).

## Questions ouvertes
- Le forfait requis en tuile accent (ici), ou « Votre forfait » en plus petit? ez-info n'a pas de ton pour mettre une tuile en avant: la teinte passe par ses variables.
- Le titre dans la bande d'en-tête perd la mise en couleur du nom de la fonctionnalité du modèle: acceptable?

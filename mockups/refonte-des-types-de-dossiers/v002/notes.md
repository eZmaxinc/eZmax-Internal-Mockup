---
based_on: v001
date: 2026-12-10
---
Personnalisation en mode édition: les trois colonnes de polices du mode lecture, chacune une tuile grise avec son aperçu.

## Signalements
- Primitives manquantes: aucun bouton radio ni interrupteur dans `ez-`; EzRadioGroup et EzSwitch sont proposés dans cette version.
- Les polices de signature (Zeyada…) ne sont pas chargées dans le mockup: l'aperçu retombe sur une police cursive du système.

## Questions ouvertes
- Polices par défaut: gardé les trois colonnes du mode lecture (`md: 4`), chacune une tuile `surface-muted` comme les tuiles d'`ez-info`, avec un aperçu dans la police choisie au-dessus de Police et Taille; un trait sépare les trois groupes. Essayé avant: une ligne par police, rejetée pour garder la grille du mode lecture. La tuile grise est-elle de trop en édition, ou un trait suffirait-il entre les colonnes?

---
based_on: —
date: 2026-12-16
---
Carte « Associations des rôles » qui suit sa propre largeur: rôle → assigné sur deux colonnes, empilés quand la carte est étroite.

## Signalements
- Composant métier manquant: la liste des associations rôle → assigné (`RoleAssociationList`), construite localement.
- Mock manquant: les rôles d'un modèle et leur assigné (utilisateur, importé du CSV, non associé), typés localement dans `mocks.ts`.

## Questions ouvertes
- Un rôle sans assigné existe-t-il en prod (badge « Non associé »)?

# Relire une interface

Pour une capture, un composant ou une page. Regarde à la largeur donnée, et imagine aussi l'autre extrême (bureau large ↔ téléphone à 390 px).

## Passe en revue, dans l'ordre

1. **L'action**: est-ce qu'on voit tout de suite quoi faire? Une seule action pleine par zone?
2. **Les libellés**: un verbe d'abord (un nom seulement s'il le faut), au plus 3 mots, sans répéter le titre, le mot du produit pour l'action (`libelles.md`).
3. **Le débordement**: des boutons ou du texte qui sortent, se coupent, passent sous une icône? Au téléphone, qu'est-ce qui casse (`dialogues.md`)?
4. **La structure**: la page suit-elle l'en-tête, 8/4, la colonne de droite en premier sous `md` (`pages.md`)?
5. **Les couleurs et les statuts**: chaque couleur a-t-elle son sens? Un badge pour chaque statut?
6. **Les états**: vide, erreur, chargement, désactivé: prévus et utiles?
7. **Les textes**: vouvoiement, courts, pas d'espace avant le deux-points.

## Rends une liste, pas un essai

Classe les constats du plus grave au plus léger. Pour chacun, une ligne:

```
- [Bloquant | À corriger | Détail] Ce qui ne va pas, où. → La règle (fichier). → La correction proposée.
```

Exemple:

```
- [Bloquant] Pied de « Ajouter des modèles », à 390 px: les boutons sortent du dialogue. → dialogues.md, empiler. → Pleine largeur, Importer en bas.
- [À corriger] Deux boutons pleins (Importer, Normaliser les rôles). → Une action principale par zone. → Normaliser en contour.
- [Détail] « Modifier les champs du document » répète le titre. → libelles.md. → « Modifier les champs ».
```

Termine par ce qui est bien fait, en une ligne, s'il y a lieu. Ne réécris pas l'écran au complet sauf si on te le demande.

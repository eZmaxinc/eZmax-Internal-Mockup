# Pages, statuts et couleurs

## Structure d'une page

- Un en-tête de page (titre, fil d'Ariane, « Actualiser », l'action principale en pilule verte) posé sur le fond gris, puis le contenu sur toute la largeur.
- Contenu en grille: colonne principale 8/12, colonne de droite 4/12 (résumé, métadonnées). **Sous `md`, la colonne de droite passe en premier.**
- Une liste: une carte titrée, les filtres puis le tableau.
- Une fiche longue: des sections, une table des matières collante **à droite**; sous `md`, une barre « Section - sous-section » qui l'ouvre.
- Un formulaire d'édition: 8/4, les boutons dans le pied de la carte de résumé à droite.

## Densité

- Texte de base à 14 px; beaucoup d'information par écran, mais des groupes clairement séparés (cartes, sections).
- Un titre de groupe n'a pas d'icône. Une icône sert une action, un statut ou une entrée de navigation.

## Couleurs: un sens, pas une valeur

| Sens | Usage |
|---|---|
| Action (ardoise) | les boutons pleins d'une zone, liens, sélection |
| Action principale (vert) | le bouton en pilule de l'en-tête de page |
| Succès (vert) | complété, signé |
| Avertissement (orange) | en attente, expire bientôt |
| Danger (rouge) | refusé, expiré, suppression |
| Info (bleu) | messages neutres importants |

- Jamais un hex ni une couleur inventée: les tokens (`ez-tokens.css`, copié d'ez-proto) ou les variables Quasar qui y correspondent.
- Le statut d'un objet se lit d'un coup d'œil: un badge, la même couleur pour le même sens partout.
- Le thème sombre suit les mêmes noms; ne jamais tester le thème dans un composant.

## Tableaux

- Colonnes de texte à gauche, nombres et dates à droite, statut en badge plein.

## États

- **Vide**: un titre, une phrase, et si possible l'action pour en sortir.
- **Erreur**: dire ce qui s'est passé et quoi faire, sans jargon technique.
- **Chargement**: un squelette à la forme du contenu plutôt qu'une roue seule.

## Mouvement

- Chaque changement d'état visible a sa micro-animation: 80 à 150 ms, la sortie plus rapide que l'entrée, un fondu ou un glissement de 4 px.
- Jamais de rebond, de zoom depuis zéro, ni de cascade. Une icône qui n'est pas un chevron ne tourne pas.
- Toujours `@media (prefers-reduced-motion: reduce)`.

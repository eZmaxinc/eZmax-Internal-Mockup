---
name: ux-ui
description: >-
  Les règles UX/UI d'eZsign et eZmax: libellés de boutons, dialogues, structure des pages,
  statuts et couleurs, textes. À lire avant d'écrire ou de modifier un écran, un dialogue,
  un formulaire ou des libellés dans un .vue, et quand on demande de relire, d'auditer ou
  de critiquer une interface (une capture, un composant, une page).
---

# UX/UI eZsign

Un outil de travail sérieux et dense, pour des gens qui traitent des dossiers à la chaîne: **clair avant d'être joli.** Chaque écran répond à « qu'est-ce que je dois faire ici? ».

> Copie d'ez-mockup (`blueprint/skills/ux-ui/`), la source. Ne pas modifier ici: proposer le changement dans ez-mockup.

## Les règles qui reviennent tout le temps

1. **Une action principale par zone** (une carte, un dialogue, un en-tête): un seul bouton plein. Les autres en contour ou en `flat`.
2. **Un libellé de bouton commence par un verbe à l'infinitif**, suivi d'un nom seulement si le verbe seul ne dit pas sur quoi il agit; au plus 3 mots, environ 20 caractères, et un seul mot par action dans tout le produit (« Sauvegarder », jamais « Enregistrer »). Le contexte (titre, texte) dit de quoi on parle; le bouton dit quoi faire. → `references/libelles.md`
3. **Un dialogue s'adapte quand ses actions ne tiennent pas**: sur téléphone, il monte du bas, ses boutons s'empilent pleine largeur, l'action principale en bas, sous le pouce. → `references/dialogues.md`
4. **Mêmes structures partout**: en-tête de page, contenu, colonne de droite (8/4) qui passe en premier sous `md`. → `references/pages.md`
5. **Même couleur = même sens**: vert pour l'action principale d'une page et le succès, rouge pour le danger, jamais une couleur inventée ni un hex dans un composant. → `references/pages.md`
6. **Des textes courts et utiles**: vouvoiement, dire ce qui se passe et quoi faire, pas d'espace avant le deux-points (« Statut: Complété »).
7. **Pas de modale pour ce qui peut se faire sur la page.**
8. **Du mouvement discret**: 80 à 150 ms, un fondu ou 4 px, jamais de rebond.

## Quand tu écris un écran

- Lis la référence du morceau que tu touches (un dialogue → `dialogues.md`), pas toutes.
- Réutilise un composant de `ezmax-library-quasar` plutôt que d'en refaire un; un écart à ces règles se justifie en une ligne dans la PR.

## Quand on te demande de relire une interface

Suis `references/revue.md`: une liste de constats classés, chacun avec la règle qu'il enfreint et la correction proposée.

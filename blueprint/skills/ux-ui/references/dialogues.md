# Dialogues

Exploré dans ez-mockup, tâche `dialogue-responsive` (v001): les captures de la prod où le pied casse, et la solution.

## Avant d'ouvrir un dialogue

- Ce qui peut se faire sur la page ne va pas dans un dialogue.
- Un dialogue = une tâche. Plusieurs étapes: un assistant, avec « Suivant » comme action principale.

## L'allure

- En-tête (titre, croix ronde) et pied (actions) sur une bande grise, séparés du corps blanc par un trait discret.
- Le titre peut passer sur deux lignes, équilibrées (`text-wrap: balance`); un nom d'objet long y est permis.
- La croix ferme, comme Échap et un clic sur le voile (sauf dialogue persistant, quand on perdrait du travail).

## Les actions du pied

- **Une seule action pleine**: l'action principale. Les autres en contour; « Annuler » en contour neutre.
- **« Annuler » quand le dialogue engage quelque chose** (envoyer, supprimer, importer, modifier): le « non » aussi visible que le « oui », sans l'ambiguïté de la croix (est-ce enregistré?), et à portée du pouce sur téléphone, la croix étant en haut. Il garde sa place partout, même sur téléphone.
- **Aucun bouton de fermeture quand le dialogue n'engage rien** (une clé à copier, un aperçu): la croix suffit. Un message à lire garde son action (« Compris »): c'est l'action principale.
- **Jamais « Fermer » au pied**: s'il abandonne quelque chose, c'est « Annuler »; sinon, il n'a pas lieu d'être.
- **Ordre sur une ligne**: Annuler, les autres, l'action principale tout à droite.
- **Une note** (une date d'expiration, une conséquence) va **au bas du contenu, sur le blanc**, juste au-dessus du pied, hors du défilement (le slot `note` d'`ez-dialog`). Jamais dans le pied: elle s'y aligne mal avec les boutons et change de place quand ils s'empilent.
- **Trois boutons au plus**: Annuler, une secondaire, l'action principale. Le reste va dans un menu, selon sa nature:
  - **Une autre façon de faire l'action principale** (planifier l'envoi, s'envoyer un test): dans le **bouton divisé** de l'action principale (`ez-btn-dropdown split`, le chevron à droite), comme dans les en-têtes de page. Le clic sur le libellé fait l'action par défaut.
  - **Une autre action** (enregistrer comme brouillon, normaliser les rôles): visible s'il n'y en a qu'une, sinon toutes dans le menu « … » (un bouton icône rond, sans chevron), à gauche des boutons.
  - Annuler ne va jamais dans un menu: il reste visible.
- Avant d'ajouter une action, se demander si elle appartient à ce dialogue; cinq boutons au pied, c'est souvent deux dialogues.

## Sur téléphone et quand les actions ne tiennent pas

Sous 1024 px, le dialogue **monte du bas de l'écran**, pleine largeur: c'est la zone que le pouce atteint (Steven Hoober, la tenue à une main; la loi de Fitts: une cible proche et large se touche plus vite). C'est le patron *bottom sheet* de Material et d'iOS.

Le pied change de disposition **quand il est trop étroit pour ses boutons**: chaque bouton compte pour un tiers du point de rupture `sm`, donc moins de 400 px pour deux boutons, moins de 600 px pour trois. Un seul bouton ne change jamais. Ça vaut sur téléphone comme dans un dialogue étroit sur grand écran: un « Annuler · Supprimer » reste sur une ligne dans un petit dialogue. Il ne mesure pas ses boutons: c'est la règle des libellés (trois mots au plus, `libelles.md`) qui garantit qu'un bouton tient dans son tiers. En CSS seulement, une requête de conteneur nommée selon le nombre de boutons (`container-name: ez-dialog-footer-2`, puis un bloc `@container ez-dialog-footer-2 (width < 400px)` et un bloc `@container ez-dialog-footer-3 (width < 600px)` avec les mêmes règles), sans JavaScript. Pas de liste `@container a (…), b (…)`: tous les navigateurs ne la lisent pas, et le pied ne change plus du tout.

- **Les boutons s'empilent**: pleine largeur, l'un sous l'autre, Annuler en haut et **l'action principale en bas**, sous le pouce. Deux secondaires ou plus: le « … » devient un bouton « Plus d'actions », aussi large que les autres.
- C'est le seul mode retenu. Le menu sur une ligne (`overflow="menu"`), essayé dans `dialogue-responsive` v001, cache des actions et coupe le libellé de l'action principale: on ne s'en sert pas.
- Un libellé plus long que la règle passe sur deux lignes, en dernier recours; au-dessus du seuil, les boutons passent à la ligne plutôt que de sortir du panneau.

Le bouton divisé reste entier: empilé, il prend la largeur, son chevron toujours à droite.

Jamais: des boutons qui sortent du panneau, une icône qui passe au-dessus du libellé, deux boutons empilés de largeurs différentes.

## Corps

- Le corps défile, l'en-tête et le pied restent visibles.
- Rien ne déborde à l'horizontale: un tableau ou une liste large se replie sous `sm`.

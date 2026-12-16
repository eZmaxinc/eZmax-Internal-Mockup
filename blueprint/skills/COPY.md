# Copier les skills dans le mono

ez-mockup est **la source** des skills UX/UI, comme des tokens (`blueprint/tokens/COPY.md`). Le mono en garde une copie pour Cursor, qu'on ne modifie jamais là-bas: un changement se fait ici, se valide dans un mockup s'il y a lieu, puis se recopie.

## Ce qui se copie

| Source (ez-mockup) | Copie (mono) |
|---|---|
| `blueprint/skills/ux-ui/` (le dossier au complet) | `.cursor/skills/ux-ui/` |

## Procédure

1. Copier le dossier tel quel dans le mono, à la racine du dépôt: `.cursor/skills/ux-ui/SKILL.md` et `references/`.
2. Dans le commit ou la PR du mono, noter le commit d'ez-mockup copié.
3. Ajouter une ligne au tableau ci-dessous.

## D'où viennent les règles

- `brand.md` (le ton, les couleurs, le mouvement) et les patrons de `blueprint/patterns/` (la structure des pages).
- Ce qu'un mockup a tranché: une règle qui naît d'une tâche cite la tâche et la version (« `dialogue-responsive` v001 »).
- Une règle qui se mesure (un libellé trop long, deux boutons pleins) devrait aussi devenir un avertissement de `mockup check`, et une règle de lint dans le mono.

## Copies faites

| Date | Commit ez-mockup | Par | PR / commit du mono |
|---|---|---|---|
| — | — | — | Jamais copié |

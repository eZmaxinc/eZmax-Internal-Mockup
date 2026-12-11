# Libellés de boutons

## La règle

- **Un verbe à l'infinitif, puis un nom**: « Importer les modèles », pas « Importation ».
- **Au plus 3 mots, environ 20 caractères.** Le français est souvent plus long que l'anglais: la limite en caractères compte autant que celle en mots.
- **Ne pas répéter le contexte.** Le titre du dialogue ou de la carte dit déjà de quoi on parle: dans « Changer le fichier du document », le bouton est « Modifier les champs », pas « Modifier les champs du document ».
- **Précis, jamais générique**: « Supprimer », pas « Oui » ni « OK ». Une action destructive garde son verbe; l'avertissement (« définitivement », « ne peut pas être annulé ») va dans le texte du dialogue, pas dans le bouton.
- **Le même mot pour la même action partout**: « Annuler » abandonne sans rien faire. « Fermer » n'est pas un bouton: un dialogue qui n'a rien à annuler se ferme par la croix.

## Exemples

| À éviter | Mieux | Pourquoi |
|---|---|---|
| Étape suivante | Suivant | le verbe suffit |
| Importer les modèles (dans « Ajouter des modèles ») | Importer | le titre dit « modèles » |
| Copier la clé | Copier | une seule chose à copier |
| Modifier les champs du document | Modifier les champs | le titre dit « document » |
| Supprimer définitivement les documents | Supprimer | l'avertissement va dans le texte |
| M'envoyer un courriel de test | M'envoyer un test | 3 mots |
| Envoyer aux signataires | Envoyer | le texte dit à qui |
| Oui / Non | Supprimer / Annuler | dire ce qui se passe |

## Quand le libellé ne peut pas raccourcir

Certains en ont besoin (« Normaliser les rôles »: 3 mots, déjà court). Alors c'est au conteneur de s'adapter, pas au libellé de se couper: voir `dialogues.md`. Un libellé ne se coupe jamais au milieu d'un bouton à côté d'un autre bouton.

## Liens et actions de carte

- Un lien dit où il mène (« Voir le dossier »), jamais « Cliquez ici ».
- Une icône seule a toujours une infobulle et un `aria-label` avec le libellé qu'elle aurait.

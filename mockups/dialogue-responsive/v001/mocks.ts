import { defineScenarios, gettext } from '@ez'
import type { EzDialogAction } from './components/EzDialog.vue'

/** What the body shows: only enough to recognize the dialog, the footer is what this task is about */
export type DialogBodyKind = 'upload' | 'replace' | 'templates' | 'key' | 'text'

/** shortLabel: the label the rules give a production label (verb + noun, three words at most) */
export type SampleAction = EzDialogAction & { shortLabel?: string }

export interface SampleDialog {
   id: string
   title: string
   width: string
   body: DialogBodyKind
   text?: string
   info?: string
   actions: SampleAction[]
}

/** The dialogs of the screenshots, with their production labels; shortLabel is the label the new rules give (verb + noun, 3 words at most) */
function prodDialogs(): SampleDialog[] {
   return [
      {
         id: 'creer-documents',
         title: gettext('Créer des documents'),
         width: '50rem',
         body: 'upload',
         actions: [
            { key: 'close', label: gettext('Fermer'), role: 'cancel' },
            { key: 'next', label: gettext('Étape suivante'), shortLabel: gettext('Suivant'), role: 'primary', disabled: true },
         ],
      },
      {
         id: 'changer-fichier',
         title: gettext('Changer le fichier du document: test-1p-low-letter (1)'),
         width: '50rem',
         body: 'replace',
         actions: [
            { key: 'close', label: gettext('Fermer'), role: 'cancel' },
            { key: 'fields', label: gettext('Modifier les champs du document'), shortLabel: gettext('Modifier les champs'), icon: 'edit', role: 'primary', disabled: true },
         ],
      },
      {
         id: 'ajouter-modeles',
         title: gettext('Ajouter des modèles eZsign'),
         width: '68rem',
         body: 'templates',
         actions: [
            { key: 'cancel', label: gettext('Annuler'), role: 'cancel' },
            { key: 'normalize', label: gettext('Normaliser les rôles'), role: 'secondary' },
            { key: 'import', label: gettext('Importer les modèles'), shortLabel: gettext('Importer'), role: 'primary' },
         ],
      },
      {
         id: 'exportation',
         title: gettext('Exportation'),
         width: '42rem',
         body: 'key',
         info: gettext('La clé d\'exportation sera active jusqu\'au 17 décembre 2026.'),
         actions: [
            { key: 'copy', label: gettext('Copier la clé'), shortLabel: gettext('Copier'), role: 'primary' },
         ],
      },
   ]
}

/** The same dialogs under the rules: labels shortened, and the button that gives up is « Annuler », never « Fermer » (the cross closes) */
function withRules(dialogs: SampleDialog[]): SampleDialog[] {
   return dialogs.map((dialog) => ({
      ...dialog,
      actions: dialog.actions.map(({ shortLabel, ...action }) => ({
         ...action,
         label: action.role === 'cancel' ? gettext('Annuler') : shortLabel ?? action.label,
      })),
   }))
}

export const scenarios = defineScenarios({
   'dialogues-prod': () => ({ dialogs: prodDialogs() }),
   'regles-appliquees': () => ({ dialogs: withRules(prodDialogs()) }),

   // edge: too many actions, very long labels, a destructive one, and a dialog with a single action
   'cas-limites': () => ({
      dialogs: [
         {
            id: 'beaucoup-actions',
            title: gettext('Envoyer le dossier'),
            width: '44rem',
            body: 'text',
            text: gettext('Le dossier sera envoyé aux 4 signataires. Vous pouvez aussi l\'enregistrer comme brouillon ou vous envoyer un test d\'abord.'),
            info: gettext('Les signataires recevront un courriel et un texto.'),
            actions: [
               { key: 'cancel', label: gettext('Annuler'), role: 'cancel' },
               { key: 'draft', label: gettext('Enregistrer le brouillon'), icon: 'edit' },
               { key: 'test', label: gettext('M\'envoyer un courriel de test'), icon: 'mail', role: 'alternative' },
               { key: 'later', label: gettext('Planifier l\'envoi'), icon: 'clock', role: 'alternative' },
               { key: 'send', label: gettext('Envoyer aux signataires'), icon: 'send', role: 'primary' },
            ],
         },
         {
            id: 'suppression',
            title: gettext('Supprimer les documents'),
            width: '36rem',
            body: 'text',
            text: gettext('Les 12 documents sélectionnés seront supprimés définitivement. Cette action ne peut pas être annulée.'),
            actions: [
               { key: 'cancel', label: gettext('Annuler'), role: 'cancel' },
               { key: 'delete', label: gettext('Supprimer'), icon: 'delete', role: 'primary', danger: true },
            ],
         },
         {
            id: 'une-action',
            title: gettext('Information'),
            width: '30rem',
            body: 'text',
            text: gettext('Vos modèles ont été importés.'),
            actions: [
               { key: 'ok', label: gettext('Compris'), role: 'primary' },
            ],
         },
      ] as SampleDialog[],
   }),
})

import { defineScenarios, gettext } from '@ez'
import { USystemConfigurationType as Plan, type TPlanRequirement } from './plans'

/** A row of the feature preview: who (initials) and where it stands */
export interface IPreviewRow {
   initials: string
   label: string
   tone: 'success' | 'warning' | 'info' | 'neutral'
}

/** What the upgrade explains: the value of the feature */
export interface IFeaturePitch {
   headline: string
   description: string
   benefits: string[]
   preview: { title: string, rows: IPreviewRow[], caption: string }
}

export interface IDemoFeature {
   id: string
   label: string
   description: string
   /** The directive's value: v-system-configuration-type="…" */
   plans: TPlanRequirement
   /** None: the upgrade falls back to the generic text */
   pitch?: IFeaturePitch
   /** The feature in a sentence, with its article: « Débloquez l'envoi en lot » */
   unlockLabel?: string
}

function signed(initials: string): IPreviewRow {
   return { initials, label: gettext('Signé'), tone: 'success' }
}

function pending(initials: string): IPreviewRow {
   return { initials, label: gettext('En attente'), tone: 'warning' }
}

const FEATURES: IDemoFeature[] = [
   {
      id: 'templates',
      unlockLabel: gettext('les modèles'),
      label: gettext('Modèles'),
      description: gettext('Préparer un dossier à partir d\'un modèle enregistré.'),
      plans: [Plan.EzsignPro, Plan.EzsignEnterprise, Plan.EzsignEnterprisePerSend],
      pitch: {
         headline: gettext('Préparez vos dossiers en quelques secondes'),
         description: gettext('Un modèle garde vos documents, vos signataires et vos champs, prêts à réutiliser.'),
         benefits: [
            gettext('Enregistrez un dossier type avec ses documents et ses champs'),
            gettext('Partagez vos modèles avec toute l\'équipe'),
            gettext('Lancez un envoi sans tout reconfigurer'),
         ],
         preview: {
            title: gettext('Modèles · aperçu'),
            rows: [
               { initials: 'BA', label: gettext('Prêt'), tone: 'success' },
               { initials: 'CT', label: gettext('Prêt'), tone: 'success' },
               { initials: 'PA', label: gettext('Brouillon'), tone: 'neutral' },
            ],
            caption: gettext('3 modèles, prêts à envoyer'),
         },
      },
   },
   {
      id: 'signing-flow',
      unlockLabel: gettext('le flux des signatures'),
      label: gettext('Flux des signatures'),
      description: gettext('Définir l\'ordre dans lequel les signataires reçoivent le dossier.'),
      plans: [Plan.EzsignEnterprise, Plan.EzsignEnterprisePerSend],
      pitch: {
         headline: gettext('Chaque signataire, au bon moment'),
         description: gettext('Le flux des signatures envoie le dossier aux signataires dans l\'ordre que vous choisissez.'),
         benefits: [
            gettext('Définissez l\'ordre de signature, étape par étape'),
            gettext('Faites signer plusieurs personnes en parallèle à une même étape'),
            gettext('Voyez à tout moment où en est le dossier'),
         ],
         preview: {
            title: gettext('Flux des signatures · aperçu'),
            rows: [
               signed('JL'),
               signed('MB'),
               pending('SG'),
               { initials: 'AT', label: gettext('À venir'), tone: 'neutral' },
            ],
            caption: gettext('4 signataires, 3 étapes'),
         },
      },
   },
   {
      id: 'bulk-send',
      unlockLabel: gettext('l’envoi en lot'),
      label: gettext('Envoi en lot'),
      description: gettext('Envoyer le même document à plusieurs destinataires d\'un coup.'),
      plans: Plan.EzsignEnterprisePerSend,
      pitch: {
         headline: gettext('Envoyez à des dizaines de signataires en une seule fois'),
         description: gettext('L\'envoi en lot part d\'un seul document et crée un envoi distinct pour chaque destinataire.'),
         benefits: [
            gettext('Importez la liste de destinataires à partir d\'un fichier CSV'),
            gettext('Suivez l\'avancement de chaque signature dans une seule vue'),
            gettext('Relancez d\'un clic les signataires qui n\'ont pas encore signé'),
         ],
         preview: {
            title: gettext('Envoi en lot · aperçu'),
            rows: [signed('JL'), signed('MB'), pending('SG'), signed('AT'), pending('PD')],
            caption: gettext('1 document → 5 envois distincts'),
         },
      },
   },
   {
      id: 'edm',
      unlockLabel: gettext('le classement documentaire'),
      label: gettext('Classement documentaire'),
      description: gettext('Classer les documents signés dans la GED.'),
      plans: Plan.Edm,
      pitch: {
         headline: gettext('Vos documents signés, classés tout seuls'),
         description: gettext('Le classement documentaire range chaque document signé dans la GED, au bon dossier.'),
         benefits: [
            gettext('Classement dès la dernière signature'),
            gettext('Recherche dans tous vos documents signés'),
            gettext('Droits d\'accès par équipe'),
         ],
         preview: {
            title: gettext('Classement · aperçu'),
            rows: [
               { initials: 'BA', label: gettext('Classé'), tone: 'success' },
               { initials: 'CT', label: gettext('Classé'), tone: 'success' },
               { initials: 'PA', label: gettext('En cours'), tone: 'info' },
            ],
            caption: gettext('Classés dès la dernière signature'),
         },
      },
   },
]

export const scenarios = defineScenarios({
   'forfait-basic': () => ({
      currentPlan: Plan.EzsignBasic as number,
      features: FEATURES,
   }),
   'forfait-entreprise': () => ({
      currentPlan: Plan.EzsignEnterprise as number,
      features: FEATURES,
   }),
   // edge: the required plan has no name in PLAN_LABELS, and the feature no pitch
   'forfait-inconnu': () => ({
      currentPlan: Plan.EzsignBasic as number,
      features: [
         ...FEATURES,
         {
            id: 'advanced-reports',
            label: gettext('Rapports avancés'),
            description: gettext('Exige un forfait qui n\'a pas encore de nom affiché.'),
            plans: 42,
         },
      ] as IDemoFeature[],
   }),
})

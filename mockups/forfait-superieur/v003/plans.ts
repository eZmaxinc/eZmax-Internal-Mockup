import { gettext } from '@ez'

/** Production's USystemConfigurationType */
export enum USystemConfigurationType {
   Edm = 1,
   RealEstate = 2,
   MultiCompany = 3,
   EzsignBasic = 4,
   EzsignIndividual = 5,
   EzsignPro = 6,
   EzsignEnterprise = 7,
   EzsignEnterprisePerSend = 8,
}

/** Displayed plan names: provisional, change them here */
export const PLAN_LABELS: Record<number, string> = {
   [USystemConfigurationType.EzsignIndividual]: gettext('Individuel'),
   [USystemConfigurationType.EzsignBasic]: gettext('Basic'),
   [USystemConfigurationType.EzsignPro]: gettext('Pro'),
   [USystemConfigurationType.EzsignEnterprise]: gettext('Entreprise'),
   [USystemConfigurationType.EzsignEnterprisePerSend]: gettext('Entreprise par envoi'),
   [USystemConfigurationType.Edm]: gettext('EDM'),
   [USystemConfigurationType.RealEstate]: gettext('Immobilier'),
   [USystemConfigurationType.MultiCompany]: gettext('Multi-compagnies'),
}

/** The value the directive receives: one plan or a list */
export type TPlanRequirement = number | number[]

export function requiredPlans(requirement: TPlanRequirement): number[] {
   return Array.isArray(requirement) ? requirement : [requirement]
}

/** What the directive decides: the user's plan is one of the plans that give access */
export function hasPlanAccess(currentPlan: number, requirement: TPlanRequirement): boolean {
   return requiredPlans(requirement).includes(currentPlan)
}

/** The plan shown in the dialog: the first of the list; null when it has no known name */
export function displayedPlanLabel(requirement: TPlanRequirement): string | null {
   return PLAN_LABELS[requiredPlans(requirement)[0]] ?? null
}

export const PLAN_OPTIONS = [
   USystemConfigurationType.EzsignIndividual,
   USystemConfigurationType.EzsignBasic,
   USystemConfigurationType.EzsignPro,
   USystemConfigurationType.EzsignEnterprise,
   USystemConfigurationType.EzsignEnterprisePerSend,
   USystemConfigurationType.Edm,
   USystemConfigurationType.RealEstate,
   USystemConfigurationType.MultiCompany,
].map((plan) => ({ label: PLAN_LABELS[plan], value: plan }))

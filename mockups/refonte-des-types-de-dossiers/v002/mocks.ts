import { defineScenarios } from '@ez'

/** How the date appears under a signature */
export type SignatureDateMode = 'default' | 'none' | 'custom'

/** A font chosen for a kind of text; size in points, null when the size is not set here (the signers' font) */
export interface FontChoice {
   family: string
   size: number | null
}

/** The « Personnalisation » settings of a folder type, as edited */
export interface CustomizationForm {
   typeName: string
   fonts: {
      formFields: FontChoice
      annotations: FontChoice
      signers: FontChoice
   }
   signatureDateMode: SignatureDateMode
   /** Used when signatureDateMode is 'custom' (AAAA, MM, JJ, HH, mm) */
   signatureDateFormat: string
   canSignersCustomize: boolean
}

export const scenarios = defineScenarios({
   // The folder type of the production screenshot
   'shared-folders': (): CustomizationForm => ({
      typeName: 'Dossiers partagés de Mikhael',
      fonts: {
         formFields: { family: 'Arial', size: 12 },
         annotations: { family: 'Arial Black', size: 13 },
         signers: { family: 'Zeyada', size: null },
      },
      signatureDateMode: 'none',
      signatureDateFormat: '',
      canSignersCustomize: false,
   }),
   // Edge: custom dates, so the format field shows, and signers may customize
   'custom-dates': (): CustomizationForm => ({
      typeName: 'Baux résidentiels',
      fonts: {
         formFields: { family: 'Georgia', size: 11 },
         annotations: { family: 'Courier New', size: 10 },
         signers: { family: 'Dancing Script', size: null },
      },
      signatureDateMode: 'custom',
      signatureDateFormat: 'JJ/MM/AAAA à HH:mm',
      canSignersCustomize: true,
   }),
})

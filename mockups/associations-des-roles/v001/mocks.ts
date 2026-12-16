import { defineScenarios } from '@ez'

/** Who a role of the template is given to when a folder is created */
export type RoleAssignee =
   | { kind: 'user'; name: string } // a named user of the account
   | { kind: 'csv' } // the signer comes from the imported CSV
   | { kind: 'none' } // nobody yet: the folder cannot be sent

export interface RoleAssociation {
   id: number
   role: string
   receivesCopy: boolean
   assignee: RoleAssignee
}

const csv: RoleAssignee = { kind: 'csv' }

export const scenarios = defineScenarios({
   mixed: () => ({
      templateName: 'Bail résidentiel',
      associations: [
         { id: 1, role: 'AAA', receivesCopy: false, assignee: csv },
         { id: 2, role: 'BBB', receivesCopy: false, assignee: csv },
         { id: 3, role: 'CCC', receivesCopy: false, assignee: csv },
         { id: 4, role: 'Créateur du dossier', receivesCopy: true, assignee: { kind: 'user', name: 'Isabelle Langlois' } },
         { id: 5, role: "Groupe d'utilisateurs", receivesCopy: true, assignee: csv },
         { id: 6, role: 'Manuellement avec le nom du rôle', receivesCopy: true, assignee: csv },
         { id: 7, role: 'Utilisateur', receivesCopy: true, assignee: { kind: 'user', name: 'Isabelle-user2 Doe' } },
      ] as RoleAssociation[],
   }),
   // edge: long names on both sides, and a role nobody is given to yet
   'long-names': () => ({
      templateName: 'Contrat de courtage immobilier exclusif',
      associations: [
         { id: 1, role: 'Courtier inscripteur principal de la transaction', receivesCopy: true, assignee: { kind: 'user', name: 'Marie-Christine Bélanger-Lévesque' } },
         { id: 2, role: 'Vendeur', receivesCopy: true, assignee: csv },
         { id: 3, role: 'Second vendeur (copropriétaire indivis)', receivesCopy: false, assignee: csv },
         { id: 4, role: 'Témoin', receivesCopy: false, assignee: { kind: 'none' } },
         { id: 5, role: 'Agence', receivesCopy: false, assignee: { kind: 'user', name: 'Groupe immobilier Rive-Sud Montérégie inc.' } },
      ] as RoleAssociation[],
   }),
   empty: () => ({
      templateName: 'Bail résidentiel',
      associations: [] as RoleAssociation[],
   }),
})

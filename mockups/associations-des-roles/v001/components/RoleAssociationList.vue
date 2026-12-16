<template>
   <ul class="role-associations">
      <li v-for="theAssociation in associations" :key="theAssociation.id" class="role-associations__row">
         <div class="role-associations__role">
            <span>{{ theAssociation.role }}</span>
            <ez-tooltip v-if="theAssociation.receivesCopy" :text="$gettext('Reçoit une copie')">
               <ez-icon name="mail" :size="16" class="role-associations__mail" :aria-label="$gettext('Reçoit une copie')" />
            </ez-tooltip>
         </div>

         <ez-icon name="chevronRight" :size="16" class="role-associations__arrow" aria-hidden="true" />

         <div class="role-associations__assignee">
            <template v-if="theAssociation.assignee.kind === 'user'">
               <ez-icon name="user" :size="16" class="role-associations__kind" aria-hidden="true" />
               <span class="font-medium">{{ theAssociation.assignee.name }}</span>
            </template>
            <template v-else-if="theAssociation.assignee.kind === 'csv'">
               <ez-icon name="file" :size="16" class="role-associations__kind" aria-hidden="true" />
               <span class="text-foreground-muted">{{ $gettext('Signataire importé du CSV') }}</span>
            </template>
            <ez-badge v-else tone="warning" :label="$gettext('Non associé')" />
         </div>
      </li>
   </ul>
</template>

<script setup lang="ts">
import type { RoleAssociation } from '../mocks'

defineProps<{ associations: RoleAssociation[] }>()
</script>

<style scoped>
@reference "../../../../blueprint/tokens/ez-tokens.css";

/* The list follows its own width, not the screen's: the card sits in a narrow column as often as in a wide one */
.role-associations {
   container: role-associations / inline-size;
   margin: 0;
   padding: 0;
   list-style: none;
}

/* Wide: role | arrow | assignee, each side wraps inside its own column, never over the other */
.role-associations__row {
   display: grid;
   grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
   align-items: start;
   gap: var(--space-gap-sm) var(--space-gap-md);
   padding: var(--space-inset-sm) var(--space-inset-lg);
   border-top: 1px solid var(--color-border-muted);
   overflow-wrap: anywhere;
   transition: background-color 120ms ease-out;
}

.role-associations__row:first-child {
   border-top: 0;
}

.role-associations__row:hover {
   background: var(--color-surface-muted);
}

.role-associations__role,
.role-associations__assignee {
   display: flex;
   align-items: flex-start;
   gap: var(--space-gap-sm);
   min-width: 0;
}

.role-associations__role {
   color: var(--color-foreground-muted);
}

.role-associations__mail {
   flex: none;
   margin-top: 0.1875rem;
   color: var(--color-positive);
}

.role-associations__arrow,
.role-associations__kind {
   flex: none;
   margin-top: 0.1875rem;
   color: var(--color-foreground-subtle);
}

/* Narrow (under two thirds of sm): the role becomes a small label above whom it goes to; the arrow is gone */
@container role-associations (width < calc(theme(--breakpoint-sm) * 2 / 3)) {
   .role-associations__row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.125rem;
      padding-inline: var(--space-inset-md);
   }

   .role-associations__role {
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
   }

   .role-associations__arrow {
      display: none;
   }
}
</style>

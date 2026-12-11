<template>
   <div v-if="dialog.body === 'upload'" class="flex flex-col gap-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
         <ez-heading variant="card">{{ $gettext('Création des documents') }}</ez-heading>
         <div class="flex flex-wrap gap-2">
            <ez-btn size="sm" variant="primary" outline icon="add" :label="$gettext('Ajouter des fichiers')" />
            <ez-btn size="sm" variant="primary" outline icon="file" :label="$gettext('Ajouter des modèles eZsign')" />
         </div>
      </div>
      <div class="dialog-body__drop">
         <ez-icon name="download" />
         <span>{{ $gettext('Glisser/Déposer votre fichier ici') }}</span>
      </div>
      <p class="text-xs text-foreground-subtle">{{ $gettext('Fichiers PDF, Word, Excel et PowerPoint uniquement') }}</p>
   </div>

   <div v-else-if="dialog.body === 'replace'" class="flex flex-col gap-2">
      <span class="text-sm text-foreground-muted">{{ $gettext('Zone de téléversement') }}</span>
      <div class="dialog-body__drop">
         <ez-icon name="download" />
         <span>{{ $gettext('Glisser/Déposer votre fichier ici') }}</span>
      </div>
      <p class="text-xs text-foreground-subtle">{{ $gettext('Fichiers PDF, Word, Excel et PowerPoint seulement') }}</p>
   </div>

   <div v-else-if="dialog.body === 'templates'" class="flex flex-col gap-3">
      <ez-field type="search" icon="search" :placeholder="$gettext('Rechercher')" />
      <ez-card flush>
         <div v-for="group in groups" :key="group.label" class="dialog-body__row">
            <span class="truncate">{{ group.label }}</span>
            <ez-badge :label="String(group.count)" :tone="group.count ? 'action' : 'neutral'" solid />
         </div>
      </ez-card>
   </div>

   <div v-else-if="dialog.body === 'key'" class="flex flex-col gap-3">
      <p>{{ $gettext('La clé d\'importation est prête! Conservez-la en lieu sûr, vous en aurez besoin pour l\'importation ultérieure.') }}</p>
      <div class="dialog-body__key">
         <span class="truncate">e5e978ea-f3ff-4568-aee2-6b9297952658</span>
      </div>
   </div>

   <p v-else>{{ dialog.text }}</p>
</template>

<script setup lang="ts">
import { gettext } from '@ez'
import type { SampleDialog } from '../mocks'

defineProps<{ dialog: SampleDialog }>()

const groups = [
   { label: gettext('Favoris'), count: 0 },
   { label: gettext('Modèles eZsign partagés'), count: 32 },
   { label: gettext('Modèles eZsign de compagnie'), count: 207 },
]
</script>

<style scoped>
.dialog-body__drop {
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   gap: var(--space-gap-sm);
   min-height: 8rem;
   border: 2px dashed var(--color-border);
   border-radius: var(--radius-md);
   color: var(--color-foreground-subtle);
}

.dialog-body__row {
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: var(--space-gap-sm);
   padding: var(--space-inset-sm);
   border-bottom: 1px solid var(--color-border);
}

.dialog-body__row:last-child {
   border-bottom: none;
}

.dialog-body__key {
   display: flex;
   padding: var(--space-inset-sm);
   border: 1px dashed var(--color-border);
   border-radius: var(--radius-md);
   font-family: var(--font-mono, monospace);
}
</style>

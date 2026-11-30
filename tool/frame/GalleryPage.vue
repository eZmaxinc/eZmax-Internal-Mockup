<template>
   <ez-page>
      <ez-page-header title="Galerie ez-" subtitle="Composants disponibles pour les mockups — voir blueprint/ez/CATALOG.md" />
      <ez-page-content>
         <ez-page-sections>
            <ez-page-section id="tokens" label="Tokens sémantiques" icon="palette">
               <ez-card title="Couleurs" toc-id="tokens-colors">
                  <div class="gallery__swatches">
                     <div v-for="theToken in colorTokens" :key="theToken" class="gallery__swatch">
                        <span class="gallery__chip" :style="{ background: `var(--color-${theToken})` }" />
                        <code>{{ theToken }}</code>
                     </div>
                  </div>
               </ez-card>
               <ez-card title="Typographie" toc-id="tokens-type">
                  <div class="flex flex-col gap-2">
                     <p v-for="theSize in textSizes" :key="theSize" class="m-0" :class="`text-${theSize}`">
                        text-{{ theSize }} — Dossier de signature
                     </p>
                  </div>
               </ez-card>
            </ez-page-section>

            <ez-page-section id="actions" label="Actions" icon="check">
               <!-- The retained mockup: mockups/variantes-du-bouton/v001 -->
               <ez-card title="ez-btn" toc-id="actions-btn">
                  <p class="m-0 mb-2 text-sm text-foreground-muted"><code>variant</code>: une couleur par sens</p>
                  <div class="flex flex-wrap items-center gap-2">
                     <ez-btn v-for="theSample in btnSamples" :key="theSample.variant" :variant="theSample.variant" :icon="theSample.icon" :label="theSample.label" />
                  </div>
                  <div class="gallery__btn-usages">
                     <span v-for="theSample in btnSamples" :key="theSample.variant"><code>{{ theSample.variant }}</code> {{ theSample.usage }}</span>
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>outline</code>: le contour et le libellé dans la couleur de la variante, pour une seconde action du même sens à côté d'un bouton plein</p>
                  <div class="flex flex-wrap items-center gap-2">
                     <ez-btn v-for="theSample in btnSamples" :key="theSample.variant" :variant="theSample.variant" :icon="theSample.icon" :label="theSample.label" outline />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>pill</code>: bouts arrondis et majuscules, pour l'en-tête d'une page</p>
                  <div class="flex flex-wrap items-center gap-2">
                     <ez-btn variant="positive" icon="check" label="Sauvegarder" pill />
                     <ez-btn variant="primary" icon="edit" label="Modifier" pill />
                     <ez-btn variant="primary" icon="edit" label="Modifier" pill outline />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted">Icône seule (<code>aria-label</code> obligatoire), désactivé, chargement, <code>size="sm"</code></p>
                  <div class="flex flex-wrap items-center gap-2">
                     <ez-btn icon="more" aria-label="Plus d'actions" />
                     <ez-btn variant="primary" icon="edit" aria-label="Modifier" outline />
                     <ez-btn variant="primary" icon="edit" label="Modifier" disabled />
                     <ez-btn variant="primary" icon="edit" label="Modifier" disabled outline />
                     <ez-btn variant="positive" label="Sauvegarder" loading />
                     <ez-btn variant="primary" label="Modifier" loading outline />
                     <ez-btn size="sm" icon="download" label="Télécharger" />
                     <ez-btn size="sm" variant="primary" label="Modifier" outline />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>as="a"</code> avec <code>href</code>: un lien qui a l'allure d'un bouton; mise en situation dans un pied de carte</p>
                  <div class="flex flex-wrap items-center justify-end gap-2">
                     <ez-btn as="a" href="#" variant="flat" icon="eye" label="Aperçu (lien)" />
                     <ez-btn variant="danger" icon="delete" label="Supprimer" />
                     <ez-btn variant="primary" outline label="Enregistrer le brouillon" />
                     <ez-btn variant="primary" icon="send" label="Envoyer" />
                  </div>
               </ez-card>
               <ez-card title="ez-badge" toc-id="actions-badge">
                  <div class="flex flex-wrap gap-2">
                     <ez-badge v-for="theTone in tones" :key="theTone" :tone="theTone" :label="theTone" />
                     <ez-badge tone="success" dot label="Avec point" />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>outline</code>: sans fond, le contour seul</p>
                  <div class="flex flex-wrap gap-2">
                     <ez-badge v-for="theTone in tones" :key="theTone" :tone="theTone" :label="theTone" outline />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>as="a"</code> ou <code>as="button"</code>: cliquable, un voile léger au survol</p>
                  <div class="flex flex-wrap gap-2">
                     <ez-badge as="button" outline label="3 fichiers" />
                     <ez-badge as="button" label="0 document" />
                     <ez-badge as="button" tone="info" label="1 communication" />
                  </div>
                  <p class="m-0 mt-3 mb-2 text-sm text-foreground-muted"><code>solid</code>: plein, pour un tableau</p>
                  <div class="flex flex-wrap gap-2">
                     <ez-badge v-for="theTone in tones" :key="theTone" :tone="theTone" :label="theTone" solid />
                  </div>
               </ez-card>
            </ez-page-section>

            <ez-page-section id="feedback" label="Messages et états" icon="info">
               <ez-card title="ez-message-important" toc-id="feedback-message">
                  <div class="flex flex-col gap-3">
                     <ez-message-important type="info" title="Info">Le dossier sera envoyé aux signataires.</ez-message-important>
                     <ez-message-important type="success">Rappel envoyé à 2 signataires.</ez-message-important>
                     <ez-message-important type="warning" title="Expire bientôt">
                        Ce dossier expire dans 2 jours.
                        <template #actions><ez-btn size="sm" label="Prolonger" /></template>
                     </ez-message-important>
                     <ez-message-important type="danger">Un signataire a refusé de signer.</ez-message-important>
                  </div>
               </ez-card>
               <ez-card title="ez-empty-state" toc-id="feedback-empty" flush>
                  <ez-empty-state title="Aucun dossier" text="Les dossiers que vous créez apparaîtront ici." icon="folder">
                     <template #actions><ez-btn variant="primary" icon="add" label="Créer un dossier" /></template>
                  </ez-empty-state>
               </ez-card>
            </ez-page-section>

            <ez-page-section id="forms" label="Formulaires" icon="edit">
               <ez-card title="ez-field" toc-id="forms-field">
                  <ez-layout>
                     <ez-layout-col :cols="{ base: 12, md: 6 }">
                        <ez-field v-model="theForm.name" label="Nom du dossier" required hint="Visible par les signataires" />
                     </ez-layout-col>
                     <ez-layout-col :cols="{ base: 12, md: 6 }">
                        <ez-field v-model="theForm.email" label="Courriel" type="email" icon="mail" error="Adresse invalide" />
                     </ez-layout-col>
                     <ez-layout-col :cols="{ base: 12, md: 6 }">
                        <ez-field v-model="theForm.lang" label="Langue" type="select" :options="languages" />
                     </ez-layout-col>
                     <ez-layout-col :cols="{ base: 12, md: 6 }">
                        <ez-field v-model="theForm.due" label="Échéance" type="date" />
                     </ez-layout-col>
                     <ez-layout-col>
                        <ez-field v-model="theForm.message" label="Message aux signataires" type="textarea" />
                     </ez-layout-col>
                  </ez-layout>
               </ez-card>
            </ez-page-section>

            <ez-page-section id="data" label="Données" icon="dataTable">
               <ez-card title="ez-table" toc-id="data-table" flush>
                  <ez-table :columns="columns" :rows="rows" clickable>
                     <template #cell-state="{ row }">
                        <ez-badge :tone="row.stateTone()" :label="row.stateLabel()" />
                     </template>
                     <template #cell-dueAt="{ row }">{{ formatDate(row.dueAt) }}</template>
                  </ez-table>
               </ez-card>
            </ez-page-section>

            <ez-page-section id="overlays" label="Overlays" icon="layers">
               <ez-card title="ez-dialog" toc-id="overlays-dialog">
                  <ez-btn label="Ouvrir le dialog" @click="isDialogOpen = true" />
                  <ez-dialog v-model="isDialogOpen" title="Annuler le dossier?">
                     Les signataires ne pourront plus signer. Cette action est irréversible.
                     <template #actions>
                        <ez-btn variant="flat" label="Garder le dossier" @click="isDialogOpen = false" />
                        <ez-btn variant="danger" label="Annuler le dossier" @click="isDialogOpen = false" />
                     </template>
                  </ez-dialog>
               </ez-card>
            </ez-page-section>

            <!-- Automatic: every catalog component the sections above don't show, with its example (ez-….example.vue, beside the component) -->
            <ez-page-section v-if="theOtherComponents.length" id="others" label="Autres composants" icon="widgets">
               <ez-card v-for="theComponent in theOtherComponents" :key="theComponent.tag" :title="theComponent.tag" :toc-id="`others-${theComponent.tag}`">
                  <component :is="theComponent.example" v-if="theComponent.example" />
                  <p v-else class="m-0 text-sm text-foreground-muted">Pas encore d'exemple: {{ theComponent.file.replace(/\.vue$/, '.example.vue') }}</p>
               </ez-card>
            </ez-page-section>
         </ez-page-sections>
      </ez-page-content>
   </ez-page>
</template>

<script setup lang="ts">
import { reactive, ref, type Component } from 'vue'
import { formatDate, type EzTableColumn } from '@ez'
import { makeFolders } from '@mocks'
import catalog from '@ez/catalog.json'
import gallerySource from './GalleryPage.vue?raw'

// Gallery demos live next to their component: components/reveal/ez-reveal.example.vue (mockup promote creates one).
// A relative glob, like registry.ts: an alias resolves to the real path, which may sit on another drive
// than the checkout (C:\…\git → G:\…), and Vite cannot write a relative import across drives.
const examples = import.meta.glob<Component>('../../blueprint/ez/components/**/*.example.vue', { eager: true, import: 'default' })
const exampleOf = (tag: string) => Object.entries(examples).find(([path]) => path.endsWith(`/${tag}.example.vue`))?.[1]

// Components this page already shows by hand (any <ez-… tag in its own template) are not repeated, unless the page
// only uses them for its own layout (no card titled with their tag) and they have an example (ez-layout)
const shownByHand = new Set(gallerySource.match(/<ez-[a-z-]+/g)?.map((tag) => tag.slice(1)))
const demoedByHand = new Set(gallerySource.match(/title="ez-[a-z-]+"/g)?.map((title) => title.slice(7, -1)))
const theOtherComponents = catalog.components
   .filter((component) => !demoedByHand.has(component.tag) && (!shownByHand.has(component.tag) || exampleOf(component.tag)))
   .map((component) => ({ ...component, object: 'object' in component ? String(component.object) : null, example: exampleOf(component.tag) }))

const colorTokens = [
   'background', 'surface', 'surface-muted', 'surface-inverse',
   'foreground', 'foreground-muted', 'foreground-subtle', 'border', 'border-muted', 'border-strong',
   'accent', 'surface-accent', 'positive', 'surface-positive', 'negative', 'surface-negative',
   'warning', 'surface-warning', 'info', 'surface-info',
]
const textSizes = ['xs', 'sm', 'base', 'lg', 'xl', '2xl']
/** ez-btn's variants, as in the retained mockup (variantes-du-bouton v001) */
const btnSamples = [
   { variant: 'positive', usage: 'action principale de la page', label: 'Sauvegarder', icon: 'check' },
   { variant: 'primary', usage: 'action d’une zone', label: 'Modifier', icon: 'edit' },
   { variant: 'secondary', usage: 'par défaut', label: 'Télécharger', icon: 'download' },
   { variant: 'flat', usage: 'faible emphase', label: 'Voir le détail', icon: 'eye' },
   { variant: 'danger', usage: 'destructif', label: 'Supprimer', icon: 'delete' },
] as const
const tones = ['neutral', 'info', 'success', 'warning', 'danger', 'action'] as const
const languages = [{ label: 'Français', value: 'fr' }, { label: 'English', value: 'en' }]

const theForm = reactive({ name: 'Bail commercial', email: 'marie@', lang: 'fr', due: '2026-11-20', message: '' })
const isDialogOpen = ref(false)

const columns: EzTableColumn[] = [
   { key: 'name', label: 'Dossier' },
   { key: 'state', label: 'Statut' },
   { key: 'owner', label: 'Propriétaire' },
   { key: 'dueAt', label: 'Échéance', align: 'right' },
]
const rows = makeFolders(4)

</script>

<style scoped>
.gallery__btn-usages {
   display: flex;
   flex-wrap: wrap;
   column-gap: var(--space-gap-md);
   margin-top: var(--space-gap-sm);
   font-size: var(--text-xs);
   color: var(--color-foreground-muted);
}

.gallery__swatches {
   display: grid;
   grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
   gap: 12px;
}

.gallery__swatch {
   display: flex;
   align-items: center;
   gap: 8px;
   font-size: var(--text-xs);
}

.gallery__chip {
   width: 28px;
   height: 28px;
   border: 1px solid var(--color-border);
   border-radius: var(--radius-md);
}
</style>

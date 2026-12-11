<template>
   <ez-page>
      <ez-page-header
         :title="$gettext('Modifier le type de dossiers')"
         :subtitle="theForm.typeName"
         :breadcrumbs="[$gettext('Accueil'), $gettext('Administration'), $gettext('Types de dossiers')]"
         cancelable
      />
      <ez-page-content>
         <form @submit.prevent="onSave">
            <ez-page-sections :toc="false">
               <ez-page-section id="customization" :label="$gettext('Personnalisation')">
                  <ez-card :title="$gettext('Signatures et formulaires')">
                     <!-- Polices par défaut: the three columns of the view mode, each a tile with its preview -->
                     <fieldset class="settings-group">
                        <ez-heading variant="group" as="legend">{{ $gettext('Polices par défaut') }}</ez-heading>
                        <ez-layout>
                           <ez-layout-col v-for="theRow in fontRows" :key="theRow.key" :span="{ xs: 12, md: 4 }" class="font-tile">
                              <div class="font-medium">{{ theRow.label }}</div>
                              <div class="font-tile__preview" :style="previewStyleOf(theRow)">{{ theRow.sample }}</div>
                              <ez-layout>
                                 <ez-layout-col :span="theRow.hasSize ? 8 : 12">
                                    <ez-field v-model="theForm.fonts[theRow.key].family" :label="$gettext('Police')" type="select" :options="theRow.options" />
                                 </ez-layout-col>
                                 <ez-layout-col v-if="theRow.hasSize" :span="4">
                                    <ez-field v-model="theForm.fonts[theRow.key].size" :label="$gettext('Taille')" type="select" :options="sizeOptions" />
                                 </ez-layout-col>
                              </ez-layout>
                           </ez-layout-col>
                        </ez-layout>
                     </fieldset>

                     <fieldset class="settings-group">
                        <ez-heading variant="group" as="legend">{{ $gettext('Dates de signature') }}</ez-heading>
                        <ez-layout>
                           <ez-layout-col :span="{ xs: 12, md: 4 }">
                              <EzRadioGroup v-model="theForm.signatureDateMode" :label="$gettext('Affichage des dates de signature')" :options="dateModeOptions" />
                              <Transition name="reveal">
                                 <ez-field
                                    v-if="theForm.signatureDateMode === 'custom'"
                                    v-model="theForm.signatureDateFormat"
                                    :label="$gettext('Format de la date')"
                                    :hint="$gettext('AAAA, MM, JJ, HH et mm sont remplacés par la date et l’heure de la signature.')"
                                 />
                              </Transition>
                              <Transition name="reveal" mode="out-in">
                                 <p :key="theDateSample" class="m-0 text-sm text-foreground-muted">
                                    {{ $gettext('Aperçu:') }} {{ theDateSample || $gettext('sans date') }}
                                 </p>
                              </Transition>
                           </ez-layout-col>
                        </ez-layout>
                     </fieldset>

                     <fieldset class="settings-group">
                        <ez-heading variant="group" as="legend">{{ $gettext('Personnalisation des signatures') }}</ez-heading>
                        <EzSwitch v-model="theForm.canSignersCustomize" :label="$gettext('Permettre aux signataires de personnaliser leurs signatures')" />
                     </fieldset>

                     <template #footer>
                        <ez-btn variant="flat" :label="$gettext('Annuler')" />
                        <ez-btn variant="positive" type="submit" :loading="isSaving" :label="$gettext('Enregistrer')" />
                     </template>
                  </ez-card>
               </ez-page-section>
            </ez-page-sections>
         </form>
      </ez-page-content>
   </ez-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { formatDateTime, gettext, mockupToday, useScenario } from '@ez'
import EzRadioGroup from './components/EzRadioGroup.vue'
import EzSwitch from './components/EzSwitch.vue'
import { scenarios, type CustomizationForm } from './mocks'

type FontKey = keyof CustomizationForm['fonts']

interface FontRow {
   key: FontKey
   label: string
   sample: string
   options: { label: string, value: string }[]
   hasSize: boolean
}

const textFonts = ['Arial', 'Arial Black', 'Calibri', 'Courier New', 'Georgia', 'Helvetica', 'Times New Roman', 'Verdana']
const signatureFonts = ['Zeyada', 'Dancing Script', 'Great Vibes', 'Homemade Apple', 'Satisfy']

const toOptions = (names: string[]) => names.map((theName) => ({ label: theName, value: theName }))

const fontRows: FontRow[] = [
   { key: 'formFields', label: gettext('Champs de formulaire'), sample: '1234, rue Principale, Montréal', options: toOptions(textFonts), hasSize: true },
   { key: 'annotations', label: gettext('Annotations'), sample: gettext('Lu et approuvé'), options: toOptions(textFonts), hasSize: true },
   { key: 'signers', label: gettext('Signataires'), sample: 'Jean Tremblay', options: toOptions(signatureFonts), hasSize: false },
]

const sizeOptions = [8, 9, 10, 11, 12, 13, 14, 16].map((theSize) => ({ label: `${theSize}pt`, value: theSize }))

const dateModeOptions = [
   { label: gettext('Utiliser la date par défaut'), value: 'default' },
   { label: gettext('Ne pas utiliser de date'), value: 'none' },
   { label: gettext('Utiliser les dates personnalisées'), value: 'custom' },
]

const theForm = useScenario(scenarios)
const isSaving = ref(false)

/** The date under the signature, as the chosen mode would print it; '' when there is none */
const theDateSample = computed(() => {
   const today = mockupToday()
   if (theForm.value.signatureDateMode === 'default') return formatDateTime(today)
   if (theForm.value.signatureDateMode === 'none') return ''
   const pad = (value: number) => String(value).padStart(2, '0')
   return theForm.value.signatureDateFormat
      .replace('AAAA', String(today.getFullYear()))
      .replace('MM', pad(today.getMonth() + 1))
      .replace('JJ', pad(today.getDate()))
      .replace('HH', pad(today.getHours()))
      .replace('mm', pad(today.getMinutes()))
})

/** A script font falls back on a cursive one when it is not installed */
function cssFontOf(family: string) {
   return signatureFonts.includes(family) ? `'${family}', cursive` : `'${family}', sans-serif`
}

function previewStyleOf(row: FontRow) {
   const theFont = theForm.value.fonts[row.key]
   return { fontFamily: cssFontOf(theFont.family), fontSize: theFont.size ? `${theFont.size}pt` : undefined }
}

function onSave() {
   isSaving.value = true
   setTimeout(() => (isSaving.value = false), 800)
}
</script>

<style scoped>
.settings-group {
   margin: 0;
   padding: 0;
   border: 0;
}

/* The three groups are separated by a line, not by columns */
.settings-group + .settings-group {
   margin-top: var(--space-gap-md);
   padding-top: var(--space-gap-md);
   border-top: 1px solid var(--color-border-muted);
}

.settings-group > .ez-switch {
   margin-top: var(--space-gap-sm);
}

/* A font column: a gray tile, like the view mode's */
.font-tile {
   padding: var(--space-inset-sm);
   border-radius: var(--radius-md);
   background: var(--color-surface-muted);
}

.font-tile__preview {
   min-height: var(--size-control-md);
   color: var(--color-foreground-muted);
   font-size: var(--text-lg);
   white-space: nowrap;
   overflow: hidden;
   text-overflow: ellipsis;
}

.reveal-enter-active {
   transition: opacity 120ms ease-out, transform 120ms ease-out;
}

.reveal-leave-active {
   transition: opacity 80ms ease-in;
}

.reveal-enter-from {
   opacity: 0;
   transform: translateY(-4px);
}

.reveal-leave-to {
   opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
   .reveal-enter-active,
   .reveal-leave-active {
      transition: none;
   }
}
</style>

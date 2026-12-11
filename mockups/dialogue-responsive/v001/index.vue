<template>
   <ez-page>
      <ez-page-header
         :title="$gettext('Dialogues responsives')"
         :subtitle="$gettext('Le pied d\'un dialogue quand ses actions ne tiennent pas sur une ligne')"
      />
      <ez-page-content>
         <div class="flex flex-col gap-4">
            <ez-card :title="$gettext('Banc d\'essai')">
               <div class="flex flex-wrap items-start gap-4">
                  <div class="lab__field">
                     <ez-field
                        v-model="theUI.$overflow"
                        type="select"
                        :label="$gettext('Quand le pied est étroit')"
                        :options="overflowOptions"
                     />
                  </div>
                  <p class="lab__hint text-sm text-foreground-muted">{{ overflowHints[theUI.$overflow] }}</p>
               </div>
            </ez-card>

            <ez-card
               v-for="dialog in theData.dialogs"
               :key="dialog.id"
               :title="dialog.title"
               :subtitle="$gettext('%{count} actions', { count: dialog.actions.length })"
            >
               <template #actions>
                  <ez-btn variant="flat" size="sm" icon="eye" :label="$gettext('Ouvrir')" @click="onOpen(dialog)" />
               </template>

               <div class="flex flex-wrap items-start gap-6">
                  <figure v-for="frame in frames(dialog)" :key="frame.label" class="lab__frame">
                     <figcaption class="text-xs text-foreground-subtle">{{ frame.label }}</figcaption>
                     <EzDialog
                        :model-value="true"
                        inline
                        :title="dialog.title"
                        :width="frame.width"
                        :actions="dialog.actions"
                        :overflow="theUI.$overflow"
                     >
                        <DialogBody :dialog="dialog" />
                        <template v-if="dialog.info" #note>{{ dialog.info }}</template>
                     </EzDialog>
                  </figure>
               </div>
            </ez-card>
         </div>
      </ez-page-content>
   </ez-page>

   <EzDialog
      v-if="theUI.$selectedItem"
      v-model="theUI.$dialogs.isPreviewOpen"
      :title="theUI.$selectedItem.title"
      :width="theUI.$selectedItem.width"
      :actions="theUI.$selectedItem.actions"
      :overflow="theUI.$overflow"
      @action="onAction"
   >
      <DialogBody :dialog="theUI.$selectedItem" />
      <template v-if="theUI.$selectedItem.info" #note>{{ theUI.$selectedItem.info }}</template>
   </EzDialog>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { gettext, useScenario } from '@ez'
import { scenarios, type SampleDialog } from './mocks'
import EzDialog from './components/EzDialog.vue'
import DialogBody from './components/DialogBody.vue'

type Overflow = 'stack' | 'menu' | 'none'

const theData = useScenario(scenarios)

const overflowOptions = [
   { value: 'stack', label: gettext('Empiler, l\'action principale en bas') },
   { value: 'menu', label: gettext('Garder l\'action principale, le reste dans un menu') },
   { value: 'none', label: gettext('Rien (la prod aujourd\'hui)') },
]

const overflowHints: Record<Overflow, string> = {
   stack: gettext('Les boutons passent pleine largeur, l\'un sous l\'autre: Annuler en haut, l\'action principale en bas, sous le pouce.'),
   menu: gettext('Une seule ligne: le menu « … » regroupe les autres actions, l\'action principale prend le reste. Annuler reste à côté, à portée du pouce.'),
   none: gettext('Les boutons restent sur une ligne et sortent du dialogue: ce que montrent les captures.'),
}

const theUI = reactive({
   $overflow: 'stack' as Overflow,
   $selectedItem: null as SampleDialog | null,
   $dialogs: { isPreviewOpen: false },
})

/** Each dialog twice: at its own width, then as a phone sees it */
function frames(dialog: SampleDialog) {
   return [
      { label: gettext('À sa largeur'), width: dialog.width },
      { label: gettext('Téléphone, 360 px'), width: '22.5rem' },
   ]
}

function onOpen(dialog: SampleDialog) {
   theUI.$selectedItem = dialog
   theUI.$dialogs.isPreviewOpen = true
}

function onAction(key: string) {
   if (key !== 'cancel' && key !== 'close') theUI.$dialogs.isPreviewOpen = false
}
</script>

<style scoped>
.lab__field {
   width: 24rem;
   max-width: 100%;
}

.lab__hint {
   flex: 1 1 20rem;
   margin: 0;
   padding-top: var(--space-inset-lg);
}

.lab__frame {
   display: flex;
   flex-direction: column;
   gap: var(--space-gap-sm);
   max-width: 100%;
   margin: 0;
}
</style>

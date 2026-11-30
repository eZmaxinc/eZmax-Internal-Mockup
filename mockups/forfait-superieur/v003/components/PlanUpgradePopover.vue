<template>
   <EzPopover v-model="isOpen" :label="headline">
      <slot />
      <template #content>
         <div class="flex flex-col gap-3">
            <h3 class="m-0 text-lg font-semibold text-foreground">{{ headline }}</h3>
            <p class="m-0 text-foreground-muted">{{ availability }}</p>
            <div class="flex items-center gap-2 pt-1">
               <ez-btn variant="primary" pill :label="$gettext('Voir les forfaits')" @click="onSimulate($gettext('Ouverture de la page d’abonnement'))" />
               <ez-btn variant="flat" :label="$gettext('En savoir plus')" @click="onSimulate($gettext('Ouverture de l’aide sur cette fonctionnalité'))" />
            </div>
         </div>
      </template>
   </EzPopover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { gettext } from '@ez'
import { displayedPlanLabel } from '../plans'
import type { IDemoFeature } from '../mocks'
import EzPopover from './EzPopover.vue'

const props = defineProps<{
   /** The blocked feature: its plans (the directive's value) and its pitch */
   feature: IDemoFeature
}>()

const emit = defineEmits<{
   /** A navigation production would do (subscription page, help), simulated by the page */
   simulate: [message: string]
}>()

const isOpen = defineModel<boolean>({ required: true })

const thePlanLabel = computed(() => displayedPlanLabel(props.feature.plans))
const headline = computed(() => props.feature.pitch?.headline ?? gettext('Forfait supérieur requis'))
const availability = computed(() => thePlanLabel.value
   ? gettext('Disponible avec le forfait %{plan}.', { plan: thePlanLabel.value })
   : gettext('Disponible sur un forfait supérieur au vôtre.'))

function onSimulate(message: string) {
   isOpen.value = false
   emit('simulate', message)
}
</script>

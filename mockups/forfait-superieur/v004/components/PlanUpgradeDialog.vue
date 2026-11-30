<template>
   <EzDialog v-model="isOpen" :title="title" width="min(580px, 90vw)">
      <template #title>
         <svg class="unlock-icon" width="20" height="20" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true">
            <path :d="LOCK_OPEN" />
         </svg>
         {{ title }}
      </template>

      <div class="flex flex-col gap-4">
         <p class="m-0 text-foreground-muted">
            {{ $gettext('Cette fonctionnalité fait partie d’un forfait supérieur. Changez de forfait pour l’utiliser dès maintenant.') }}
         </p>

         <div class="plan-compare">
            <ez-info :data="theCurrentPlanInfo" />
            <ez-icon name="chevronRight" :size="20" class="text-foreground-subtle" />
            <ez-info :data="theRequiredPlanInfo" class="plan-compare__required" />
         </div>
      </div>

      <template #actions>
         <a href="#" class="upgrade-link" @click.prevent="onSimulate($gettext('Ouverture de la comparaison des forfaits'))">
            {{ $gettext('Comparer les forfaits') }}
         </a>
         <ez-btn :label="$gettext('Plus tard')" @click="onClose" />
         <ez-btn variant="primary" :label="$gettext('Changer de forfait')" @click="onSimulate($gettext('Ouverture de la page d’abonnement'))" />
      </template>
   </EzDialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { gettext, type IInfoCategory } from '@ez'
import { displayedPlanLabel, PLAN_LABELS } from '../plans'
import type { IDemoFeature } from '../mocks'
import EzDialog from './EzDialog.vue'

const props = defineProps<{
   /** The blocked feature: its plans (the directive's value) */
   feature: IDemoFeature | null
   /** The user's plan, shown beside the required one */
   currentPlan: number
}>()

const emit = defineEmits<{
   /** A navigation production would do (subscription page, plan comparison), simulated by the page */
   simulate: [message: string]
}>()

/** Material Symbols Outlined lock_open: not in ez.icons yet */
const LOCK_OPEN = 'M240-640h360v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85h-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640Zm0 480h480v-400H240v400Zm296.5-143.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM240-160v-400 400Z'

const isOpen = defineModel<boolean>({ required: true })

const thePlanLabel = computed(() => (props.feature ? displayedPlanLabel(props.feature.plans) : null))
/** One ez-info per plan, so the chevron sits between the two tiles */
const theCurrentPlanInfo = computed<IInfoCategory[]>(() => [{
   name: 'current',
   items: [{ key: 'current', label: gettext('Votre forfait'), value: PLAN_LABELS[props.currentPlan] ?? gettext('Inconnu'), col: 12 }],
}])
const theRequiredPlanInfo = computed<IInfoCategory[]>(() => [{
   name: 'required',
   items: [{ key: 'required', label: gettext('Forfait requis'), value: thePlanLabel.value ?? gettext('Forfait supérieur'), col: 12 }],
}])
const title = computed(() => gettext('Débloquez %{feature}', {
   feature: props.feature?.unlockLabel ?? gettext('cette fonctionnalité'),
}))

function onClose() {
   isOpen.value = false
}

function onSimulate(message: string) {
   isOpen.value = false
   emit('simulate', message)
}
</script>

<style scoped>
.unlock-icon {
   flex-shrink: 0;
   color: var(--color-accent);
}

.plan-compare {
   display: grid;
   grid-template-columns: 1fr auto 1fr;
   align-items: center;
   gap: var(--space-gap-sm);
}

/* The plan to reach stands out: an accent tile, the current one stays grey */
.plan-compare__required :deep(.ez-info-element-boxed) {
   --ez-info-element-boxed-surface: var(--color-surface-accent);
   --ez-info-element-boxed-border: color-mix(in srgb, var(--color-accent) 25%, transparent);
   --ez-info-element-boxed-label: var(--color-accent);
}

.upgrade-link {
   margin-right: auto;
   color: var(--color-accent);
   text-decoration: underline;
   text-underline-offset: 2px;
}
</style>

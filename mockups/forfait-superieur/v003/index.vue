<template>
   <ez-page>
      <ez-page-header
         :title="$gettext('Fonctionnalités et forfaits')"
         :breadcrumbs="[$gettext('Accueil'), $gettext('Démo'), $gettext('Forfait supérieur')]"
      />
      <ez-page-content>
         <ez-layout>
            <ez-layout-col :span="{ xs: 12, md: 4 }" first-below-md>
               <ez-card :title="$gettext('Forfait actuel du user')">
                  <ez-field
                     v-model="theData.currentPlan"
                     type="select"
                     :label="$gettext('Forfait')"
                     :options="PLAN_OPTIONS"
                     :hint="$gettext('État local: aucun appel API.')"
                  />
               </ez-card>
            </ez-layout-col>
            <ez-layout-col :span="{ xs: 12, md: 8 }">
               <ez-card
                  :title="$gettext('Fonctionnalités')"
                  :subtitle="$gettext('Chaque bouton porte la directive avec ses forfaits.')"
               >
                  <ul class="features || m-0 p-0 list-none">
                     <li v-for="feature in theData.features" :key="feature.id" class="features__item || flex items-center gap-4 py-3">
                        <div class="flex-1 min-w-0">
                           <div class="flex flex-wrap items-center gap-2">
                              <span class="font-semibold text-foreground">{{ feature.label }}</span>
                              <ez-badge v-if="hasPlanAccess(theData.currentPlan, feature.plans)" tone="success" :label="$gettext('Activée')" />
                              <ez-badge v-else tone="action" outline>
                                 <ez-icon name="shieldLock" :size="14" />
                                 {{ displayedPlanLabel(feature.plans) ?? $gettext('Forfait supérieur') }}
                              </ez-badge>
                           </div>
                           <p class="m-0 text-sm text-foreground-muted">{{ feature.description }}</p>
                           <p class="m-0 text-xs text-foreground-subtle">
                              {{ $gettext('Forfaits: %{plans}', { plans: planNames(feature.plans) }) }}
                           </p>
                        </div>
                        <PlanUpgradePopover
                           :feature="feature"
                           :model-value="theUI.openPopoverId === feature.id"
                           @update:model-value="(isNowOpen) => theUI.openPopoverId = isNowOpen ? feature.id : null"
                           @simulate="showToast"
                        >
                           <ez-btn :label="feature.label" @click="onFeatureClick(feature)" />
                        </PlanUpgradePopover>
                     </li>
                  </ul>
               </ez-card>
            </ez-layout-col>
         </ez-layout>
      </ez-page-content>
   </ez-page>

   <EzToast v-model="theUI.isToastVisible" icon="success" :text="theUI.toastText" />
</template>

<script setup lang="ts">
import { nextTick, reactive } from 'vue'
import { gettext, useScenario } from '@ez'
import { scenarios, type IDemoFeature } from './mocks'
import { displayedPlanLabel, hasPlanAccess, PLAN_LABELS, PLAN_OPTIONS, requiredPlans, type TPlanRequirement } from './plans'
import PlanUpgradePopover from './components/PlanUpgradePopover.vue'
import EzToast from './components/EzToast.vue'

const theData = useScenario(scenarios)
const theUI = reactive({
   /** The feature whose upgrade popover is open: one at a time */
   openPopoverId: null as string | null,
   isToastVisible: false,
   toastText: '',
})

function planNames(requirement: TPlanRequirement): string {
   return requiredPlans(requirement).map((plan) => PLAN_LABELS[plan] ?? gettext('Inconnu (%{plan})', { plan })).join(', ')
}

/** What v-system-configuration-type does: run the action, or block it and explain beside the button */
async function onFeatureClick(feature: IDemoFeature) {
   if (hasPlanAccess(theData.value.currentPlan, feature.plans)) {
      await showToast(gettext('Action exécutée'))
      return
   }
   theUI.openPopoverId = theUI.openPopoverId === feature.id ? null : feature.id
}

/** Simulated: a toast stands for the action, or for production's navigation */
async function showToast(text: string) {
   theUI.isToastVisible = false
   await nextTick()
   theUI.toastText = text
   theUI.isToastVisible = true
}
</script>

<style scoped>
.features__item + .features__item {
   border-top: 1px solid var(--color-border);
}
</style>

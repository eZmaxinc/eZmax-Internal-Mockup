<template>
   <EzDialog v-model="isOpen" :title="headline" width="min(580px, 90vw)" headless flush>
      <section class="upgrade-hero || flex flex-col items-start gap-3">
         <ez-badge tone="action" outline class="upgrade-hero__plan" :label="planBadge" />
         <h2 class="upgrade-hero__headline || m-0 font-bold text-foreground">{{ headline }}</h2>
         <p class="m-0 text-lg text-foreground-muted">{{ description }}</p>
      </section>

      <ul v-if="feature?.pitch" class="upgrade-benefits || m-0 list-none flex flex-col gap-4">
         <li v-for="benefit in feature.pitch.benefits" :key="benefit" class="flex items-center gap-3">
            <span class="upgrade-benefits__check"><ez-icon name="check" :size="16" /></span>
            <span class="text-foreground">{{ benefit }}</span>
         </li>
      </ul>

      <template #actions>
         <a href="#" class="upgrade-link" @click.prevent="emit('simulate', $gettext('Ouverture de la comparaison des forfaits'))">
            {{ $gettext('Comparer les forfaits') }}
         </a>
         <ez-btn :label="$gettext('Plus tard')" @click="onClose" />
         <ez-btn variant="primary" :label="ctaLabel" @click="onUpgrade" />
      </template>
   </EzDialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { gettext } from '@ez'
import { displayedPlanLabel } from '../plans'
import type { IDemoFeature } from '../mocks'
import EzDialog from './EzDialog.vue'

const props = defineProps<{
   /** The blocked feature: its plans (the directive's value) and its pitch */
   feature: IDemoFeature | null
}>()

const emit = defineEmits<{
   /** A navigation production would do (subscription page, plan comparison), simulated by the page */
   simulate: [message: string]
}>()

const isOpen = defineModel<boolean>({ required: true })

const thePlanLabel = computed(() => (props.feature ? displayedPlanLabel(props.feature.plans) : null))
const planBadge = computed(() => thePlanLabel.value
   ? gettext('Inclus dans %{plan}', { plan: thePlanLabel.value })
   : gettext('Forfait supérieur requis'))
const headline = computed(() => props.feature?.pitch?.headline
   ?? (thePlanLabel.value ? gettext('Forfait %{plan}', { plan: thePlanLabel.value }) : gettext('Forfait supérieur requis')))
const description = computed(() => {
   if (props.feature?.pitch) return props.feature.pitch.description
   return thePlanLabel.value
      ? gettext('Cette fonctionnalité est disponible à partir du forfait %{plan}.', { plan: thePlanLabel.value })
      : gettext('Cette fonctionnalité est disponible sur un forfait supérieur au vôtre.')
})
const ctaLabel = computed(() => thePlanLabel.value
   ? gettext('Passer à %{plan}', { plan: thePlanLabel.value })
   : gettext('Voir les forfaits'))

function onClose() {
   isOpen.value = false
}

function onUpgrade() {
   isOpen.value = false
   emit('simulate', gettext('Ouverture de la page d’abonnement'))
}
</script>

<style scoped>
.upgrade-hero {
   padding: var(--space-inset-xl) var(--space-inset-xl) var(--space-inset-lg);
   background: var(--color-surface-accent);
}

.upgrade-hero__plan {
   background: var(--color-surface);
}

.upgrade-hero__headline {
   padding-right: var(--space-inset-lg);
   font-size: var(--text-2xl);
   line-height: 1.25;
}

.upgrade-benefits {
   padding: var(--space-inset-lg) var(--space-inset-xl);
}

.upgrade-benefits__check {
   display: inline-grid;
   place-items: center;
   flex-shrink: 0;
   width: var(--size-control-sm);
   height: var(--size-control-sm);
   border-radius: var(--radius-full);
   background: var(--color-accent);
   color: var(--color-accent-foreground);
}

.upgrade-link {
   margin-right: auto;
   color: var(--color-accent);
   text-decoration: underline;
   text-underline-offset: 2px;
}
</style>

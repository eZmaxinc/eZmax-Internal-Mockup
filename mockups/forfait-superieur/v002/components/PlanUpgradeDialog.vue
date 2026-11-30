<template>
   <EzDialog v-model="isOpen" :title="headline" width="min(720px, 90vw)" headless flush>
      <div class="upgrade" :class="{ 'upgrade--with-preview': preview }">
         <aside v-if="preview" class="upgrade__preview || flex flex-col justify-center gap-3">
            <span class="upgrade__eyebrow || text-xs font-semibold text-foreground-muted">{{ preview.title }}</span>
            <ul class="preview-list || m-0 list-none flex flex-col gap-3">
               <li v-for="row in preview.rows" :key="row.initials" class="flex items-center gap-3">
                  <span class="preview-list__avatar">{{ row.initials }}</span>
                  <span class="preview-list__bar || flex-1 h-2" />
                  <ez-badge :tone="row.tone" :label="row.label" />
               </li>
            </ul>
            <span class="text-sm text-foreground-muted">{{ preview.caption }}</span>
         </aside>

         <section class="upgrade__pitch || flex flex-col gap-3">
            <span class="text-sm font-semibold text-accent">{{ planLine }}</span>
            <h2 class="upgrade__headline || m-0 font-bold text-foreground">{{ headline }}</h2>
            <p class="m-0 text-lg text-foreground-muted">{{ description }}</p>
            <div class="flex flex-col gap-2 pt-3">
               <ez-btn variant="primary" pill block :label="$gettext('Voir les forfaits')" @click="onSimulate($gettext('Ouverture de la page d’abonnement'))" />
               <ez-btn pill block :label="$gettext('Parler à notre équipe')" @click="onSimulate($gettext('Ouverture du formulaire de contact'))" />
            </div>
            <p class="m-0 text-sm text-center text-foreground-muted">
               {{ $gettext('Pas administrateur?') }}
               <a href="#" class="upgrade__link" @click.prevent="onSimulate($gettext('Votre administrateur a été prévenu'))">
                  {{ $gettext('Prévenir mon admin') }}
               </a>
            </p>
         </section>
      </div>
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
   /** A navigation production would do (subscription page, contact, notify the admin), simulated by the page */
   simulate: [message: string]
}>()

const isOpen = defineModel<boolean>({ required: true })

const thePlanLabel = computed(() => (props.feature ? displayedPlanLabel(props.feature.plans) : null))
const preview = computed(() => props.feature?.pitch?.preview ?? null)
const planLine = computed(() => thePlanLabel.value
   ? gettext('Forfait %{plan}', { plan: thePlanLabel.value })
   : gettext('Forfait supérieur requis'))
const headline = computed(() => props.feature?.pitch?.headline ?? planLine.value)
const description = computed(() => {
   if (props.feature?.pitch) return props.feature.pitch.description
   return thePlanLabel.value
      ? gettext('Cette fonctionnalité est disponible à partir du forfait %{plan}.', { plan: thePlanLabel.value })
      : gettext('Cette fonctionnalité est disponible sur un forfait supérieur au vôtre.')
})

function onSimulate(message: string) {
   isOpen.value = false
   emit('simulate', message)
}
</script>

<style scoped>
@reference "../../../../blueprint/tokens/ez-tokens.css";

.upgrade {
   display: grid;
}

.upgrade--with-preview {
   grid-template-columns: 1fr 1fr;
}

.upgrade__preview {
   padding: var(--space-inset-xl);
   background: var(--color-surface-accent);
}

.upgrade__eyebrow {
   letter-spacing: 0.06em;
   text-transform: uppercase;
}

.upgrade__pitch {
   padding: var(--space-inset-xl);
   padding-top: calc(var(--space-inset-xl) + var(--space-inset-md));
}

.upgrade__headline {
   font-size: var(--text-2xl);
   line-height: 1.25;
}

.upgrade__link {
   color: var(--color-accent);
   text-decoration: underline;
   text-underline-offset: 2px;
}

.preview-list {
   padding: var(--space-inset-md);
   border: 1px solid var(--color-border);
   border-radius: var(--radius-lg);
   background: var(--color-surface);
   box-shadow: var(--shadow-card);
}

.preview-list__avatar {
   display: inline-grid;
   place-items: center;
   flex-shrink: 0;
   width: var(--size-control-sm);
   height: var(--size-control-sm);
   border-radius: var(--radius-full);
   background: var(--color-surface-accent);
   color: var(--color-accent);
   font-size: var(--text-xs);
   font-weight: 600;
}

.preview-list__bar {
   border-radius: var(--radius-full);
   background: var(--color-border-muted);
}

/* Phone: the pitch first, the preview under it */
@media (width < theme(--breakpoint-sm)) {
   .upgrade--with-preview {
      grid-template-columns: 1fr;
   }

   .upgrade__preview {
      order: 1;
   }
}
</style>

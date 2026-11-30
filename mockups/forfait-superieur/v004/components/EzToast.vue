<!-- @proposal primitive: no ez- component confirms an action briefly without blocking the page (production's Notify) -->
<template>
   <teleport to="body">
      <transition name="ez-toast">
         <component :is="as" v-if="isOpen" class="ez-toast" role="status" aria-live="polite">
            <ez-icon v-if="icon" :name="icon" />
            <span>{{ text }}</span>
         </component>
      </transition>
   </teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import type { IconName } from '@ez'

const props = withDefaults(defineProps<{
   /** The message, short: what just happened */
   text: string
   icon?: IconName
   /** Milliseconds before it closes by itself */
   timeout?: number
   /** Renders as another element */
   as?: string
}>(), {
   icon: undefined,
   timeout: 2500,
   as: 'div',
})

/** Visibility: v-model; set it again to restart the delay */
const isOpen = defineModel<boolean>({ required: true })

let theTimer: ReturnType<typeof setTimeout> | undefined

watch(isOpen, (isNowOpen) => {
   clearTimeout(theTimer)
   if (isNowOpen) theTimer = setTimeout(() => { isOpen.value = false }, props.timeout)
}, { immediate: true })

onBeforeUnmount(() => clearTimeout(theTimer))
</script>

<style scoped>
.ez-toast {
   --ez-toast-background: var(--color-foreground);
   --ez-toast-color: var(--color-background);
   --ez-toast-radius: var(--radius-md);
   --ez-toast-shadow: var(--shadow-overlay);
   --ez-toast-padding: var(--space-inset-sm) var(--space-inset-md);
   --ez-toast-offset: var(--space-inset-lg);

   position: fixed;
   left: 50%;
   bottom: var(--ez-toast-offset);
   z-index: 200;
   display: flex;
   align-items: center;
   gap: var(--space-gap-sm);
   padding: var(--ez-toast-padding);
   border-radius: var(--ez-toast-radius);
   background: var(--ez-toast-background);
   color: var(--ez-toast-color);
   box-shadow: var(--ez-toast-shadow);
   font-size: var(--text-sm);
   transform: translateX(-50%);
}

.ez-toast-enter-active {
   transition: opacity 150ms ease-out, transform 150ms ease-out;
}

.ez-toast-leave-active {
   transition: opacity 100ms;
}

.ez-toast-enter-from,
.ez-toast-leave-to {
   opacity: 0;
   transform: translate(-50%, 4px);
}

@media (prefers-reduced-motion: reduce) {
   .ez-toast-enter-active,
   .ez-toast-leave-active {
      transition: none;
   }
}
</style>

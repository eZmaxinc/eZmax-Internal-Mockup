<!-- @proposal primitive: no ez- component shows a small panel anchored to the element that opened it, without blocking the page (click outside or Escape closes it) -->
<template>
   <component :is="as" ref="theRootRef" class="ez-popover">
      <slot />
      <transition name="ez-popover">
         <div
            v-if="isOpen"
            class="ez-popover__panel"
            :class="`ez-popover__panel--${align}`"
            role="dialog"
            :aria-label="label"
         >
            <slot name="content" />
         </div>
      </transition>
   </component>
</template>

<script setup lang="ts">
import { onBeforeUnmount, useTemplateRef, watch } from 'vue'

withDefaults(defineProps<{
   /** Names the panel for assistive tech */
   label?: string
   /** Which edge of the trigger the panel lines up with */
   align?: 'start' | 'end'
   /** Renders as another element */
   as?: string
}>(), {
   label: undefined,
   align: 'end',
   as: 'span',
})

/** Visibility: v-model */
const isOpen = defineModel<boolean>({ required: true })

const theRootRef = useTemplateRef<HTMLElement>('theRootRef')

function onDocumentMousedown(event: MouseEvent) {
   if (!theRootRef.value?.contains(event.target as Node)) isOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
   if (event.key === 'Escape') isOpen.value = false
}

function removeListeners() {
   document.removeEventListener('mousedown', onDocumentMousedown)
   document.removeEventListener('keydown', onKeydown)
}

watch(isOpen, (isNowOpen) => {
   if (isNowOpen) {
      document.addEventListener('mousedown', onDocumentMousedown)
      document.addEventListener('keydown', onKeydown)
   }
   else removeListeners()
})

onBeforeUnmount(removeListeners)
</script>

<style scoped>
.ez-popover {
   --ez-popover-width: 22rem;
   --ez-popover-padding: var(--space-inset-lg);
   --ez-popover-offset: var(--space-gap-md);
   --ez-popover-arrow: 0.625rem;
   --ez-popover-surface: var(--color-surface);
   --ez-popover-border: var(--color-border);
   --ez-popover-radius: var(--radius-xl);
   --ez-popover-shadow: var(--shadow-overlay);

   position: relative;
   display: inline-flex;
}

.ez-popover__panel {
   position: absolute;
   top: calc(100% + var(--ez-popover-offset));
   z-index: 50;
   width: var(--ez-popover-width);
   max-width: calc(100vw - 2 * var(--space-inset-md));
   padding: var(--ez-popover-padding);
   border: 1px solid var(--ez-popover-border);
   border-radius: var(--ez-popover-radius);
   background: var(--ez-popover-surface);
   box-shadow: var(--ez-popover-shadow);
   text-align: left;
}

/* The arrow: a square turned 45°, on the side of the trigger */
.ez-popover__panel::before {
   content: '';
   position: absolute;
   top: calc(var(--ez-popover-arrow) / -2 - 1px);
   width: var(--ez-popover-arrow);
   height: var(--ez-popover-arrow);
   border-top: 1px solid var(--ez-popover-border);
   border-left: 1px solid var(--ez-popover-border);
   background: var(--ez-popover-surface);
   transform: rotate(45deg);
}

.ez-popover__panel--end {
   right: 0;
}

.ez-popover__panel--end::before {
   right: var(--space-inset-lg);
}

.ez-popover__panel--start {
   left: 0;
}

.ez-popover__panel--start::before {
   left: var(--space-inset-lg);
}

.ez-popover-enter-active {
   transition: opacity 120ms ease-out, transform 120ms ease-out;
}

.ez-popover-leave-active {
   transition: opacity 80ms;
}

.ez-popover-enter-from,
.ez-popover-leave-to {
   opacity: 0;
   transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
   .ez-popover-enter-active,
   .ez-popover-leave-active {
      transition: none;
   }
}
</style>

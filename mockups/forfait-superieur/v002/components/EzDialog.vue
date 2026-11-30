<template>
   <teleport to="body">
      <transition name="ez-dialog">
         <div v-if="isOpen" class="ez-dialog" @mousedown.self="onBackdrop">
            <div
               class="ez-dialog__panel"
               :class="{ 'ez-dialog__panel--headless': headless, 'ez-dialog__panel--flush': flush }"
               role="dialog"
               aria-modal="true"
               :aria-label="title"
               :style="{ '--ez-dialog-width': width }"
            >
               <header v-if="!headless" class="ez-dialog__header">
                  <h2 class="ez-dialog__title">{{ title }}</h2>
                  <ez-btn variant="flat" size="sm" icon="close" :aria-label="$gettext('Fermer')" @click="onClose" />
               </header>
               <ez-btn
                  v-else
                  class="ez-dialog__close"
                  variant="flat"
                  size="sm"
                  icon="close"
                  :aria-label="$gettext('Fermer')"
                  @click="onClose"
               />
               <div class="ez-dialog__body">
                  <slot />
               </div>
               <footer v-if="$slots.actions" class="ez-dialog__footer">
                  <slot name="actions" />
               </footer>
            </div>
         </div>
      </transition>
   </teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'

const props = withDefaults(defineProps<{
   title: string
   width?: string
   /** Click outside / Escape do not close */
   persistent?: boolean
   /** No header band: the content draws its own top (a hero, a preview); the title only names the dialog for assistive tech, the close button floats */
   headless?: boolean
   /** No body padding: the content reaches the edges (tinted bands, split panels) */
   flush?: boolean
}>(), {
   width: 'var(--dialog-width)',
})

/** Visibility, like the app's dialogs: v-model */
const isOpen = defineModel<boolean>({ required: true })

function onClose() {
   isOpen.value = false
}

function onBackdrop() {
   if (!props.persistent) onClose()
}

function onKeydown(event: KeyboardEvent) {
   if (event.key === 'Escape' && !props.persistent) onClose()
}

watch(isOpen, (isNowOpen) => {
   if (isNowOpen) document.addEventListener('keydown', onKeydown)
   else document.removeEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
@reference "../../../../blueprint/tokens/ez-tokens.css";

.ez-dialog {
   /* Variables first: what the dialog's look depends on, read below */
   --ez-dialog-overlay: var(--color-overlay);
   --ez-dialog-margin: var(--space-inset-md);
   --ez-dialog-top: clamp(2.5rem, 8vh, 4.5rem);
   --ez-dialog-padding: var(--card-padding, var(--space-inset-lg));
   --ez-dialog-surface: var(--color-surface);
   --ez-dialog-radius: var(--radius-xl);
   --ez-dialog-band-background: var(--color-background);
   --ez-dialog-band-border: var(--color-border);
   --ez-dialog-title-color: var(--color-foreground);
   --ez-dialog-shadow: var(--shadow-overlay);
   --ez-dialog-enter-offset: 8px;

   position: fixed;
   inset: 0;
   z-index: 100;
   display: grid;
   /* One column as wide as the screen: without it, the column takes the panel's width and max-width: 100% never applies */
   grid-template-columns: minmax(0, 1fr);
   align-items: start;
   justify-items: center;
   padding: var(--ez-dialog-top) var(--ez-dialog-margin) var(--ez-dialog-margin);
   background: var(--ez-dialog-overlay);
}

@media (width < theme(--breakpoint-sm)) {
   .ez-dialog {
      --ez-dialog-padding: var(--card-padding, var(--space-inset-md));
   }
}

.ez-dialog__panel {
   display: flex;
   flex-direction: column;
   width: var(--ez-dialog-width);
   max-width: 100%;
   max-height: calc(100vh - var(--ez-dialog-top) - var(--ez-dialog-margin));
   border-radius: var(--ez-dialog-radius);
   background: var(--ez-dialog-surface);
   box-shadow: var(--ez-dialog-shadow);
   overflow: hidden;
}

/* Header and footer on a grey band, set apart from the body by a line: production's dialogs */
.ez-dialog__header {
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: var(--space-inset-sm);
   padding: var(--space-inset-sm) var(--space-inset-sm) var(--space-inset-sm) var(--ez-dialog-padding);
   border-bottom: 1px solid var(--ez-dialog-band-border);
   background: var(--ez-dialog-band-background);
}

.ez-dialog__title {
   margin: 0;
   color: var(--ez-dialog-title-color);
   font-size: var(--text-lg);
   font-weight: 500;
}

.ez-dialog__body {
   padding: var(--ez-dialog-padding);
   overflow-y: auto;
}

.ez-dialog__panel--headless {
   position: relative;
}

.ez-dialog__close {
   position: absolute;
   top: var(--space-inset-sm);
   right: var(--space-inset-sm);
   z-index: 1;
}

.ez-dialog__panel--flush .ez-dialog__body {
   padding: 0;
}

.ez-dialog__footer {
   display: flex;
   justify-content: flex-end;
   gap: var(--space-gap-sm);
   padding: var(--space-inset-md) var(--ez-dialog-padding);
   border-top: 1px solid var(--ez-dialog-band-border);
   background: var(--ez-dialog-band-background);
}

.ez-dialog__footer :deep(.ez-btn.ez-btn) {
   --ez-btn-radius: var(--radius-full);
}

.ez-dialog__footer :deep(.ez-btn.ez-btn:not(.ez-btn--icon-only)) {
   --ez-btn-padding-x: var(--space-inset-lg);
   text-transform: uppercase;
}

/* After the panel's own rules, so they win. Phone and tablet: a sheet that rises from the bottom, as wide as the screen */
@media (width < theme(--breakpoint-md)) {
   .ez-dialog {
      --ez-dialog-top: var(--space-inset-xl);
      --ez-dialog-enter-offset: 100%;

      align-items: end;
      padding: var(--ez-dialog-top) 0 0;
   }

   .ez-dialog__panel {
      width: 100%;
      max-height: calc(100vh - var(--ez-dialog-top));
      border-radius: var(--ez-dialog-radius) var(--ez-dialog-radius) 0 0;
      padding-bottom: env(safe-area-inset-bottom);
   }
}

.ez-dialog-enter-active,
.ez-dialog-leave-active {
   transition: opacity 180ms;

   .ez-dialog__panel {
      transition: transform 180ms ease-out;
   }
}

.ez-dialog-enter-from,
.ez-dialog-leave-to {
   opacity: 0;

   .ez-dialog__panel {
      transform: translateY(var(--ez-dialog-enter-offset));
   }
}
</style>

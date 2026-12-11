<template>
   <teleport to="body" :disabled="inline">
      <transition name="ez-dialog">
         <div v-if="isOpen" class="ez-dialog" :class="{ 'ez-dialog--inline': inline }" @mousedown.self="onBackdrop">
            <div
               class="ez-dialog__panel"
               :role="inline ? undefined : 'dialog'"
               :aria-modal="inline ? undefined : 'true'"
               :aria-label="title"
               :style="{ '--ez-dialog-width': width }"
            >
               <header class="ez-dialog__header">
                  <h2 class="ez-dialog__title">{{ title }}</h2>
                  <ez-btn variant="flat" size="sm" icon="close" :aria-label="$gettext('Fermer')" @click="onClose" />
               </header>
               <div class="ez-dialog__body">
                  <slot />
               </div>
               <!-- A note on what the actions will do (an expiry date, a consequence): on the white, just above them, out of the scroll -->
               <p v-if="$slots.note" class="ez-dialog__note">
                  <slot name="note" />
               </p>

               <!-- Actions given as data: the dialog lays them out; CSS alone changes the layout when its footer is narrow -->
               <footer
                  v-if="actions.length"
                  class="ez-dialog__footer"
                  :class="[`ez-dialog__footer--${theOverflow}`, `ez-dialog__footer--${theButtonCount}-buttons`]"
               >
                  <div class="ez-dialog__actions">
                        <!-- « … »: the secondaries when there are two or more, or the one secondary of a narrow « menu » footer -->
                        <EzBtnDropdown
                           v-if="theSecondaries.length > 1 || (theOverflow === 'menu' && theSecondaries.length === 1)"
                           :class="theMoreClass"
                           icon="more"
                           outline
                           :menu-label="$gettext('Plus d\'actions')"
                        >
                           <ez-menu-action-item
                              v-for="action in theSecondaries"
                              :key="action.key"
                              :label="action.label"
                              :icon="action.icon"
                              :danger="action.danger"
                              :disabled="action.disabled"
                              @click="onAction(action)"
                           />
                        </EzBtnDropdown>
                        <!-- Stacked, the same menu as a labelled button, as wide as the others -->
                        <EzBtnDropdown
                           v-if="theOverflow === 'stack' && theSecondaries.length > 1"
                           class="ez-dialog__narrow-only"
                           :label="$gettext('Plus d\'actions')"
                           outline
                        >
                           <ez-menu-action-item
                              v-for="action in theSecondaries"
                              :key="action.key"
                              :label="action.label"
                              :icon="action.icon"
                              :danger="action.danger"
                              :disabled="action.disabled"
                              @click="onAction(action)"
                           />
                        </EzBtnDropdown>

                        <template v-for="action in theRowActions" :key="action.key">
                           <!-- The primary with its alternatives: one split button, as in the page headers -->
                           <EzBtnDropdown
                              v-if="action === thePrimary && theAlternatives.length"
                              class="ez-dialog__primary"
                              split
                              align="right"
                              v-bind="buttonProps(action)"
                              :menu-label="$gettext('Autres façons de faire')"
                              @click="onAction(action)"
                           >
                              <ez-menu-action-item
                                 v-for="alternative in theAlternatives"
                                 :key="alternative.key"
                                 :label="alternative.label"
                                 :icon="alternative.icon"
                                 :disabled="alternative.disabled"
                                 @click="onAction(alternative)"
                              />
                           </EzBtnDropdown>
                           <ez-btn
                              v-else
                              :class="{
                                 'ez-dialog__primary': action === thePrimary,
                                 'ez-dialog__wide-only': theOverflow === 'menu' && action !== thePrimary && action !== theCancel,
                              }"
                              v-bind="buttonProps(action)"
                              @click="onAction(action)"
                           />
                        </template>
                  </div>
               </footer>
               <footer v-else-if="$slots.actions" class="ez-dialog__footer">
                  <div class="ez-dialog__actions">
                     <slot name="actions" />
                  </div>
               </footer>
            </div>
         </div>
      </transition>
   </teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from 'vue'
import type { IconName } from '@ez'
import EzBtnDropdown from './EzBtnDropdown.vue'

export interface EzDialogAction {
   key: string
   /** Three words at most (verb + noun): the narrow footer counts on it, no label is shortened for it */
   label: string
   icon?: IconName
   /**
    * primary: the one action the dialog is for · alternative: another way to do it (schedule it, send a test),
    * in the primary's split menu · cancel: closes without doing anything · secondary: anything else, in a « … » menu when there are two or more
    */
   role?: 'primary' | 'alternative' | 'secondary' | 'cancel'
   danger?: boolean
   disabled?: boolean
   loading?: boolean
}

const props = withDefaults(defineProps<{
   title: string
   width?: string
   /** Click outside / Escape do not close */
   persistent?: boolean
   /** The footer's actions, laid out by the dialog (the #actions slot stays for the old dialogs) */
   actions?: EzDialogAction[]
   /** When the footer is narrow (a third of the sm breakpoint per button: 400 px for two, 600 px for three): stack the actions (primary at the bottom, under the thumb), keep cancel and the primary with a « … » menu, or do nothing (production today) */
   overflow?: 'stack' | 'menu' | 'none'
   /** Drawn in place, without the veil: to show a dialog in a page or a gallery */
   inline?: boolean
}>(), {
   width: 'var(--dialog-width)',
   actions: () => [],
   overflow: 'stack',
})

const emit = defineEmits<{ action: [key: string] }>()

/** Visibility, like the app's dialogs: v-model */
const isOpen = defineModel<boolean>({ required: true })

const thePrimary = computed(() => props.actions.find((action) => action.role === 'primary'))
const theCancel = computed(() => props.actions.find((action) => action.role === 'cancel'))
const theAlternatives = computed(() => thePrimary.value ? props.actions.filter((action) => action.role === 'alternative') : [])
const theSecondaries = computed(() => props.actions.filter((action) => !action.role || action.role === 'secondary'))

/** Three buttons at most, in this order: cancel, the one secondary (two or more go in « … »), the primary on the right, or at the bottom when stacked */
const theRowActions = computed(() => {
   const secondaries = theSecondaries.value.length === 1 ? theSecondaries.value : []
   return [theCancel.value, ...secondaries, thePrimary.value].filter((action) => action !== undefined)
})

/** The buttons on one line, « … » included: the narrow threshold grows with them */
const theButtonCount = computed(() => theRowActions.value.length + (theSecondaries.value.length > 1 ? 1 : 0))

/** A single button has nothing to stack or hide: it stays on the right at its own size, at any width */
const theOverflow = computed(() => theButtonCount.value > 1 ? props.overflow : 'none')

/** « … » with two or more secondaries: always, but stacked it becomes the labelled button. With one: only in a narrow « menu » footer */
const theMoreClass = computed(() => {
   if (theSecondaries.value.length === 1) return 'ez-dialog__narrow-only'
   return theOverflow.value === 'stack' ? 'ez-dialog__wide-only' : ''
})

function buttonProps(action: EzDialogAction) {
   const variant = action.danger ? 'danger' : action.role === 'cancel' ? 'secondary' : 'primary'
   return {
      label: action.label,
      icon: action.icon,
      variant,
      // Only one filled button per zone: the other actions are outlined
      outline: action.role !== 'primary' && action.role !== 'cancel',
      disabled: action.disabled,
      loading: action.loading,
   } as const
}

function onClose() {
   isOpen.value = false
}

function onAction(action: EzDialogAction) {
   emit('action', action.key)
   if (action.role === 'cancel') onClose()
}

function onBackdrop() {
   if (!props.persistent && !props.inline) onClose()
}

function onKeydown(event: KeyboardEvent) {
   if (event.key === 'Escape' && !props.persistent) onClose()
}

watch(isOpen, (isNowOpen) => {
   if (props.inline) return
   if (isNowOpen) document.addEventListener('keydown', onKeydown)
   else document.removeEventListener('keydown', onKeydown)
}, { immediate: true })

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
   --ez-dialog-band-border: var(--color-border-muted);
   --ez-dialog-title-color: var(--color-foreground);
   --ez-dialog-note-color: var(--color-foreground-muted);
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

/* In place: no veil, no position, the panel only */
.ez-dialog--inline {
   --ez-dialog-shadow: var(--shadow-card);

   position: static;
   z-index: auto;
   justify-items: start;
   padding: 0;
   background: none;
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

/* The close cross: a round button, its hover a disc */
.ez-dialog__header :deep(.ez-btn.ez-btn) {
   --ez-btn-radius: var(--radius-full);
}

.ez-dialog__title {
   margin: 0;
   text-wrap: balance;
   color: var(--ez-dialog-title-color);
   font-size: var(--text-lg);
   font-weight: 500;
}

.ez-dialog__body {
   padding: var(--ez-dialog-padding);
   overflow-y: auto;
}

/* Under the body, on the same white: the body's padding above, a smaller one under it */
.ez-dialog__note {
   margin: 0;
   padding: 0 var(--ez-dialog-padding) var(--space-inset-md);
   color: var(--ez-dialog-note-color);
   font-size: var(--text-sm);
}

.ez-dialog__body:has(+ .ez-dialog__note) {
   padding-bottom: var(--space-inset-md);
}

/* The footer is a container: its layout follows its own width, whatever the screen */
.ez-dialog__footer {
   container-type: inline-size;
   padding: var(--space-inset-md) var(--ez-dialog-padding);
   border-top: 1px solid var(--ez-dialog-band-border);
   background: var(--ez-dialog-band-background);
}

/* Each button needs about a third of sm (a label of three words at most, uppercase): the threshold follows their number */
.ez-dialog__footer--2-buttons {
   container-name: ez-dialog-footer-2;
}

.ez-dialog__footer--3-buttons {
   container-name: ez-dialog-footer-3;
}

/* Last resort, a label longer than the rule: the buttons wrap rather than leave the panel */
.ez-dialog__actions {
   display: flex;
   flex-wrap: wrap;
   align-items: center;
   justify-content: flex-end;
   gap: var(--space-gap-sm);
}

.ez-dialog__narrow-only {
   display: none;
}

/* Production today: one line whatever happens, the buttons run out of the panel */
.ez-dialog__footer--none .ez-dialog__actions {
   flex-wrap: nowrap;
}

.ez-dialog__footer :deep(.ez-btn.ez-btn) {
   --ez-btn-radius: var(--radius-full);
}

.ez-dialog__footer :deep(.ez-btn.ez-btn:not(.ez-btn--icon-only)) {
   --ez-btn-padding-x: var(--space-inset-lg);
   text-transform: uppercase;
}

/* Narrow footer (a phone, or a narrow dialog): two buttons under 400 px, three under 600 px. One button is never narrow.
   Two blocks with the same rules: a list of conditions in one @container (« a (…), b (…) ») is not read by every browser */
@container ez-dialog-footer-2 (width < calc(theme(--breakpoint-sm) * 2 / 3)) {
   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__wide-only {
      display: none;
   }

   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__narrow-only {
      display: flex;
   }

   /* As wide as the footer: left to its content, a row of buttons would run out on the left */
   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__actions {
      width: 100%;
   }

   /* Stack: as wide as the footer, one under the other, the primary at the bottom under the thumb */
   .ez-dialog__footer--stack .ez-dialog__actions {
      flex-direction: column;
      align-items: stretch;
   }

   .ez-dialog__footer--stack .ez-dialog__actions > .ez-btn-dropdown {
      display: flex;
   }

   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn-dropdown__main),
   .ez-dialog__footer--stack .ez-dialog__actions > .ez-btn-dropdown:not(.ez-btn-dropdown--split) :deep(.ez-btn) {
      flex: 1 1 0;
      min-width: 0;
   }

   /* A label still too long wraps under itself, centered with its icon */
   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn.ez-btn) {
      height: auto;
      min-height: var(--ez-btn-height);
      padding-block: var(--space-gap-sm);
      white-space: normal;
      line-height: 1.25;
   }

   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn__label) {
      min-width: 0;
      text-align: center;
      text-wrap: balance;
   }

   /* Menu: one line, « … », cancel, then the primary takes the rest, its label ending in « … » rather than overflow */
   .ez-dialog__footer--menu .ez-dialog__actions {
      flex-wrap: nowrap;
   }

   .ez-dialog__footer--menu .ez-dialog__primary,
   .ez-dialog__footer--menu .ez-dialog__actions :deep(.ez-btn-dropdown__main) {
      flex: 1 1 0;
      min-width: 0;
   }

   .ez-dialog__footer--menu .ez-dialog__primary :deep(.ez-btn__label) {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
   }
}

@container ez-dialog-footer-3 (width < theme(--breakpoint-sm)) {
   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__wide-only {
      display: none;
   }

   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__narrow-only {
      display: flex;
   }

   /* As wide as the footer: left to its content, a row of buttons would run out on the left */
   .ez-dialog__footer:not(.ez-dialog__footer--none) .ez-dialog__actions {
      width: 100%;
   }

   /* Stack: as wide as the footer, one under the other, the primary at the bottom under the thumb */
   .ez-dialog__footer--stack .ez-dialog__actions {
      flex-direction: column;
      align-items: stretch;
   }

   .ez-dialog__footer--stack .ez-dialog__actions > .ez-btn-dropdown {
      display: flex;
   }

   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn-dropdown__main),
   .ez-dialog__footer--stack .ez-dialog__actions > .ez-btn-dropdown:not(.ez-btn-dropdown--split) :deep(.ez-btn) {
      flex: 1 1 0;
      min-width: 0;
   }

   /* A label still too long wraps under itself, centered with its icon */
   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn.ez-btn) {
      height: auto;
      min-height: var(--ez-btn-height);
      padding-block: var(--space-gap-sm);
      white-space: normal;
      line-height: 1.25;
   }

   .ez-dialog__footer--stack .ez-dialog__actions :deep(.ez-btn__label) {
      min-width: 0;
      text-align: center;
      text-wrap: balance;
   }

   /* Menu: one line, « … », cancel, then the primary takes the rest, its label ending in « … » rather than overflow */
   .ez-dialog__footer--menu .ez-dialog__actions {
      flex-wrap: nowrap;
   }

   .ez-dialog__footer--menu .ez-dialog__primary,
   .ez-dialog__footer--menu .ez-dialog__actions :deep(.ez-btn-dropdown__main) {
      flex: 1 1 0;
      min-width: 0;
   }

   .ez-dialog__footer--menu .ez-dialog__primary :deep(.ez-btn__label) {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
   }
}

/* After the panel's own rules, so they win. Phone and tablet: a sheet that rises from the bottom, as wide as the screen */
@media (width < theme(--breakpoint-md)) {
   .ez-dialog:not(.ez-dialog--inline) {
      --ez-dialog-top: var(--space-inset-xl);
      --ez-dialog-enter-offset: 100%;

      align-items: end;
      padding: var(--ez-dialog-top) 0 0;

      .ez-dialog__panel {
         width: 100%;
         max-height: calc(100vh - var(--ez-dialog-top));
         border-radius: var(--ez-dialog-radius) var(--ez-dialog-radius) 0 0;
         padding-bottom: env(safe-area-inset-bottom);
      }
   }
}

.ez-dialog-enter-active,
.ez-dialog-leave-active {
   transition: opacity 150ms ease-out;

   .ez-dialog__panel {
      transition: transform 150ms ease-out;
   }
}

.ez-dialog-leave-active {
   transition-duration: 100ms;

   .ez-dialog__panel {
      transition-duration: 100ms;
   }
}

.ez-dialog-enter-from,
.ez-dialog-leave-to {
   opacity: 0;

   .ez-dialog__panel {
      transform: translateY(var(--ez-dialog-enter-offset));
   }
}

@media (prefers-reduced-motion: reduce) {
   .ez-dialog-enter-active,
   .ez-dialog-leave-active,
   .ez-dialog-enter-active .ez-dialog__panel,
   .ez-dialog-leave-active .ez-dialog__panel {
      transition: none;
   }
}
</style>

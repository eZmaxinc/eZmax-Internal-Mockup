<!-- @proposal primitive: Un choix unique parmi quelques options visibles, en boutons radio (le q-option-group de l'app); aucun ez- ne le couvre -->
<template>
   <component :is="as" class="ez-radio-group" role="radiogroup" :aria-labelledby="label ? theLabelId : undefined" :aria-disabled="disabled || undefined">
      <span v-if="label" :id="theLabelId" class="ez-radio-group__label">{{ label }}</span>
      <span
         v-for="(theOption, index) in options"
         :key="theOption.value"
         ref="theOptionRefs"
         class="ez-radio-group__option"
         :class="{ 'ez-radio-group__option--checked': theOption.value === theModel }"
         role="radio"
         :aria-checked="theOption.value === theModel"
         :tabindex="tabindexOf(theOption.value, index)"
         @click="onSelect(index)"
         @keydown.space.prevent="onSelect(index)"
         @keydown.down.prevent="onMove(index, 1)"
         @keydown.right.prevent="onMove(index, 1)"
         @keydown.up.prevent="onMove(index, -1)"
         @keydown.left.prevent="onMove(index, -1)"
      >
         <span class="ez-radio-group__circle" aria-hidden="true" />
         {{ theOption.label }}
      </span>
   </component>
</template>

<script setup lang="ts">
import { useId, useTemplateRef } from 'vue'

const props = withDefaults(defineProps<{
   label?: string
   options: { label: string, value: string }[]
   disabled?: boolean
   /** Renders as another element */
   as?: string
}>(), {
   as: 'div',
})

const theModel = defineModel<string>()

const theLabelId = useId()
const theOptionRefs = useTemplateRef<HTMLElement[]>('theOptionRefs')

/** Roving focus: only the checked option (or the first, when none is) takes the Tab */
function tabindexOf(value: string, index: number) {
   if (props.disabled) return -1
   const hasChecked = props.options.some((theOption) => theOption.value === theModel.value)
   return value === theModel.value || (!hasChecked && index === 0) ? 0 : -1
}

function onSelect(index: number) {
   if (!props.disabled) theModel.value = props.options[index].value
}

/** Arrows move to the next option and check it, as native radios do */
function onMove(index: number, step: number) {
   const next = (index + step + props.options.length) % props.options.length
   onSelect(next)
   theOptionRefs.value?.[next]?.focus()
}
</script>

<style scoped>
.ez-radio-group {
   --ez-radio-group-size: var(--space-gap-md);
   --ez-radio-group-gap: var(--space-gap-sm);
   --ez-radio-group-border: var(--color-border-strong);
   --ez-radio-group-checked: var(--color-accent);

   display: flex;
   flex-direction: column;
   gap: var(--ez-radio-group-gap);
}

.ez-radio-group[aria-disabled] {
   opacity: 0.6;
   pointer-events: none;
}

.ez-radio-group__label {
   font-size: var(--text-sm);
   color: var(--color-foreground-muted);
}

.ez-radio-group__option {
   display: flex;
   align-items: center;
   gap: var(--ez-radio-group-gap);
   width: fit-content;
   cursor: pointer;
   color: var(--color-foreground);
}

.ez-radio-group__option:focus-visible {
   outline: none;
}

.ez-radio-group__circle {
   flex: none;
   width: var(--ez-radio-group-size);
   height: var(--ez-radio-group-size);
   border: 2px solid var(--ez-radio-group-border);
   border-radius: var(--radius-full);
   background: var(--color-surface);
   /* the dot: the fill shows inside a ring of the surface */
   box-shadow: inset 0 0 0 3px var(--color-surface);
   transition: border-color 120ms ease-out, background-color 120ms ease-out;
}

.ez-radio-group__option--checked .ez-radio-group__circle {
   border-color: var(--ez-radio-group-checked);
   background: var(--ez-radio-group-checked);
}

.ez-radio-group__option:focus-visible .ez-radio-group__circle {
   outline: 2px solid var(--color-accent);
   outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
   .ez-radio-group__circle {
      transition: none;
   }
}
</style>

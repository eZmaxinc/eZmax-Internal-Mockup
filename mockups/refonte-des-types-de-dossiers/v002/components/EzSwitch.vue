<!-- @proposal primitive: Un interrupteur avec son libellé, pour un réglage oui/non dans un formulaire (le q-toggle de l'app); aucun ez- ne le couvre -->
<template>
   <component
      :is="as"
      class="ez-switch"
      :class="{ 'ez-switch--checked': theModel, 'ez-switch--disabled': disabled }"
      role="switch"
      :aria-checked="theModel"
      :aria-disabled="disabled || undefined"
      :tabindex="disabled ? -1 : 0"
      @click="onToggle"
      @keydown.space.prevent="onToggle"
      @keydown.enter.prevent="onToggle"
   >
      <span class="ez-switch__track" aria-hidden="true">
         <span class="ez-switch__thumb" />
      </span>
      <span class="ez-switch__label"><slot>{{ label }}</slot></span>
   </component>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
   label?: string
   disabled?: boolean
   /** Renders as another element */
   as?: string
}>(), {
   as: 'div',
})

const theModel = defineModel<boolean>({ default: false })

function onToggle() {
   if (!props.disabled) theModel.value = !theModel.value
}
</script>

<style scoped>
.ez-switch {
   --ez-switch-track-width: var(--size-control-md);
   --ez-switch-track-height: var(--space-inset-lg);
   --ez-switch-thumb-size: calc(var(--size-control-sm) / 2);
   --ez-switch-track-color: var(--color-border-strong);
   --ez-switch-thumb-color: var(--color-surface);
   --ez-switch-gap: var(--space-gap-sm);

   display: flex;
   width: fit-content;
   align-items: center;
   gap: var(--ez-switch-gap);
   cursor: pointer;
   color: var(--color-foreground);
}

.ez-switch--checked {
   --ez-switch-track-color: var(--color-accent);
}

.ez-switch--disabled {
   cursor: not-allowed;
   opacity: 0.6;
}

.ez-switch__track {
   position: relative;
   flex: none;
   width: var(--ez-switch-track-width);
   height: var(--ez-switch-track-height);
   border-radius: var(--radius-full);
   background: var(--ez-switch-track-color);
   transition: background-color 120ms ease-out;
}

.ez-switch__thumb {
   position: absolute;
   top: 50%;
   left: calc((var(--ez-switch-track-height) - var(--ez-switch-thumb-size)) / 2);
   width: var(--ez-switch-thumb-size);
   height: var(--ez-switch-thumb-size);
   border-radius: var(--radius-full);
   background: var(--ez-switch-thumb-color);
   transform: translateY(-50%);
   transition: transform 120ms ease-out;
}

.ez-switch--checked .ez-switch__thumb {
   transform: translate(calc(var(--ez-switch-track-width) - var(--ez-switch-track-height)), -50%);
}

.ez-switch:focus-visible {
   outline: none;
}

.ez-switch:focus-visible .ez-switch__track {
   outline: 2px solid var(--color-accent);
   outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
   .ez-switch__track,
   .ez-switch__thumb {
      transition: none;
   }
}
</style>

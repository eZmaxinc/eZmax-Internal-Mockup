<template>
   <ez-page>
      <ez-page-header
         :title="theData.templateName"
         :breadcrumbs="[$gettext('Accueil'), $gettext('Administration'), $gettext('Modèles de dossiers')]"
         refresh
      />

      <ez-page-content>
         <ez-layout>
            <ez-layout-col :span="{ xs: 12, md: 8 }">
               <ez-card :title="$gettext('Informations')">
                  <ez-info :data="theInfoData" />
               </ez-card>
            </ez-layout-col>

            <ez-layout-col :span="{ xs: 12, md: 4 }" first-below-md>
               <ez-card :title="$gettext('Associations des rôles')" flush>
                  <template #actions>
                     <ez-btn variant="flat" size="sm" :icon="ez.icons.edit" :label="$gettext('Modifier')" />
                  </template>

                  <role-association-list v-if="theData.associations.length" :associations="theData.associations" />
                  <ez-empty-state
                     v-else
                     :title="$gettext('Aucun rôle à associer')"
                     :text="$gettext('Les rôles des documents de ce modèle apparaîtront ici.')"
                  />
               </ez-card>
            </ez-layout-col>
         </ez-layout>
      </ez-page-content>
   </ez-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ez, gettext, useScenario, type IInfoCategory } from '@ez'
import { scenarios } from './mocks'
import RoleAssociationList from './components/RoleAssociationList.vue'

const theData = useScenario(scenarios)

const theInfoData = computed<IInfoCategory[]>(() => [
   {
      name: 'general',
      items: [
         { key: 'name', label: gettext('Nom'), value: theData.value.templateName },
         { key: 'language', label: gettext('Langue'), value: gettext('Français') },
         { key: 'roles', label: gettext('Rôles'), value: String(theData.value.associations.length) },
      ],
   },
])
</script>

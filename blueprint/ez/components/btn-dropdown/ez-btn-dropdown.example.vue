<!-- Exemple de la galerie: les cas retenus dans le mockup bouton-menu-deroulant v001 -->
<template>
   <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
         <p class="m-0 text-sm text-foreground-muted">Un bouton qui ouvre un menu d'actions, dans les variantes de <code>ez-btn</code></p>
         <div class="flex flex-wrap items-center gap-2">
            <ez-btn-dropdown label="Actions" variant="primary">
               <ez-menu-action-item icon="edit" label="Modifier" />
               <ez-menu-action-item icon="download" label="Télécharger" />
               <ez-menu-action-item icon="delete" label="Supprimer" danger separator />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Actions" variant="primary" outline>
               <ez-menu-action-item icon="edit" label="Modifier" />
               <ez-menu-action-item icon="download" label="Télécharger" />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Options" icon="settings">
               <ez-menu-action-item icon="eye" label="Aperçu" />
               <ez-menu-action-item icon="mail" label="M'envoyer un test" />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Petit" size="sm">
               <ez-menu-action-item icon="edit" label="Modifier" />
            </ez-btn-dropdown>
         </div>
      </div>

      <div class="flex flex-col gap-2">
         <p class="m-0 text-sm text-foreground-muted"><code>pill</code>: les actions d'un en-tête de page</p>
         <div class="flex flex-wrap items-center gap-2">
            <ez-btn-dropdown label="Actions du dossier" variant="positive" pill>
               <ez-menu-action-item icon="send" label="Envoyer" />
               <ez-menu-action-item icon="download" label="Télécharger" />
               <ez-menu-action-item icon="delete" label="Supprimer" danger separator />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Accès" icon="eye" variant="primary" outline pill>
               <ez-menu-action-item label="Lecture" active />
               <ez-menu-action-item label="Modification" />
            </ez-btn-dropdown>
         </div>
      </div>

      <div class="flex flex-col gap-2">
         <p class="m-0 text-sm text-foreground-muted"><code>split</code>: le libellé fait l'action principale (émet <code>click</code>), le chevron ouvre les autres; avec ou sans <code>pill</code></p>
         <div class="flex flex-wrap items-center gap-2">
            <ez-btn-dropdown label="Modifier" variant="primary" split>
               <ez-menu-action-item icon="file" label="Dupliquer" />
               <ez-menu-action-item icon="download" label="Télécharger" />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Modifier" variant="primary" outline split>
               <ez-menu-action-item icon="file" label="Dupliquer" />
            </ez-btn-dropdown>
            <ez-btn-dropdown label="Envoyer" icon="send" variant="positive" pill split menu-label="Autres envois">
               <ez-menu-action-item icon="clock" label="Envoyer plus tard" />
               <ez-menu-action-item icon="mail" label="M'envoyer un test" />
            </ez-btn-dropdown>
         </div>
      </div>
   </div>
</template>

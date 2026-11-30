<!-- Exemple de la galerie: une action d'un menu, dans un ez-btn-dropdown -->
<template>
   <ez-btn-dropdown label="Ouvrir le menu" variant="primary">
      <ez-menu-action-item icon="edit" label="Modifier" />
      <ez-menu-action-item icon="download" label="Télécharger" />
      <ez-menu-action-item icon="eye" label="Aperçu (lien)" as="a" href="#" />
      <ez-menu-action-item icon="mail" label="Relancer" disabled />
      <ez-menu-action-item label="Lecture seule" active separator />
      <ez-menu-action-item icon="delete" label="Supprimer" danger separator />
   </ez-btn-dropdown>
</template>

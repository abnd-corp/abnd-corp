<template>
  <a class="evitement" href="#contenu">Aller au contenu</a>
  <EnTete />
  <div id="contenu">
    <slot />
  </div>
  <PiedDePage />
</template>

<style>
.evitement { position: absolute; left: -999px; }
.evitement:focus { left: var(--ab-espace-3); top: var(--ab-espace-3); z-index: 20; background: var(--ab-couleur-fond); padding: var(--ab-espace-2); }
</style>

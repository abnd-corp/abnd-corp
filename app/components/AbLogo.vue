<!--
  Logo d'Abnd-corp. ABEND (ABnormal END) est la fin anormale d'un programme : dans « AB▮ND », le E est remplacé
  par le curseur du terminal. L'erreur a disparu, le programme continue. C'est l'histoire du nom raccourci,
  et celle de notre métier.
  variante « icone » : carré « ab▮ » (favicon, petites tailles) ; « complet » : AB▮ND.
-->
<script setup lang="ts">
withDefaults(defineProps<{ variante?: 'complet' | 'icone'; hauteur?: number }>(), { variante: 'complet', hauteur: 32 })
</script>

<template>
  <svg
    v-if="variante === 'icone'"
    :height="hauteur"
    :width="hauteur"
    viewBox="0 0 64 64"
    role="img"
    aria-label="Abnd-corp"
  >
    <rect width="64" height="64" fill="#18181b" />
    <text x="8" y="42" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="28" font-weight="700" fill="#fafafa">ab</text>
    <rect x="44" y="20" width="12" height="24" fill="#22c55e" />
  </svg>
  <svg v-else :height="hauteur" :width="hauteur * 3.4375" viewBox="0 0 220 64" role="img" aria-label="Abnd-corp">
    <rect width="220" height="64" fill="#18181b" />
    <text x="14" y="45" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="36" font-weight="700" fill="#fafafa" letter-spacing="2">AB</text>
    <rect class="ab-logo__curseur" x="65" y="17" width="20" height="30" fill="#22c55e" />
    <text x="91" y="45" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="36" font-weight="700" fill="#fafafa" letter-spacing="2">ND</text>
    <text x="148" y="45" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="20" fill="#a1a1aa">corp</text>
  </svg>
</template>

<style>
.ab-logo__curseur { animation: ab-logo-clignote 1.2s steps(1) infinite; }
@keyframes ab-logo-clignote { 60% { opacity: 0.25; } }
@media (prefers-reduced-motion: reduce) { .ab-logo__curseur { animation: none; } }
</style>

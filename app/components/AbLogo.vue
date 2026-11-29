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
  <svg v-else :height="hauteur" :width="hauteur * 1.55" viewBox="0 0 124 80" role="img" aria-label="Abnd-corp">
    <rect width="124" height="80" fill="#18181b" />
    <text x="10" y="44" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="32" font-weight="700" fill="#fafafa">AB</text>
    <rect class="ab-logo__curseur" x="51" y="18" width="17" height="27" fill="#22c55e" />
    <text x="72" y="44" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="32" font-weight="700" fill="#fafafa">ND</text>
    <text x="11" y="68" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13" letter-spacing="5" fill="#a1a1aa">corp</text>
  </svg>
</template>

<style>
.ab-logo__curseur { animation: ab-logo-clignote 1.2s steps(1) infinite; }
@keyframes ab-logo-clignote { 60% { opacity: 0.25; } }
@media (prefers-reduced-motion: reduce) { .ab-logo__curseur { animation: none; } }
</style>

<!-- Logo d'Abnd-corp : « ab » en police de terminal, et le curseur. Proposition, destinée à rejoindre abui. -->
<script setup lang="ts">
withDefaults(defineProps<{ taille?: number }>(), { taille: 32 })
</script>

<template>
  <svg :width="taille" :height="taille" viewBox="0 0 64 64" role="img" aria-label="Abnd-corp">
    <rect width="64" height="64" rx="14" fill="#18181b" />
    <text x="10" y="42" font-family="ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace" font-size="28" font-weight="700" fill="#fafafa">ab</text>
    <rect x="45" y="38" width="10" height="5" rx="1" fill="#22c55e" />
  </svg>
</template>

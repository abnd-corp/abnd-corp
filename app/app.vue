<script setup lang="ts">
useHead({ titleTemplate: (titre?: string) => (titre && titre !== 'Abnd-corp' ? `${titre} · Abnd-corp` : 'Abnd-corp') })
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

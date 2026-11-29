<script setup lang="ts">
useSeoMeta({ title: "L'équipe", description: "Rudy et Hugo, les deux membres d'Abnd-corp : deux profils différents qui se complètent." })

// Liens à renseigner : un lien vide n'est pas affiché.
const membres = [
  { nom: 'Rudy', profil: '', linkedin: '', github: '' },
  { nom: 'Hugo', profil: '', linkedin: '', github: '' },
]
</script>

<template>
  <main class="conteneur page">
    <h1>L'équipe</h1>
    <p class="chapeau">
      Nous sommes deux, basés à Saint-Étienne. Deux profils différents, qui se complètent : c'est notre force.
    </p>
    <div class="grille">
      <section v-for="membre in membres" :key="membre.nom" class="carte">
        <h2>{{ membre.nom }}</h2>
        <p v-if="membre.profil">{{ membre.profil }}</p>
        <p v-else class="a-completer">À compléter : son profil en deux ou trois lignes.</p>
        <ul class="equipe__liens">
          <li v-if="membre.linkedin"><a :href="membre.linkedin">LinkedIn</a></li>
          <li v-if="membre.github"><a :href="membre.github">GitHub</a></li>
        </ul>
      </section>
    </div>

  </main>
</template>

<style>
.equipe__liens { list-style: none; padding: 0; margin: 0; display: flex; gap: var(--ab-espace-3); }
</style>

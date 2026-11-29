<script setup lang="ts">
useSeoMeta({ description: "Abnd-corp aide les entreprises et les particuliers de la région de Saint-Étienne à améliorer leurs workflows et à résoudre leurs problèmes informatiques." })

const blocs = [
  { vers: '/services', titre: 'Ce que nous faisons', texte: 'Automatiser, outiller, débloquer : nos services pour les entreprises et les particuliers.' },
  { vers: '/realisations', titre: 'Ce que nous avons fait', texte: 'Quelques projets menés de bout en bout.' },
  { vers: '/equipe', titre: 'Qui nous sommes', texte: "Deux associés stéphanois, et l'histoire de notre nom." },
]
</script>

<template>
  <div>
    <BanniereAccueil />
    <div class="conteneur">
      <div class="grille">
        <NuxtLink v-for="bloc in blocs" :key="bloc.vers" :to="bloc.vers" class="carte accueil__bloc">
          <h2>{{ bloc.titre }}</h2>
          <p>{{ bloc.texte }}</p>
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style>
.accueil__bloc { text-decoration: none; display: block; transition: border-color var(--ab-duree); }
.accueil__bloc:hover { border-color: var(--ab-couleur-texte); }
</style>

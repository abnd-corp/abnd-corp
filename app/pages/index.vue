<script setup lang="ts">
useSeoMeta({ description: "Abnd-corp aide les entreprises et les particuliers de la région de Saint-Étienne à améliorer leurs workflows et à résoudre leurs problèmes informatiques." })

const blocs = [
  { vers: '/services', titre: 'Ce que nous faisons', texte: 'Automatisation, applications web et lourdes, flux de données : pour les entreprises et les particuliers.' },
  { vers: '/equipe', titre: 'Qui nous sommes', texte: 'Deux profils stéphanois qui se complètent.' },
  { vers: '/nom', titre: 'Pourquoi « Abnd » ?', texte: "L'histoire de notre nom, tirée des grands systèmes IBM." },
  { vers: '/contact', titre: 'Votre besoin', texte: 'Décrivez-nous ce qui coince : on étudie votre existant et on vous propose une solution.' },
]
</script>

<template>
  <div>
    <BanniereAccueil />
    <div class="conteneur">
      <div class="grille accueil__grille">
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
.accueil__grille { grid-template-columns: repeat(2, 1fr); }
@media (min-width: 60rem) { .accueil__grille { grid-template-columns: repeat(4, 1fr); } }
@media (max-width: 40rem) { .accueil__grille { grid-template-columns: 1fr; } }
.accueil__bloc { text-decoration: none; display: block; transition: transform var(--ab-duree), box-shadow var(--ab-duree); }
.accueil__bloc:hover { transform: translate(-3px, -3px); box-shadow: 9px 9px 0 var(--ab-couleur-texte); }
</style>

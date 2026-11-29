<script setup lang="ts">
useSeoMeta({ title: 'Services', description: "Automatisation, applications web et lourdes, traitement de flux de données : Abnd-corp étudie votre existant et propose la solution adaptée à votre workflow." })

const domaines = [
  { titre: 'Automatisation', texte: "Les tâches répétitives, les copier-coller entre outils, les relances faites à la main : on les automatise, pour que vos équipes passent leur temps sur ce qui compte." },
  { titre: 'Applications web et lourdes', texte: "Un outil interne, un portail client, un logiciel installé sur les postes : on le conçoit et on le développe sur mesure, ou on fait évoluer celui que vous avez." },
  { titre: 'Traitement de flux de données', texte: "Des fichiers, des bases ou des services qui doivent se parler : on récupère, on transforme et on fait circuler vos données de façon fiable." },
]

const etapes = [
  { titre: 'Audit', texte: "On étudie votre existant et on recueille l'information auprès de ceux qui font le travail au quotidien." },
  { titre: 'Retour sur les manques', texte: 'On vous présente ce qui coince, ce qui coûte du temps et ce qui manque.' },
  { titre: 'Proposition de solutions', texte: 'Des solutions adaptées, la plus simple qui règle le problème en premier.' },
  { titre: 'Mise en place', texte: 'Si vous le souhaitez, on la réalise : moins de temps perdu, de l’argent gagné.' },
]
</script>

<template>
  <main class="conteneur page">
    <h1>Services</h1>
    <p class="chapeau">
      Entreprise ou particulier, on peut tout faire autour de vos outils informatiques. On part de votre
      problème, pas d'une technologie.
    </p>

    <div class="grille">
      <section v-for="domaine in domaines" :key="domaine.titre" class="carte">
        <h2>{{ domaine.titre }}</h2>
        <p>{{ domaine.texte }}</p>
      </section>
    </div>

    <section class="services__methode">
      <h2>Notre méthode</h2>
      <ol class="services__etapes">
        <li v-for="(etape, i) in etapes" :key="etape.titre">
          <span class="services__numero" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h3>{{ etape.titre }}</h3>
            <p>{{ etape.texte }}</p>
          </div>
        </li>
      </ol>
      <NuxtLink to="/contact">Parlons de votre besoin →</NuxtLink>
    </section>
  </main>
</template>

<style>
.services__methode { margin-top: var(--ab-espace-4); }
.services__etapes { list-style: none; padding: 0; display: grid; gap: var(--ab-espace-3); grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); }
.services__etapes li { display: flex; gap: var(--ab-espace-2); }
.services__etapes h3 { margin: 0 0 var(--ab-espace-1); font-size: 1rem; }
.services__etapes p { margin: 0; color: var(--ab-couleur-texte-doux); }
.services__numero { flex: none; width: 2rem; height: 2rem; display: grid; place-items: center; background: var(--ab-couleur-primaire); color: var(--ab-couleur-sur-primaire); font-weight: var(--ab-graisse-forte); }
</style>

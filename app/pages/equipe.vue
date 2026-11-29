<script setup lang="ts">
useSeoMeta({ title: "L'équipe", description: "Rudy et Hugo, les deux associés d'Abnd-corp, et l'origine du nom." })

const membres = [
  { nom: 'Rudy', role: 'À compléter' },
  { nom: 'Hugo', role: 'À compléter' },
]
</script>

<template>
  <main class="conteneur page">
    <h1>L'équipe</h1>
    <p class="chapeau">Nous sommes deux, basés à Saint-Étienne.</p>
    <div class="grille">
      <section v-for="membre in membres" :key="membre.nom" class="carte">
        <h2>{{ membre.nom }}</h2>
        <p class="a-completer">{{ membre.role }}</p>
      </section>
    </div>

    <section class="equipe__nom">
      <h2>Pourquoi « Abnd » ?</h2>
      <p>
        Sur les grands systèmes IBM, un programme qui s'arrête en erreur finit en <strong>ABEND</strong>, pour
        <em>ABnormal END</em> : une fin anormale. Notre métier, c'est que vos workflows n'en connaissent plus.
      </p>
      <p>
        Nous l'avons raccourci en <strong>Abnd</strong>, et ajouté <strong>corp</strong>, pour corporation.
        Le « ab » du début n'est pas là par hasard : il nous place en tête des listes alphabétiques.
      </p>
    </section>
  </main>
</template>

<style>
.equipe__nom { margin-top: var(--ab-espace-4); max-width: 40rem; }
</style>

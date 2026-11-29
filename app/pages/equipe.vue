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
      <p>
        Dans notre logo, <strong>AB▮ND</strong>, le E a laissé sa place au curseur du terminal : l'erreur a
        disparu, le programme continue.
      </p>
      <p>Nos projets sont sur <a href="https://github.com/abnd-corp">GitHub</a>.</p>
    </section>
  </main>
</template>

<style>
.equipe__nom { margin-top: var(--ab-espace-4); max-width: 40rem; }
.equipe__liens { list-style: none; padding: 0; margin: 0; display: flex; gap: var(--ab-espace-3); }
</style>

<script setup lang="ts">
const annee = new Date().getFullYear()
</script>

<template>
  <footer class="pied">
    <div class="conteneur pied__colonnes">
      <div>
        <p class="pied__marque"><AbLogo :hauteur="40" /></p>
        <p>Des services pour améliorer les workflows des entreprises et des particuliers.</p>
        <p>Saint-Étienne et ses alentours.</p>
      </div>
      <nav aria-label="Plan du site">
        <h2>Le site</h2>
        <ul>
          <li><NuxtLink to="/">Accueil</NuxtLink></li>
          <li><NuxtLink to="/services">Services</NuxtLink></li>
          <li><NuxtLink to="/equipe">L'équipe</NuxtLink></li>
          <li><NuxtLink to="/nom">Le nom</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <h2>Nous suivre</h2>
        <ul>
          <li><a href="https://www.linkedin.com/company/abnd-corp">LinkedIn</a></li>
          <li><a href="https://github.com/abnd-corp">GitHub</a></li>
        </ul>
      </div>
    </div>
    <div class="conteneur pied__bas">
      <span>© {{ annee }} Abnd-corp</span>
      <NuxtLink to="/mentions-legales">Mentions légales</NuxtLink>
    </div>
  </footer>
</template>

<style>
.pied { border-top: var(--ab-epaisseur) solid var(--ab-couleur-texte); background: var(--ab-couleur-surface); color: var(--ab-couleur-texte-doux); margin-top: var(--ab-espace-4); }
.pied__colonnes { display: grid; gap: var(--ab-espace-4); grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); padding-top: var(--ab-espace-4); padding-bottom: var(--ab-espace-3); }
.pied__marque { display: flex; align-items: center; gap: var(--ab-espace-2); color: var(--ab-couleur-texte); font-weight: var(--ab-graisse-forte); }
.pied h2 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ab-couleur-texte); }
.pied ul { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--ab-espace-1); }
.pied a { text-decoration: none; }
.pied a:hover { text-decoration: underline; }
.pied__bas { display: flex; justify-content: space-between; flex-wrap: wrap; gap: var(--ab-espace-2); border-top: 1px solid var(--ab-couleur-bordure); padding-top: var(--ab-espace-3); padding-bottom: var(--ab-espace-3); font-size: 0.9rem; }
</style>

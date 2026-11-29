<script setup lang="ts">
const ouvert = ref(false)
const route = useRoute()
watch(() => route.path, () => { ouvert.value = false })

const liens = [
  { vers: '/', texte: 'Accueil' },
  { vers: '/services', texte: 'Services' },
  { vers: '/equipe', texte: "L'équipe" },
  { vers: '/nom', texte: 'Le nom' },
  { vers: '/contact', texte: 'Contact' },
]
</script>

<template>
  <header class="entete">
    <div class="conteneur entete__barre">
      <NuxtLink to="/" class="entete__marque">
        <AbLogo :hauteur="44" />
      </NuxtLink>
      <button
        class="entete__bouton"
        type="button"
        :aria-expanded="ouvert"
        aria-controls="navigation"
        @click="ouvert = !ouvert"
      >
        Menu
      </button>
      <nav id="navigation" :class="['entete__nav', { 'entete__nav--ouverte': ouvert }]" aria-label="Navigation principale">
        <NuxtLink v-for="lien in liens" :key="lien.vers" :to="lien.vers">{{ lien.texte }}</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<style>
.entete { border-bottom: var(--ab-epaisseur) solid var(--ab-couleur-texte); background: var(--ab-couleur-fond); position: sticky; top: 0; z-index: 10; }
.entete__barre { display: flex; align-items: center; gap: var(--ab-espace-3); min-height: 4rem; flex-wrap: wrap; }
.entete__marque { display: flex; align-items: center; gap: var(--ab-espace-2); font-weight: var(--ab-graisse-forte); text-decoration: none; margin-right: auto; }
.entete__nav { display: flex; gap: var(--ab-espace-3); }
.entete__nav a { text-decoration: none; color: var(--ab-couleur-texte-doux); padding: var(--ab-espace-1) 0; border-bottom: 2px solid transparent; }
.entete__nav a:hover, .entete__nav a[aria-current='page'] { color: var(--ab-couleur-texte); border-bottom-color: currentColor; }
.entete__bouton { display: none; font: inherit; background: none; border: var(--ab-epaisseur) solid var(--ab-couleur-texte); border-radius: var(--ab-rayon); padding: var(--ab-espace-1) var(--ab-espace-2); color: inherit; cursor: pointer; }
@media (max-width: 40rem) {
  .entete__bouton { display: block; }
  .entete__nav { display: none; width: 100%; flex-direction: column; gap: 0; padding-bottom: var(--ab-espace-2); }
  .entete__nav--ouverte { display: flex; }
  .entete__nav a { padding: var(--ab-espace-2) 0; }
}
</style>

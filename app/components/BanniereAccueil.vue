<!-- Bannière de l'accueil : un terminal où un ABEND finit en fin normale. Le texte est du vrai texte (lisible, indexé). -->
<template>
  <section class="banniere">
    <div class="conteneur banniere__grille">
      <div>
        <h1 class="banniere__titre">Vos workflows, sans ABEND.</h1>
        <p class="banniere__texte">
          Abnd-corp aide les entreprises et les particuliers à remettre de l'ordre dans leurs outils,
          à automatiser ce qui leur fait perdre du temps et à résoudre les problèmes qui bloquent.
        </p>
        <NuxtLink to="/contact" class="banniere__appel">Parlons de votre besoin</NuxtLink>
      </div>
      <pre class="banniere__terminal" aria-label="Exemple : un traitement en erreur, audité puis résolu"><span class="t-invite">$</span> ./workflow --client vous
<span class="t-erreur">ABEND S0C7</span>  traitement interrompu
<span class="t-doux">→ audit</span>
<span class="t-doux">→ retour sur les manques</span>
<span class="t-doux">→ solution</span>
<span class="t-ok">✓ fin normale</span><span class="t-curseur" aria-hidden="true">_</span></pre>
    </div>
  </section>
</template>

<style>
.banniere { background: #18181b; color: #fafafa; padding: var(--ab-espace-4) 0; }
.banniere__grille { display: grid; gap: var(--ab-espace-4); grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr)); align-items: center; }
.banniere__titre { font-size: clamp(2rem, 5vw, 3rem); margin: 0 0 var(--ab-espace-3); }
.banniere__texte { color: #d4d4d8; font-size: 1.1rem; max-width: 32rem; }
.banniere__appel { display: inline-block; box-shadow: 5px 5px 0 #22c55e; margin-top: var(--ab-espace-3); background: #fafafa; color: #18181b; padding: var(--ab-espace-2) var(--ab-espace-3); border-radius: var(--ab-rayon); font-weight: var(--ab-graisse-forte); text-decoration: none; }
.banniere__appel:hover { background: #e4e4e7; }
.banniere__terminal { margin: 0; background: #09090b; border: var(--ab-epaisseur) solid #3f3f46; border-radius: var(--ab-rayon); padding: var(--ab-espace-3); font: 0.95rem / 1.7 ui-monospace, Menlo, Consolas, monospace; overflow-x: auto; }
.t-invite { color: #22c55e; }
.t-erreur { color: #f87171; font-weight: 700; }
.t-doux { color: #a1a1aa; }
.t-ok { color: #22c55e; font-weight: 700; }
.t-curseur { color: #22c55e; animation: clignote 1s steps(1) infinite; }
@keyframes clignote { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .t-curseur { animation: none; } }
</style>

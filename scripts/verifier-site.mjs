// Test du site : la génération statique a produit chaque page, complète.
import { readFileSync } from 'node:fs'

const pages = { '/': 'index.html', '/services': 'services/index.html', '/realisations': 'realisations/index.html', '/equipe': 'equipe/index.html', '/contact': 'contact/index.html', '/mentions-legales': 'mentions-legales/index.html' }
let erreurs = 0
for (const [route, fichier] of Object.entries(pages)) {
  const html = readFileSync(`.output/public/${fichier}`, 'utf8')
  for (const [nom, motif] of [['langue', /<html[^>]*lang="fr"/], ['titre', /<title>[^<]+<\/title>/], ['description', /<meta name="description"/]]) {
    if (!motif.test(html)) { console.error(`${route} : ${nom} manquant`); erreurs++ }
  }
}
if (erreurs) process.exit(1)
console.log(`${Object.keys(pages).length} page(s) générée(s) et complète(s)`)

// Site statique : `nuxt generate` produit une page HTML par route (bon pour le référencement),
// servies ensuite par nginx dans l'image Docker.
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  css: ['~/assets/css/tokens.css', '~/assets/css/site.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Abnd-corp',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    },
  },
  typescript: { typeCheck: false, strict: true },
})

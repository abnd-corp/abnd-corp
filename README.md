# Abnd-corp

Le site vitrine d'Abnd-corp : des services pour améliorer les workflows des entreprises et des particuliers,
à Saint-Étienne et ses alentours.

Site statique Nuxt 4, une page par sujet : Accueil, Services, Réalisations, L'équipe, Contact, Mentions légales.

## Développer

```bash
make install   # pnpm install
make dev       # http://localhost:3000
make check     # types, génération et vérification de chaque page
```

| Dossier | Contenu |
|---|---|
| `app/pages/` | une page par fichier : le nom du fichier donne l'adresse |
| `app/components/` | en-tête, pied de page, bannière, logo |
| `app/assets/css/` | tokens (copie provisoire de ceux d'abui) et mise en page |
| `deploiement/` | configuration nginx et déploiement sur le Pi derrière Traefik |

Pour ajouter une page : créer `app/pages/<nom>.vue`, l'ajouter au menu (`EnTete.vue`), au pied de page
(`PiedDePage.vue`) et à la liste vérifiée par `scripts/verifier-site.mjs`.

## Livraison

Le site suit [bam](https://github.com/Rxdy/bam) : `feature/…`, `fix/…` → `dev` → `staging` → `main`.

| Étape | Workflow | Ce qui se passe |
|---|---|---|
| PR vers `dev` | `ci.yml`, `flux.yml` | types, génération, vérification des pages, image Docker ; branche source autorisée |
| Fusion dans `dev` | `construction.yml` | image construite **une seule fois** (amd64 et arm64), publiée sous `abnd-corp-site:c-<empreinte>` |
| Fusion dans `staging` et `main` | à venir | déploiement par digest sur le Pi, vérification de `/sante.json`, tests de recette, tag |

La promotion arrive dans une prochaine PR. Il lui faut le domaine du site et l'accès de la CI au Pi par Tailscale.

### Écarts à bam

- La promotion vers `staging` et `main`, le retour arrière et le nettoyage ne sont pas encore en place.
- Les tokens sont une copie de ceux d'abui, en attendant qu'abui soit publié.

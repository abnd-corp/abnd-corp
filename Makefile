# Cibles communes de l'organisation (charte R21) : build, test, lint. Un projet peut en ajouter, pas en retirer.
.PHONY: help install dev build test lint check

help: ## Liste les commandes
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | sed 's/:.*##/ :/'

install: ## Installe les dépendances
	pnpm install

dev: ## Lance le site en local, avec rechargement
	pnpm dev

build: ## Génère le site statique dans .output/public, puis l'image Docker
	pnpm generate
	docker build -t abnd-corp-site:local .

test: ## Génère le site et vérifie chaque page
	pnpm test

lint: ## Vérifie les types
	pnpm lint

check: lint test ## Ce qui doit passer avant d'ouvrir une PR (R4)

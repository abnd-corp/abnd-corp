# Le site est généré par la CI (nuxt generate) : l'image ne fait que servir .output/public.
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY deploiement/nginx.conf /etc/nginx/conf.d/default.conf
COPY .output/public /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/sante.json || exit 1

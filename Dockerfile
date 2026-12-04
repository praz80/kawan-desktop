# Kawan Desktop — static site served by a slim nginx.
FROM nginx:alpine

# Static app files only; the app makes no external requests and works offline.
COPY index.html style.css app.js /usr/share/nginx/html/

EXPOSE 80

# nginx:alpine's default CMD already runs nginx in the foreground.
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1

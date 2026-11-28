# Build de producción del frontend SysTecData para despliegue en Dokploy.
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY src ./src
COPY public ./public
COPY deploy/nginx.conf ./deploy/nginx.conf

ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_PUBLIC_SUPABASE_URL
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
ENV VITE_PUBLIC_SUPABASE_URL=$VITE_PUBLIC_SUPABASE_URL

RUN npm run build
# CSS incrustado: la interfaz no depende de una petición externa de stylesheet.
RUN node -e "const fs=require('fs');const p='dist/index.html';let h=fs.readFileSync(p,'utf8');const f=fs.readdirSync('dist/assets').find(x=>/^index-.*\\.css$/.test(x));const css=fs.readFileSync('dist/assets/'+f,'utf8');h=h.replace(/<link rel=\"stylesheet\"[^>]*>/,'<style>'+css+'</style>');fs.writeFileSync(p,h)"
# Alias estables: si un HTML en caché solicita un hash anterior, Nginx sirve el bundle vigente.
RUN cp dist/assets/index-*.css dist/assets/app.css && cp dist/assets/index-*.js dist/assets/app.js

FROM nginx:alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

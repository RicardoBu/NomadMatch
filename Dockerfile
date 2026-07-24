# ─── ETAPA 1: Compilar o React / Vite ─────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copia os ficheiros de dependências
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia todo o código-fonte (incluindo src, public, index.html, etc.)
COPY . .

# Compila o projeto (cria a pasta /app/dist)
RUN npm run build


# ─── ETAPA 2: Servir os ficheiros estáticos com Nginx ─────────────────────────
FROM nginx:alpine

# Copia os ficheiros estáticos compilados da ETAPA 1 para a pasta do Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Configuração do Nginx para suportar as rotas do React Router (SPA)
# Se o utilizador fizer refresh em /main, /matches, etc., redireciona para o index.html
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/apache2/sites-available/default.conf 2>/dev/null || echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Expor a porta 80
EXPOSE 80

# Iniciar o Nginx em primeiro plano
CMD ["nginx", "-g", "daemon off;"]
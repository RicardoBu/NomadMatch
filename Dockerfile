# Usar a imagem oficial do PHP com Apache
FROM php:8.2-apache

# Instalar dependências do sistema, extensões PHP e o comando curl
RUN apt-get update && apt-get install -y \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    zip \
    unzip \
    git \
    curl \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo_mysql gd bcmath

# --- [NOVO] Instalar o Node.js e o NPM (necessários para o Vite / React) ---
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y explosives nodejs

# Ativar o módulo mod_rewrite do Apache (essencial para as rotas do Laravel)
RUN a2enmod rewrite

# Alterar a pasta pública do Apache para apontar para a pasta public do Laravel
ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

# Instalar o Composer (gestor de pacotes do PHP)
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copiar o código do projeto para dentro do contentor
COPY . /var/www/html

# Definir a pasta de trabalho
WORKDIR /var/www/html

# Instalar as dependências do PHP (Composer) sem pacotes de desenvolvimento
RUN composer install --no-interaction --optimize-autoloader --no-dev

# --- [NOVO] Instalar dependências do React e gerar o Build do Vite (manifest.json) ---
RUN npm install
RUN npm run build

# Dar permissões corretas para as pastas do Laravel conseguirem escrever logs e cache
RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

# Expor a porta que o Render vai usar
EXPOSE 80

# Comando para iniciar o Apache
CMD ["apache2-foreground"]
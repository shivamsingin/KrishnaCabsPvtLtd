#!/bin/bash

# Скрипт для развертывания на Cloudflare Pages

echo "🚀 Начинаем развертывание на Cloudflare Pages..."

# Проверяем, установлен ли Wrangler
if ! command -v wrangler &> /dev/null; then
    echo "❌ Wrangler не установлен. Устанавливаем..."
    npm install -g wrangler
fi

# Проверяем авторизацию
if ! wrangler whoami &> /dev/null; then
    echo "🔐 Требуется авторизация в Cloudflare..."
    wrangler login
fi

# Устанавливаем зависимости
echo "📦 Устанавливаем зависимости..."
npm install

# Собираем проект
echo "🔨 Собираем проект..."
npm run build:static

# Проверяем, что сборка прошла успешно
if [ ! -d "dist/public" ]; then
    echo "❌ Ошибка сборки. Папка dist/public не найдена."
    exit 1
fi

# Развертываем на Cloudflare Pages
echo "🌐 Развертываем на Cloudflare Pages..."
wrangler pages deploy dist/public --project-name krishna-rides

echo "✅ Развертывание завершено!"
echo "📋 Проверьте ваш сайт в Cloudflare Dashboard"

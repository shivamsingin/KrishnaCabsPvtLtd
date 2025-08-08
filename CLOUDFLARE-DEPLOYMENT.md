# Развертывание на Cloudflare Pages

## Вариант 1: Cloudflare Pages (рекомендуется)

### Шаг 1: Подготовка проекта

1. Убедитесь, что у вас установлен Wrangler CLI:
```bash
npm install -g wrangler
```

2. Войдите в свой аккаунт Cloudflare:
```bash
wrangler login
```

### Шаг 2: Сборка проекта

```bash
npm run build:static
```

### Шаг 3: Развертывание

#### Способ A: Через Wrangler CLI
```bash
wrangler pages deploy dist/public --project-name krishna-rides
```

#### Способ B: Через GitHub (рекомендуется)

1. Загрузите код в GitHub репозиторий
2. Перейдите в Cloudflare Dashboard
3. Выберите "Pages" → "Create a project"
4. Подключите ваш GitHub репозиторий
5. Настройте сборку:
   - Build command: `npm run build:static`
   - Build output directory: `dist/public`
   - Root directory: `/` (оставьте пустым)

### Шаг 4: Настройка домена

1. В Cloudflare Dashboard перейдите в Pages → ваш проект
2. Нажмите "Custom domains"
3. Добавьте ваш домен

## Вариант 2: Cloudflare Workers (для API)

Если вам нужен API, создайте отдельный Worker:

1. Создайте папку `workers/` в корне проекта
2. Создайте файл `workers/api.js` с вашими API эндпоинтами
3. Разверните Worker:
```bash
wrangler deploy workers/api.js
```

## Переменные окружения

В Cloudflare Pages Dashboard добавьте переменные окружения:
- `NODE_ENV=production`
- Другие необходимые переменные для вашего приложения

## Оптимизация производительности

1. Включите Cloudflare CDN
2. Настройте кэширование статических файлов
3. Включите Brotli сжатие
4. Настройте HTTP/3

## Мониторинг

- Используйте Cloudflare Analytics
- Настройте Web Vitals мониторинг
- Включите Error Tracking

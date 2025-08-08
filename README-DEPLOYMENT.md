# Руководство по развертыванию Krishna Rides

## Обзор приложения

Krishna Rides - это full-stack веб-приложение для сервиса аренды автомобилей, построенное на:
- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Express.js + TypeScript
- **База данных**: PostgreSQL (схема готова, но используется in-memory хранилище)

## Варианты развертывания

### 1. Развертывание на Vercel (Рекомендуется)

#### Подготовка:
1. Создайте аккаунт на [Vercel](https://vercel.com)
2. Подключите ваш GitHub репозиторий
3. Настройте переменные окружения в Vercel dashboard

#### Переменные окружения для Vercel:
```
DATABASE_URL=your_postgresql_connection_string
NODE_ENV=production
PORT=5000
SENDGRID_API_KEY=your_sendgrid_api_key
EMAIL_FROM=noreply@krishnacabs.com
EMAIL_TO=bookings@krishnacabpvtltd.com
SESSION_SECRET=your_random_secret_string
```

#### Команды для развертывания:
```bash
# Установка зависимостей
npm install

# Сборка приложения
npm run build

# Запуск в production
npm start
```

### 2. Развертывание на Railway

1. Создайте аккаунт на [Railway](https://railway.app)
2. Подключите GitHub репозиторий
3. Добавьте PostgreSQL сервис
4. Настройте переменные окружения

### 3. Развертывание на Heroku

1. Создайте аккаунт на [Heroku](https://heroku.com)
2. Установите Heroku CLI
3. Создайте приложение:
```bash
heroku create krishna-rides
heroku addons:create heroku-postgresql:mini
```

4. Настройте переменные окружения:
```bash
heroku config:set NODE_ENV=production
heroku config:set SENDGRID_API_KEY=your_key
```

5. Разверните:
```bash
git push heroku main
```

### 4. Docker развертывание

#### Локальная разработка:
```bash
# Запуск с Docker Compose
docker-compose up -d

# Приложение будет доступно на http://localhost:5000
```

#### Production развертывание:
```bash
# Сборка образа
docker build -t krishna-rides .

# Запуск контейнера
docker run -p 5000:5000 \
  -e DATABASE_URL=your_db_url \
  -e NODE_ENV=production \
  krishna-rides
```

## Настройка базы данных

### Вариант 1: Supabase (Бесплатно)
1. Создайте проект на [Supabase](https://supabase.com)
2. Получите connection string
3. Запустите миграции:
```bash
npm run db:push
```

### Вариант 2: Neon (Бесплатно)
1. Создайте проект на [Neon](https://neon.tech)
2. Получите connection string
3. Запустите миграции:
```bash
npm run db:push
```

### Вариант 3: Railway PostgreSQL
1. Создайте PostgreSQL сервис в Railway
2. Получите connection string из переменных окружения
3. Запустите миграции

## Настройка Email сервиса

### SendGrid (Рекомендуется)
1. Создайте аккаунт на [SendGrid](https://sendgrid.com)
2. Создайте API ключ
3. Добавьте в переменные окружения:
```
SENDGRID_API_KEY=your_api_key
EMAIL_FROM=noreply@krishnacabs.com
EMAIL_TO=bookings@krishnacabpvtltd.com
```

### Альтернативы:
- **Resend**: resend.com
- **Mailgun**: mailgun.com
- **AWS SES**: aws.amazon.com/ses

## Проверка развертывания

После развертывания проверьте:

1. **Главная страница**: Должна загружаться без ошибок
2. **API endpoints**:
   - `GET /api/health` - должен возвращать статус OK
   - `POST /api/contact` - форма обратной связи
   - `POST /api/booking` - форма бронирования

3. **Формы**: Отправка форм должна работать и отправлять email

## Мониторинг и логи

### Рекомендуемые сервисы:
- **Sentry**: Для отслеживания ошибок
- **LogRocket**: Для мониторинга пользовательского опыта
- **Google Analytics**: Для аналитики

## Безопасность

### Обязательные меры:
1. Используйте HTTPS в production
2. Настройте CORS правильно
3. Валидируйте все входные данные
4. Используйте rate limiting
5. Настройте CSP headers

### Дополнительные меры:
1. Настройте Helmet.js для security headers
2. Используйте rate limiting middleware
3. Настройте monitoring и alerting

## Troubleshooting

### Частые проблемы:

1. **Ошибка сборки**: Проверьте Node.js версию (требуется 18+)
2. **Ошибки базы данных**: Проверьте DATABASE_URL
3. **Email не отправляется**: Проверьте SendGrid API ключ
4. **Статические файлы не загружаются**: Проверьте build процесс

### Логи для отладки:
```bash
# Просмотр логов
npm run dev  # для разработки
npm start    # для production

# Docker логи
docker logs container_name
```

## Поддержка

При возникновении проблем:
1. Проверьте логи приложения
2. Убедитесь, что все переменные окружения настроены
3. Проверьте подключение к базе данных
4. Убедитесь, что порт 5000 доступен 
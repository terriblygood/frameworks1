## СистемаКонтроля — фронтенд (React + TS + Vite + Redux + Tailwind)

### Быстрый старт
1) Требования: Node.js 18+.
2) Установка зависимостей:
```
npm install
```
3) Запуск в dev-режиме:
```
npm run dev
```
Открой: `http://localhost:5173/`.

4) Продакшн-сборка и предпросмотр:
```
npm run build
npm run preview
```

### Основные команды
- `npm run dev` — запуск локального сервера разработки (Vite)
- `npm run build` — сборка в папку `dist`
- `npm run preview` — локальный предпросмотр сборки
- `npm run lint` — запуск ESLint

### Технологии
- React 19, TypeScript, Vite
- Redux Toolkit, React Router
- Tailwind CSS 3
- Zod для валидации форм

### Структура
```
frontend/
  src/
    app/           # хуки стора
    components/    # UI и layout
    features/      # слайсы и фичи
    pages/         # страницы
    routes/        # защитные роуты (опционально)
    assets/        # статика
```

### Маршруты
- `/` — главная
- `/auth/login`, `/auth/register` — аутентификация
- `/projects`, `/defects`, `/reports`, `/settings` — основные разделы

### Переменные окружения (опционально)
Создайте `.env` при необходимости. Vite читает переменные с префиксом `VITE_`.

### Лицензия
Только для внутреннего использования ООО «СистемаКонтроля».

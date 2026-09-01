# Limacina Landing

Лендинг для лаунчера Minecraft **Limacina** — с возможностью скачать сборки для Windows и Linux (macOS — скоро).

Одностраничное приложение (SPA) на **React + TypeScript + Vite**, с архитектурой **Feature-Sliced Design**, глобальным состоянием на **Redux Toolkit**, переключением тёмной/светлой темы и адаптивностью от мобильных до широкоформатных мониторов.

## Возможности

- Тёмная / светлая тема с сохранением выбора (localStorage) и учётом системной темы
- Автоопределение ОС и «умная» кнопка скачивания
- Адаптивная вёрстка (мобильное меню, плавная типографика, CSS Grid)
- Дизайн-система «морозного стекла» на CSS-переменных

## Команды

```bash
npm install      # установка зависимостей
npm run dev      # dev-сервер: http://localhost:5173
npm run build    # проверка типов + продакшн-сборка в dist/
npm run preview  # просмотр собранного билда
npm run typecheck # только проверка типов
```

## Стек

React 18 · TypeScript · Vite · Redux Toolkit · React Redux · React Router · CSS Modules

## Документация

Подробное объяснение архитектуры, потока данных и принципов React — в **[ARCHITECTURE.md](./ARCHITECTURE.md)**. Этот файл написан как учебный материал.

## Структура (Feature-Sliced Design)

```
src/
├── app/        инициализация: store, роутер, провайдеры, стили
├── pages/      страницы (сборка виджетов)
├── widgets/    крупные блоки: header, hero, features, download, footer …
├── features/   действия: theme-switcher, download-launcher
├── entities/   бизнес-сущности: platform, launcher
└── shared/     UI-кит, утилиты, конфиг
```

> Примечание: проект не связан с Mojang и Microsoft. Ссылки на сборки — заглушки для демонстрации.

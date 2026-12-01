# Закрытый архив

Мини-сайт квеста на Vue 3 и TypeScript.

Сайт: https://brexston.github.io/quest/

## Запуск

```bash
npm install
npm run dev
```

## Перед квестом

В `src/quest/quest.config.ts` замени:

- шестизначный код уровня 2 (`000000`)
- тексты улик для всех трёх уровней

## Сброс прогресса

Кнопка «НАЧАТЬ ЗАНОВО» или открой сайт с `?reset=1`.

## Сборка

```bash
npm run build
```

Статика появится в `dist/`.

## GitHub Pages

Деплой идёт автоматически через GitHub Actions при пуше в `main`.

Один раз в репозитории:

1. Settings → Pages
2. Source: **GitHub Actions**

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

## Сборка в docs

```bash
npm run build
rm -rf docs && cp -R dist docs && touch docs/.nojekyll
```

## GitHub Pages

В Settings → Pages → Source выбери **GitHub Actions**.

Workflow `.github/workflows/deploy.yml` выкладывает папку `docs/`.

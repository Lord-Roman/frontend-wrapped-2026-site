# Frontend Wrapped 2026 — Vue 3

Полная презентация v1.3: 11 слайдов, дизайн версии v3, оригинальный favicon. Все данные локальные; приложение не обращается к API GitLab и YouTrack. Ссылка на YouTrack открывает корпоративный сервер в отдельной вкладке.

## Запуск (Node.js 22+)

```bash
npm install
npm run dev
```

```bash
npm run typecheck # проверка TypeScript и Vue-шаблонов
npm run build    # проверка типов + production-сборка в dist/
npm run preview  # локальный просмотр production-сборки
```

## Структура

```text
src/
  App.vue                  # композиция презентации
  main.ts                  # точка входа
  slides/                  # каждый слайд — отдельный Vue SFC
    index.ts               # порядок, заголовки, оглавление
    CoverSlide.vue
    RepositoriesSlide.vue
    MergeRequestsSlide.vue
    TagsSlide.vue
    YouTrackSlide.vue
    DailyActivitySlide.vue
    CodeChangesSlide.vue
    SummarySlide.vue
    AchievementsSlide.vue
    GrowthSlide.vue
    NextYearSlide.vue
  components/              # оболочка слайда, навигация, оглавление
  composables/             # клавиатура, свайпы, fullscreen
  directives/              # v-count: анимация чисел
  data/                    # JSON, производные показатели
  styles/                  # оригинальный дизайн, адаптивность
  types/                   # типы презентации
  utils/                   # форматирование, ссылка YouTrack
public/                    # favicon.svg и favicon.ico
```

## Редактирование

- Разметка любого слайда находится в `src/slides/*.vue`. Общая оболочка — `src/components/SlideFrame.vue`.
- Чтобы поменять порядок или скрыть слайды, отредактируй массив `slides` в `src/slides/index.ts`. Нумерация и оглавление обновляются автоматически.
- Новая статистика: замени `src/data/wrapped-2026.json` (схема отчёта 2). Все расчёты сосредоточены в `src/data/metrics.ts`. Коммиты — с учётом всех репозиториев; строки — без merge-коммитов и повторов SHA; задачи — все результаты пользовательского QUERY.
- Имя автора, адрес YouTrack, исполнитель и последние три слайда: `src/data/content.json`.
- Для заполнения последних слайдов добавь в соответствующий `items` объекты `{ "title": "Название достижения", "description": "Описание результата" }`. Пока список пуст, отображается черновик. Каждый из трёх слайдов использует общий `EditorialContent.vue`, который можно заменить собственной разметкой в соответствующем файле.
- Общие цвета, размеры и анимации: `src/styles/main.css`.

## Управление

Стрелки, пробел, PageUp/PageDown — навигация; Home/End — начало/конец; F — полный экран; O — оглавление; Esc — закрыть оглавление. На мобильном работает свайп.

## Развёртывание

Размести содержимое `dist/` на статическом хостинге (в том числе подкаталог). В отличие от автономного HTML, production-сборка состоит из HTML и файлов assets. Не добавляй токены и не размещай корпоративную статистику публично без разрешения.

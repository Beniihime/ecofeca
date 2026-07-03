# ЭкоФека — лендинг

Лендинг проекта «ЭкоФека» — экологического набора для уборки за собаками
(водорастворимый внутренний пакет + картонная оболочка-совок). Контент основан
на техническом задании (ПРИЛОЖЕНИЕ А, договор №1762ГС/СС27/108059).

## Стек

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4 (токены бренда в `@theme`, см. `src/styles.css`)
- framer-motion — scroll-reveal секций, hover-карточки, анимация растворяющегося пакета
- lucide-react — иконки
- Шрифты: Unbounded (заголовки), Rubik (текст) — Google Fonts

## Команды

```bash
npm install     # установка зависимостей
npm run dev     # dev-сервер
npm run build   # проверка типов + сборка в dist/
npm run preview # локальный просмотр сборки
```

## Структура

- `src/components/Header.tsx` — шапка с навигацией
- `src/components/Sections.tsx` — Hero, шаги, формула набора, материалы, характеристики, аудитории
- `src/components/DissolvingBag.tsx` — SVG-иллюстрация растворяющегося пакета (framer-motion loop)
- `src/components/TornEdge.tsx` — «рваный» край секций (SVG-разделитель)
- `src/components/Testing.tsx` — блок фокус-группы с формой заявки (AnimatePresence)
- `src/components/anim.ts` — общие варианты анимаций (fadeUp, stagger)
- `src/styles.css` — Tailwind `@theme` токены + компонентные классы

## Заметки

- Форма заявки пока без бэкенда: `Testing.tsx` показывает подтверждение локально.
  Подключить отправку (CRM / Google Sheets / email) в `handleSubmit`.
- Анимации отключаются при `prefers-reduced-motion`.
- Логотип: `public/logo.jpg` (из материалов проекта).

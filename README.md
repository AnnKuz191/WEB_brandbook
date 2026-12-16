# SONORA — интерактивный брендбук
Статический сайт на HTML, CSS и Vanilla JS: титульная страница и 8 разделов.

## Запуск
Открыть папку в VS Code и запустить Live Server для index.html. Открытие файла двойным щелчком может не показать логотип (ограничения CSS-масок).
Для GitHub Pages: загрузить содержимое папки в репозиторий и включить Settings → Pages.

## Структура
- index.html, pages/ — страницы
- css/style.css — стили, адаптивность, печать
- js/state.js — общее состояние и localStorage (ключ brandbook-draft)
- js/app.js — навигация, разделы, интерактивность
- assets/logo/ — оригинальные SVG

## Функции
Медиаторы, пять палитр на клавишах, копирование HEX, тестер шрифтов, конструктор, сброс, итоговый брендбук и печать в PDF.

## Источники
Логотип предоставлен автором проекта. Графика и иконки построены кодом (SVG, CSS). Шрифты Unbounded и Manrope — Google Fonts.


## Logo assets
The supplied original SVGs are included in `assets/logo/`. Exact-color SVG variants are generated for light, navy, turquoise and lavender display. The logo page includes live layout, color and background previews.


Review refinements: supplied vertical logo, 3-column brand base cards, 5-column 25-icon set, wave-only marks in mockups and top navigation, separate size demonstrations and glowing button hover.


## Final review adjustments
- Homepage uses the full SONORA wordmark and the contents CTA is lifted above the interactive strings.
- Section navigation links use soft filled button-like surfaces without outlines.
- The icon library retains only the 12 symbols not crossed out in the supplied review image.
- Application mockups use the full logo_name lockup instead of the standalone wave symbol.

# Задача 08: Gemini перерабатывает вид сайта

**Кому:** Gemini («Неон»), самая сильная модель с режимом рассуждения, новый чат.
**Вложения:** нет — репозиторий открытый, Gemini читает файлы по ссылкам. Если он скажет, что ссылки не открываются, владелец прикладывает архив `site/` и `docs/` (Claude соберёт по просьбе).
**Зачем:** каркас от ChatGPT ([задача 07](07-otvet.md)) работает, но вид владельцу не нравится. Gemini переделывает вид на свой вкус в рамках видения; движок и формат разворотов остаются.
**Что вернуть Claude:** все ответы Gemini целиком, по порядку. Claude раскладывает файлы, собирает сайт, смотрит в браузере, возвращает Gemini ошибки сборки и сливает в `main`.

---

## Текст для Gemini (копировать отсюда до конца файла)

~~~
Нужно переработать внешний вид сайта-учебника по физике. Сейчас сайт сделан другой моделью, и владельцу он не нравится: по его словам, это типичный «сайт от нейросети», нейрослоп, и ничего общего с его референсами в нём нет. Сделай так, как считаешь красивым и удобным, — но опираясь на референсы владельца и в рамках требований ниже.

Главное — референсы. Начни с них, до кода:
1. Открой каждую картинку из списка ниже и рассмотри её.
2. Прочитай docs/references.md: там по каждой картинке — что владельцу нравится и что нет.
3. Только потом смотри текущий код.
Главный образец подачи — «Капля с колеса» (kaplya-s-kolesa.jpg), только без «детской» крупности стрелок, шрифта и рисунков. Из Джанколи — контраст фото и схем, векторы прямо на картинке, заголовки с засечками, акцентные цвета на белом. Ещё ориентиры из references.md: развороты энциклопедий DK, технический чертёж и шкалы приборов, интерактивные статьи Бартоша Цехановского.

О проекте. Интерактивный учебник к олимпиаде МГТУ «Шаг в будущее», физика, 11 класс. Ученик проходит его сам, без учителя. Единица учебника — разворот: одна идея (приём решения) на одной длинной странице. Код открыт: https://github.com/ddphys/textbook, сайт — в папке site/.

Прочитай до начала работы:
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references.md
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/vision.md
- https://raw.githubusercontent.com/ddphys/textbook/main/site/astro.config.mjs
- https://raw.githubusercontent.com/ddphys/textbook/main/site/package.json
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Answer.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Bridge.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Criteria.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Guess.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Hints.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Model.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Progress.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Source.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Step.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Summary.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content.config.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/_shablon.mdx
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/uslovie-otryva.mdx
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/layouts/Book.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/bridge.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/lesson.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/sound.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/storage.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/index.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/progress.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/razvoroty/%5B...id%5D.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/styles/book.css
- https://raw.githubusercontent.com/ddphys/textbook/main/site/tsconfig.json

Референсы владельца — картинки (смотри обязательно):
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-1.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-2.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-3.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/instagram-cards.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/kaplya-s-kolesa.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/newtons-lab.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/trenie-pokoya.jpg

Что не меняется:
- Стек: Astro, MDX, KaTeX, TypeScript, обычный CSS. Без React, Vue, Tailwind и UI-китов.
- Имена компонентов и их параметры: по ним уже написаны шаблон для авторов и демо-разворот. Новые необязательные параметры добавлять можно.
- Логика движка и ключи localStorage (site/src/lib/storage.ts, lesson.ts): прогресс ученика не должен теряться.
- Светлая основа. Только компьютер, ширина от 1280 px, но без решений, которые помешают потом адаптации под телефон.
- Никаких запросов во внешний интернет: шрифты — локально через @fontsource (можно другие, с точной версией в package.json).
- Публикация — GitHub Pages, base = "/textbook/".

Что свободно:
- Сетка страницы, типографика, цвета, вид всех компонентов, композиция демо-разворота, рисунок модели моста.
- Палитра векторов (скорость, ускорение, сила, импульс, поле) — предложи свою, если текущая не нравится.

Обязательно учти:
- Чередование и разнообразие, а не один режим на всю страницу. Материал идёт небольшими порциями — короткий текст, живая модель, вопрос, задание, — и они разные по виду. Потом тема собирается в общую картину: широкий экран целиком, как разворот энциклопедии (иллюстрация или модель в центре, выноски вокруг). Спокойные места чередуются с насыщенными.
- Не узкая однообразная колонка статьи. Но и не «всё мелко и плотно»: размер и плотность меняются по месту.
- Не нейрослоп: без скруглённых карточек с тенью, эмодзи, градиентов-«конфеток», кнопок-«таблеток», стекла, сеток «иконка + заголовок + две строки», всего по центру.

Как вернуть. Ты не можешь запустить сборку: другой исполнитель соберёт проект и вернёт тебе ошибки, если будут. Поэтому пиши аккуратно.

1. Первое сообщение: что ты взял из каждого референса (по строке на картинку); концепция в 5–10 строках (что и почему); палитра (таблица: величина — цвет — hex), шрифты; список файлов: изменённые, новые, удалённые.
2. Затем каждый изменённый или новый файл целиком, в таком виде:

### site/src/styles/book.css
````css
<содержимое файла>
````

Путь — от корня репозитория. Четыре обратных апострофа — чтобы внутри можно было писать обычные блоки кода. Неизменённые файлы и package-lock.json не присылай.
3. Если всё не помещается в одно сообщение — остановись на границе файла и напиши «Продолжение следует: осталось <список файлов>». Я отвечу «дальше».
4. В последнем сообщении: «Все файлы отправлены», и ничего после.
~~~

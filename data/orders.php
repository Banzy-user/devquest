<?php
/**
 * Карьерная цепочка заказов.
 * language: css | html | js
 * checks проверяются в браузере по предпросмотру или содержимому редактора.
 */

$starterCss = <<<'CSS'
/* CSS сайта клиента. Меняй значения и наблюдай результат справа. */

.cta-button {
    background-color: #2563eb;
    border-radius: 6px;
    padding: 12px 20px;
    color: #ffffff;
}

.hero-title {
    font-size: 32px;
}

.hero-copy {
    color: #64748b;
}

.feature-list {
    display: block;
    gap: 0;
}

.project-grid {
    display: block;
    grid-template-columns: 1fr;
    gap: 0;
}
CSS;

return [
    [
        'id' => 'order-1', 'number' => '01', 'client' => 'Анна, кофейня «Точка»',
        'title' => 'Сделать кнопку заметнее', 'category' => 'CSS · кнопки', 'language' => 'css',
        'description' => 'На главной странице кнопка теряется на фоне сайта. Сделайте её фиолетовой и более округлой, чтобы посетители чаще нажимали на неё.',
        'brief' => 'Нужна фиолетовая кнопка с заметно скруглёнными углами. Остальной дизайн не трогайте.',
        'reward' => 80, 'xp' => 40, 'reputationGain' => 8, 'energyCost' => 12,
        'starterCode' => $starterCss,
        'hint' => 'Найди селектор .cta-button. Свойства background-color и border-radius отвечают за цвет и скругление кнопки.',
        'requiredLevel' => 1, 'requiredReputation' => 0, 'requiredUpgrades' => [],
        'learns' => ['css-color', 'css-radius'], 'reviewStars' => 5,
        'reviewText' => 'Быстро разобрался с задачей и сделал кнопку именно такой, как я просила. Спасибо!',
        'checks' => [
            ['kind' => 'computedColor', 'selector' => '.cta-button', 'property' => 'background-color', 'value' => '#7c3aed', 'label' => 'Кнопка должна быть фиолетовой.', 'hint' => 'В .cta-button измени background-color на #7c3aed.'],
            ['kind' => 'minPx', 'selector' => '.cta-button', 'property' => 'border-top-left-radius', 'value' => 16, 'label' => 'Сделай углы кнопки более круглыми (не менее 16px).', 'hint' => 'Увеличь border-radius, например до 18px.'],
        ],
    ],
    [
        'id' => 'order-2', 'number' => '02', 'client' => 'Игорь, фотостудия «Кадр»',
        'title' => 'Увеличить главный заголовок', 'category' => 'CSS · типографика', 'language' => 'css',
        'description' => 'На первом экране заголовок выглядит слишком скромно. Нужно сделать его крупнее, чтобы он стал главным элементом страницы.',
        'brief' => 'Увеличьте размер главного заголовка до 40px или больше. Не меняйте текст.',
        'reward' => 105, 'xp' => 60, 'reputationGain' => 8, 'energyCost' => 15,
        'starterCode' => $starterCss,
        'hint' => 'Найди .hero-title и измени font-size. Размер можно задавать в px, rem и других единицах.',
        'requiredLevel' => 1, 'requiredReputation' => 6, 'requiredUpgrades' => [],
        'learns' => ['css-font-size'], 'reviewStars' => 5,
        'reviewText' => 'Заголовок стал намного выразительнее. Всё аккуратно и без лишних изменений.',
        'checks' => [
            ['kind' => 'minPx', 'selector' => '.hero-title', 'property' => 'font-size', 'value' => 40, 'label' => 'Главный заголовок должен быть не меньше 40px.', 'hint' => 'В .hero-title установи font-size: 40px;'],
        ],
    ],
    [
        'id' => 'order-3', 'number' => '03', 'client' => 'Мария, студия йоги «Баланс»',
        'title' => 'Подобрать цвет описания', 'category' => 'CSS · цвет текста', 'language' => 'css',
        'description' => 'Текст под заголовком должен лучше сочетаться с новым фирменным стилем. Клиент просит спокойный зелёно-бирюзовый оттенок.',
        'brief' => 'Поменяйте цвет текста под заголовком на #0f766e.',
        'reward' => 125, 'xp' => 75, 'reputationGain' => 9, 'energyCost' => 16,
        'starterCode' => $starterCss,
        'hint' => 'У текста есть свойство color. Оно меняет цвет букв, а не фон элемента.',
        'requiredLevel' => 1, 'requiredReputation' => 14, 'requiredUpgrades' => [],
        'learns' => ['css-text-color'], 'reviewStars' => 5,
        'reviewText' => 'Очень приятный оттенок. Анна дала ваш контакт, теперь буду обращаться сама!',
        'checks' => [
            ['kind' => 'computedColor', 'selector' => '.hero-copy', 'property' => 'color', 'value' => '#0f766e', 'label' => 'Цвет описания должен быть #0f766e.', 'hint' => 'Найди .hero-copy и добавь color: #0f766e;'],
        ],
    ],
    [
        'id' => 'order-4', 'number' => '04', 'client' => 'Ольга, мастерская керамики «Глина»',
        'title' => 'Добавить ссылку для связи', 'category' => 'HTML · ссылки', 'language' => 'html',
        'description' => 'Клиенты не понимают, как связаться с мастерской. Добавьте в контактный блок ссылку на электронную почту.',
        'brief' => 'Внутри блока добавьте ссылку с классом contact-link, адресом mailto:hello@glina.test и текстом «Написать нам».',
        'reward' => 180, 'xp' => 110, 'reputationGain' => 10, 'energyCost' => 19,
        'starterCode' => <<<'HTML'
<!-- Добавь сюда ссылку <a> на почту мастерской. -->
<div class="contact-card">
    <h2>Есть вопросы о керамике?</h2>
    <p>Напишите нам, и мы поможем выбрать изделие.</p>
</div>
HTML,
        'hint' => 'HTML-элемент ссылки выглядит так: <a href="mailto:адрес" class="имя-класса">Текст ссылки</a>.',
        'requiredLevel' => 2, 'requiredReputation' => 22, 'requiredUpgrades' => [],
        'learns' => ['html-links', 'html-attributes'], 'reviewStars' => 5,
        'reviewText' => 'Ссылка работает и выглядит понятно. Теперь посетители могут написать нам прямо с сайта.',
        'checks' => [
            ['kind' => 'htmlSelector', 'selector' => '.contact-card a.contact-link', 'label' => 'В контактном блоке нужна ссылка с классом contact-link.'],
            ['kind' => 'htmlAttribute', 'selector' => '.contact-card a.contact-link', 'attribute' => 'href', 'startsWith' => 'mailto:hello@glina.test', 'label' => 'У ссылки должен быть правильный адрес почты в href.'],
        ],
    ],
    [
        'id' => 'order-5', 'number' => '05', 'client' => 'Денис, сервис ремонта «Починим»',
        'title' => 'Выровнять карточки в ряд', 'category' => 'CSS · Flexbox', 'language' => 'css',
        'description' => 'Три преимущества сервиса стоят друг под другом. Клиент хочет разместить их в один аккуратный ряд.',
        'brief' => 'Для .feature-list включите Flexbox и задайте промежуток между карточками не меньше 12px.',
        'reward' => 230, 'xp' => 135, 'reputationGain' => 10, 'energyCost' => 22,
        'starterCode' => $starterCss,
        'hint' => 'Flexbox включается свойством display: flex. Расстояние между элементами задаёт gap.',
        'requiredLevel' => 2, 'requiredReputation' => 32, 'requiredUpgrades' => [],
        'learns' => ['css-flexbox', 'css-gap'], 'reviewStars' => 5,
        'reviewText' => 'Карточки наконец стоят ровно. На телефоне и компьютере всё выглядит гораздо опрятнее.',
        'checks' => [
            ['kind' => 'computedEquals', 'selector' => '.feature-list', 'property' => 'display', 'value' => 'flex', 'label' => 'Для .feature-list нужно включить display: flex.'],
            ['kind' => 'minPx', 'selector' => '.feature-list', 'property' => 'column-gap', 'value' => 12, 'label' => 'Добавь gap не меньше 12px.', 'hint' => 'Добавь gap: 12px; в правило .feature-list.'],
        ],
    ],
    [
        'id' => 'order-6', 'number' => '06', 'client' => 'Елена, агентство недвижимости «Ключ»',
        'title' => 'Собрать сетку объектов', 'category' => 'CSS · Grid', 'language' => 'css',
        'description' => 'Карточки объектов нужно расположить в сетку из нескольких колонок, чтобы посетитель быстрее сравнивал варианты.',
        'brief' => 'Для .project-grid включите CSS Grid и сделайте минимум две колонки.',
        'reward' => 300, 'xp' => 160, 'reputationGain' => 10, 'energyCost' => 25,
        'starterCode' => $starterCss,
        'hint' => 'CSS Grid включается через display: grid. Колонки можно задать через grid-template-columns: repeat(2, 1fr).',
        'requiredLevel' => 3, 'requiredReputation' => 42, 'requiredUpgrades' => ['monitor'],
        'learns' => ['css-grid', 'css-grid-columns'], 'reviewStars' => 5,
        'reviewText' => 'Именно такая сетка нам и была нужна. Спасибо за внимательность к деталям.',
        'checks' => [
            ['kind' => 'computedEquals', 'selector' => '.project-grid', 'property' => 'display', 'value' => 'grid', 'label' => 'Для .project-grid нужно включить display: grid.'],
            ['kind' => 'minColumns', 'selector' => '.project-grid', 'property' => 'grid-template-columns', 'value' => 2, 'label' => 'В сетке должно быть не меньше двух колонок.'],
        ],
    ],
    [
        'id' => 'order-7', 'number' => '07', 'client' => 'Павел, туристический клуб «Маршрут»',
        'title' => 'Подготовить мобильную версию', 'category' => 'CSS · адаптивность', 'language' => 'css',
        'description' => 'На узком экране меню мешает заголовку. Клиент просит скрывать навигацию на мобильных устройствах.',
        'brief' => 'Добавьте media query для ширины до 600px. Внутри него скройте .preview-site-header nav через display: none.',
        'reward' => 360, 'xp' => 190, 'reputationGain' => 12, 'energyCost' => 28,
        'starterCode' => $starterCss,
        'hint' => 'Медиазапрос начинается с @media (max-width: 600px) { ... }. Внутри укажи правило для меню.',
        'requiredLevel' => 3, 'requiredReputation' => 52, 'requiredUpgrades' => ['internet'],
        'learns' => ['css-media-query', 'css-responsive'], 'reviewStars' => 5,
        'reviewText' => 'На телефоне сайт стал заметно удобнее. Буду рекомендовать вас коллегам.',
        'checks' => [
            ['kind' => 'cssPattern', 'pattern' => '@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)', 'label' => 'Добавь @media (max-width: 600px).'],
            ['kind' => 'cssPattern', 'pattern' => '\\.preview-site-header\\s+nav\\s*\\{[^}]*display\\s*:\\s*none', 'label' => 'Внутри медиазапроса скрой меню через display: none.'],
        ],
    ],
    [
        'id' => 'order-8', 'number' => '08', 'client' => 'Кирилл, онлайн-школа «Навык»',
        'title' => 'Добавить реакцию на нажатие', 'category' => 'JavaScript · события', 'language' => 'js',
        'description' => 'Кнопка на демо-странице ничего не делает. Нужно показать посетителю подтверждение после нажатия.',
        'brief' => 'Найди #demo-action, добавь обработчик click и поменяй текст #demo-status на «Сообщение отправлено!».',
        'reward' => 460, 'xp' => 230, 'reputationGain' => 12, 'energyCost' => 32,
        'starterCode' => <<<'JS'
// Найди кнопку и блок со статусом через document.querySelector.
// Добавь кнопке обработчик события click.
// При нажатии измени textContent у блока статуса.
JS,
        'hint' => 'Для реакции на действие используют addEventListener("click", callback). Элемент ищут через document.querySelector().',
        'requiredLevel' => 4, 'requiredReputation' => 64, 'requiredUpgrades' => ['laptop'],
        'learns' => ['js-query-selector', 'js-events', 'js-text-content'], 'reviewStars' => 5,
        'reviewText' => 'Кнопка теперь действительно работает. Вы быстро разобрались с JavaScript!',
        'checks' => [
            ['kind' => 'jsPattern', 'pattern' => 'querySelector\\s*\\(\\s*[\"\']#demo-action[\"\']\\s*\\)', 'label' => 'Найди кнопку через querySelector("#demo-action").'],
            ['kind' => 'jsPattern', 'pattern' => 'addEventListener\\s*\\(\\s*[\"\']click[\"\']', 'label' => 'Добавь обработчик события click.'],
            ['kind' => 'jsPattern', 'pattern' => 'Сообщение отправлено!', 'label' => 'При нажатии установи текст «Сообщение отправлено!».'],
        ],
    ],
    [
        'id' => 'order-9', 'number' => '09', 'client' => 'Наталья, магазин «Лист»',
        'title' => 'Проверить форму перед отправкой', 'category' => 'JavaScript · формы', 'language' => 'js',
        'description' => 'Форма подписки принимает пустые значения. Добавьте простую проверку и сообщение после отправки.',
        'brief' => 'Добавьте submit-обработчик для #demo-form, вызов preventDefault() и установку текста #form-status в «Спасибо за подписку!».',
        'reward' => 560, 'xp' => 280, 'reputationGain' => 12, 'energyCost' => 36,
        'starterCode' => <<<'JS'
// Получи форму #demo-form через document.querySelector.
// Добавь ей обработчик события submit.
// Внутри обработчика вызови event.preventDefault().
// Затем измени текст #form-status на «Спасибо за подписку!».
JS,
        'hint' => 'Событие отправки формы — submit. В обработчике можно отменить перезагрузку страницы через event.preventDefault().',
        'requiredLevel' => 4, 'requiredReputation' => 76, 'requiredUpgrades' => [],
        'learns' => ['js-forms', 'js-prevent-default'], 'reviewStars' => 5,
        'reviewText' => 'Форма перестала отправляться пустой. Отличная работа, оставляем вас на следующие задачи.',
        'checks' => [
            ['kind' => 'jsPattern', 'pattern' => 'querySelector\\s*\\(\\s*[\"\']#demo-form[\"\']\\s*\\)', 'label' => 'Выбери форму через querySelector("#demo-form").'],
            ['kind' => 'jsPattern', 'pattern' => 'addEventListener\\s*\\(\\s*[\"\']submit[\"\']', 'label' => 'Добавь обработчик события submit.'],
            ['kind' => 'jsPattern', 'pattern' => 'preventDefault\\s*\\(', 'label' => 'Вызови event.preventDefault(), чтобы форма не перезагружала страницу.'],
            ['kind' => 'jsPattern', 'pattern' => 'Спасибо за подписку!', 'label' => 'Установи сообщение «Спасибо за подписку!».'],
        ],
    ],
    [
        'id' => 'order-10', 'number' => '10', 'client' => 'Алексей, digital-агентство «Север»',
        'title' => 'Сделать фокус кнопок заметным', 'category' => 'CSS · доступность', 'language' => 'css',
        'description' => 'Пользователи, которые перемещаются по сайту клавиатурой, не видят, какой элемент сейчас выбран. Добавьте заметное состояние фокуса.',
        'brief' => 'Добавьте правило :focus-visible для кнопок с outline шириной минимум 2px.',
        'reward' => 700, 'xp' => 320, 'reputationGain' => 9, 'energyCost' => 40,
        'starterCode' => $starterCss,
        'hint' => 'Псевдокласс :focus-visible срабатывает, когда элемент получил фокус, например при навигации клавишей Tab.',
        'requiredLevel' => 5, 'requiredReputation' => 88, 'requiredUpgrades' => [],
        'learns' => ['css-focus-visible', 'web-accessibility'], 'reviewStars' => 5,
        'reviewText' => 'Это важная деталь доступности. Агентство готово приглашать вас в новые проекты.',
        'checks' => [
            ['kind' => 'cssPattern', 'pattern' => 'button\\s*:\\s*focus-visible|:focus-visible', 'label' => 'Добавь состояние :focus-visible.'],
            ['kind' => 'cssPattern', 'pattern' => 'outline\\s*:\\s*(2px|3px|4px|5px|[6-9]px|[1-9]\\d+px)', 'label' => 'Задай заметный outline шириной не менее 2px.'],
        ],
    ],
];

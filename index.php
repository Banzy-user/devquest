<?php
$orders = require __DIR__ . '/data/orders.php';
$shopItems = require __DIR__ . '/data/shop.php';
$lessons = require __DIR__ . '/data/lessons.php';

$gameData = [
    'orders' => $orders,
    'shopItems' => $shopItems,
    'lessons' => $lessons,
    'initialState' => [
        'character' => 'anton',
        'nickname' => 'Фрилансер',
        'avatarData' => '',
        'characterChosen' => false,
        'phoneRestDay' => 1,
        'phoneRestsUsed' => 0,
        'money' => 120,
        'totalEarned' => 0,
        'careerXp' => 0,
        'reputation' => 0,
        'day' => 1,
        'energy' => 70,
        'hunger' => 70,
        'completedOrders' => [],
        'unlockedOrders' => ['order-1'],
        'activeOrderId' => 'order-1',
        'drafts' => (object) [],
        'purchases' => (object) [],
        'upgrades' => (object) [],
        'learnedSkills' => [],
        'reviews' => [],
        'messages' => [
            ['id' => 'msg-1', 'client' => 'Система', 'day' => 1, 'text' => 'Добро пожаловать на фриланс! Первые клиенты уже могут написать тебе. Выполняй заказы, учись и следи за репутацией.', 'unread' => true, 'resolved' => true, 'choices' => []],
        ],
        'storyFlags' => (object) [],
        'nextMessageId' => 2,
        'activity' => [
            ['text' => 'Ты закончил колледж и получил первый шанс на фрилансе.', 'day' => 1],
        ],
    ],
];

$jsonFlags = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT;
?>
<!doctype html>
<html lang="ru">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#171716">
    <title>DevQuest</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>

<div class="app-shell editorial-shell">
    <aside class="sidebar editorial-sidebar">
        <a class="brand" href="#home" aria-label="На главную"><span class="brand-mark">✳</span><span><strong>DevQuest</strong><small>УЧИСЬ СОЗДАВАТЬ САЙТЫ</small></span></a>
        <nav class="main-nav" aria-label="Основная навигация">
            <button class="nav-link active" data-screen="dashboard"><span class="nav-index">00</span> Главная</button>
            <button class="nav-link" data-screen="orders"><span class="nav-index">01</span> Заказы <i id="nav-order-count">1</i></button>
            <button class="nav-link" data-screen="work"><span class="nav-index">02</span> Редактор</button>
            <button class="nav-link" data-screen="learning"><span class="nav-index">03</span> Уроки</button>
            <button class="nav-link" data-screen="inbox"><span class="nav-index">04</span> Сообщения <i id="nav-message-count">1</i></button>
            <button class="nav-link" data-screen="shop"><span class="nav-index">05</span> Магазин</button>
            <button class="nav-link" data-screen="profile"><span class="nav-index">06</span> Профиль</button>
        </nav>
        <div class="sidebar-bottom"><div class="sidebar-note"><span class="eyebrow">ПОЛЕЗНО ЗНАТЬ</span><p>Сначала прочитай задачу. Затем измени код и проверь результат.</p></div><div class="save-status"><span class="save-dot"></span><span id="save-status-text">Сохранение включено</span></div></div>
    </aside>

    <main class="main-area">
        <header class="topbar">
            <div>
                <div class="eyebrow">ТВОЯ ФРИЛАНС-КАРЬЕРА · ДЕНЬ 1</div>
                <h1 id="page-title">Обзор карьеры</h1>
            </div>
            <div class="topbar-stats">
                <div class="top-stat money-stat"><span>Баланс</span><strong id="top-money">120 ₽</strong></div>
                <div class="top-stat"><span>День</span><strong id="top-day">1</strong></div>
                <div class="top-stat"><span>Уровень</span><strong id="top-level">1</strong></div>
                <div class="top-stat"><span>Репутация</span><strong id="top-reputation">0</strong></div>
            </div>
        </header>

        <section class="screen active" id="screen-dashboard">
            <div class="welcome-banner">
                <div class="welcome-copy">
                    <span class="pill pill-light">ПЕРВАЯ ГЛАВА · 2026</span>
                    <h2>УЧИСЬ КОДУ.<br><em>ЗАРАБАТЫВАЙ.</em></h2>
                    <p>Выполняй заказы, учись писать код и получай оплату. Начни с простых правок и постепенно переходи к большим проектам.</p>
                    <button class="btn btn-light" data-action="open-current-order">ПОСМОТРЕТЬ ПЕРВЫЙ ЗАКАЗ <span>↗</span></button>
                </div>
                <div class="welcome-art" aria-hidden="true">
                    <div class="art-window">
                        <div class="art-window-top"><i></i><i></i><i></i><span>my-first-project.css</span></div>
                        <div class="art-code"><b>.future</b> {<br>&nbsp;&nbsp;color: <strong>#7c3aed</strong>;<br>&nbsp;&nbsp;income: <strong>growing</strong>;<br>}</div>
                        <div class="art-cursor">▍</div>
                    </div>
                    <div class="art-bubble">FIELD NOTES / 001</div>
                </div>
            </div>

            <div class="section-heading"><div><span class="eyebrow">ТВОИ ДАННЫЕ</span><h2>Твои показатели</h2></div><span class="muted small-text">Следи за деньгами, энергией и сытостью.</span></div>
            <article class="panel career-progress-panel"><div class="career-progress-head"><div><span class="eyebrow">ТВОЙ УРОВЕНЬ</span><strong id="dash-career-title">Начинающий верстальщик</strong></div><span class="career-xp" id="dash-career-xp">0 XP</span></div><div class="meter career-meter"><span id="career-meter" style="width:0%"></span></div><div class="career-progress-foot"><span id="career-next-level">До следующего уровня: 100 XP</span><span><b id="dash-reputation">0</b> / 100 репутации</span></div></article>
            <div class="resource-grid">
                <article class="resource-card">
                    <div class="resource-top"><span class="resource-icon purple">RUB</span><span class="resource-label">Деньги</span></div>
                    <strong class="resource-value" id="dash-money">120 ₽</strong>
                    <div class="resource-foot"><span>Аренда за день: 25 ₽</span><span class="mini-tag">Бюджет</span></div>
                </article>
                <article class="resource-card">
                    <div class="resource-top"><span class="resource-icon orange">EN</span><span class="resource-label">Энергия</span></div>
                    <strong class="resource-value" id="dash-energy">70 / 100</strong>
                    <div class="meter"><span id="energy-meter" style="width:70%"></span></div>
                    <div class="resource-foot"><span>Восстанавливается после сна</span></div>
                </article>
                <article class="resource-card">
                    <div class="resource-top"><span class="resource-icon green">HP</span><span class="resource-label">Сытость</span></div>
                    <strong class="resource-value" id="dash-hunger">70 / 100</strong>
                    <div class="meter hunger-meter"><span id="hunger-meter" style="width:70%"></span></div>
                    <div class="resource-foot"><span>Покупай еду в магазине</span></div>
                </article>
                <article class="resource-card day-card">
                    <div class="resource-top"><span class="resource-icon blue">DAY</span><span class="resource-label">Сегодня</span></div>
                    <strong class="resource-value" id="dash-day">День 1</strong>
                    <div class="resource-foot"><span>Аренда спишется в конце дня</span></div>
                    <button class="text-button" data-action="end-day">Завершить день →</button>
                </article>
            </div>

            <div class="dashboard-bottom">
                <article class="panel next-order-panel">
                    <div class="panel-heading"><div><span class="eyebrow">СЛЕДУЮЩИЙ ЗАКАЗ</span><h3>Доступный заказ</h3></div><span class="status status-open" id="dash-order-status">Доступен</span></div>
                    <div id="dashboard-order-content"></div>
                </article>
                <article class="panel activity-panel">
                    <div class="panel-heading"><div><span class="eyebrow">ХРОНИКА</span><h3>Что произошло</h3></div></div>
                    <div class="activity-list" id="activity-list"></div>
                </article>
            </div>
        </section>

        <section class="screen" id="screen-orders">
            <div class="screen-intro"><div><span class="eyebrow">РАБОТА ОТ КЛИЕНТОВ</span><h2>Выбор заказа</h2><p>Выбери доступный заказ. Перед началом посмотри задачу, оплату и сложность.</p></div><div class="order-counter"><strong id="orders-done-count">0 / 50</strong><span>выполнено</span></div></div>
            <div class="order-filters" aria-label="Фильтр заказов"><button class="order-filter active" data-order-filter="all">Все заказы</button><button class="order-filter" data-order-filter="available">Доступные</button><button class="order-filter" data-order-filter="locked">Будущие</button><button class="order-filter" data-order-filter="completed">Выполненные</button><button class="order-filter" data-order-filter="easy">Лёгкие</button><button class="order-filter" data-order-filter="medium">Средние</button><button class="order-filter" data-order-filter="hard">Сложные</button></div>
            <div class="orders-list project-gallery" id="orders-list"></div>
        </section>

        <section class="screen" id="screen-work">
            <div class="screen-intro work-intro"><div><span class="eyebrow">ВЫПОЛНЕНИЕ ЗАКАЗА</span><h2>Редактор кода</h2><p id="work-intro-description">Измени код и посмотри, как изменился сайт.</p></div><div class="editor-file-badge"><span class="file-icon">{ }</span><span><strong id="editor-file-name">style.css</strong><small id="editor-file-description">Файл клиента</small></span></div></div>
            <div class="work-layout">
                <div class="work-left">
                    <article class="panel client-brief" id="client-brief">
                        <div class="brief-top"><div class="client-avatar" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#d5c9b5"/><path d="M8 32c2-9 7-13 12-13s10 4 12 13" fill="#655e53"/><circle cx="20" cy="14" r="7" fill="#f0e9dc"/></svg></div><div class="brief-client"><strong id="brief-client-name">Анна, кофейня «Точка»</strong><small>Новый клиент · веб-заказ</small></div><span class="status status-open">Новый заказ</span></div>
                        <h3 id="brief-title">Сделать кнопку заметнее</h3>
                        <p id="brief-description">На главной странице кнопка теряется на фоне сайта.</p>
                        <div class="brief-requirement"><span>ЗАДАНИЕ КЛИЕНТА</span><p id="brief-requirement-text">Нужна фиолетовая кнопка с заметно скруглёнными углами.</p></div>
                        <div class="brief-meta"><span>Оплата: <strong id="brief-reward">80 ₽</strong></span><span>Энергия: <strong id="brief-energy">12 EN</strong></span></div>
                    </article>

                    <article class="editor-panel">
                        <div class="editor-toolbar"><div class="editor-tab active"><span class="tab-dot"></span> <span id="editor-tab-name">style.css</span></div><div class="editor-mode" id="editor-mode-label">CSS · редактирование</div></div>
                        <div class="editor-body">
                            <div class="line-numbers" id="line-numbers">1<br>2<br>3<br>4<br>5<br>6<br>7<br>8</div>
                            <textarea id="code-editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Редактор кода" placeholder="Напиши код здесь..."></textarea>
                        </div>
                        <div class="editor-footer"><span><i class="live-dot"></i> Автопредпросмотр включён</span><span id="editor-char-count">0 символов</span></div>
                        <div class="editor-actions"><button class="btn btn-ghost" data-action="reset-code">Сбросить код</button><button class="btn btn-primary" data-action="check-order">Проверить работу <span>→</span></button></div>
                        <div class="editor-feedback" id="editor-feedback" aria-live="polite"></div>
                    </article>
                </div>

                <div class="work-right">
                    <article class="preview-panel">
                        <div class="preview-toolbar"><div><span class="eyebrow">LIVE PREVIEW</span><strong>Предпросмотр сайта</strong></div><span class="preview-device">▣ Desktop</span></div>
                        <div class="preview-stage" id="preview-mount" aria-label="Предпросмотр сайта клиента">
                            <div class="preview-placeholder">Загрузка предпросмотра…</div>
                        </div>
                        <div class="preview-caption"><span><i class="live-dot"></i> Изменения видны сразу</span><span>client-site.local</span></div>
                    </article>
                    <article class="hint-panel"><span class="hint-bulb" aria-hidden="true">i</span><div><strong>Подсказка новичку</strong><p id="work-hint">Найди селектор .cta-button. Свойства внутри фигурных скобок отвечают за внешний вид кнопки.</p></div></article>
                </div>
            </div>
        </section>

        <section class="screen" id="screen-learning">
            <div class="screen-intro"><div><span class="eyebrow">УЧИСЬ НА РЕАЛЬНЫХ ЗАДАЧАХ</span><h2>Твоя мастерская знаний</h2><p>Уроки открываются вместе с новыми заказами. Сначала разбираешь понятие, затем закрепляешь его на практике.</p></div><div class="order-counter"><strong id="lessons-mastered-count">0</strong><span>освоено</span></div></div>
            <div class="learning-track" id="learning-track"></div>
        </section>

        <section class="screen" id="screen-inbox">
            <div class="screen-intro"><div><span class="eyebrow">КЛИЕНТЫ И РЕПУТАЦИЯ</span><h2>Сообщения</h2><p>Здесь появляются отзывы, рекомендации и предложения клиентов. Иногда придётся выбирать, соглашаться ли на срочную работу.</p></div><div class="order-counter"><strong id="inbox-unread-count">0</strong><span>новых</span></div></div>
            <div class="inbox-list" id="inbox-list"></div>
        </section>

        <section class="screen" id="screen-shop">
            <div class="screen-intro"><div><span class="eyebrow">БЫТ И РАЗВИТИЕ</span><h2>Магазин и жизнь</h2><p>Распоряжайся доходом: энергия, питание, инструменты и обучение.</p></div><div class="wallet-chip">В кошельке <strong id="shop-money">120 ₽</strong></div></div>
            <div class="life-notice"><span class="notice-mark">NOTE</span><div><strong>Ежедневные расходы</strong><p>Аренда — 25 ₽ за день. С интернетом добавляется 8 ₽ за обслуживание. Сытость уменьшается, а сон восстанавливает энергию.</p></div></div>
            <div class="shop-grid" id="shop-grid"></div>
        </section>

        <section class="screen" id="screen-profile">
            <div class="screen-intro"><div><span class="eyebrow">ТВОЙ ПУТЬ</span><h2>Профиль фрилансера</h2><p>С нуля — не значит навсегда. Каждая небольшая задача добавляет уверенности.</p></div></div>
            <div class="profile-grid">
                <article class="panel profile-card">
                    <div class="profile-identity"><div class="profile-avatar-large" id="profile-avatar-preview"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#292724"/><circle cx="60" cy="43" r="19" fill="#c9c1b2"/><path d="M23 104c4-24 18-36 37-36s33 12 37 36" fill="#8f897d"/><path d="M41 39c4-23 36-25 41 0-9-8-28-9-41 0" fill="#45413c"/></svg></div>
                    <div class="profile-identity-copy"><span class="level-chip" id="profile-level-chip">УРОВЕНЬ 1</span><h3 id="profile-career-name">Начинающий верстальщик</h3><p id="profile-nickname-label">Фрилансер</p></div></div>
                    <form class="profile-edit" id="profile-edit-form">
                        <label for="profile-nickname-input">Твой ник</label>
                        <input id="profile-nickname-input" name="nickname" maxlength="20" autocomplete="nickname" placeholder="Например, pixeldev">
                        <label for="profile-avatar-input">Аватарка</label>
                        <input id="profile-avatar-input" name="avatar" type="file" accept="image/png,image/jpeg,image/webp,image/gif">
                        <small>Изображение до 1 МБ. Оно останется в сохранении этого браузера.</small>
                        <button class="btn btn-primary" type="submit">Сохранить профиль</button>
                    </form>
                    <div class="profile-stats"><div><strong id="profile-completed">0</strong><span>заказов</span></div><div><strong id="profile-earned">0 ₽</strong><span>заработано</span></div><div><strong id="profile-day">1</strong><span>день в игре</span></div></div><div class="profile-reputation"><strong id="profile-reputation">0 / 100</strong><span>репутация клиентов</span><div class="meter"><span id="profile-reputation-meter" style="width:0%"></span></div></div></article>
                <article class="panel skills-card"><div class="panel-heading"><div><span class="eyebrow">ТВОЯ СТУДИЯ</span><h3>Рабочее место</h3></div></div><div id="profile-upgrades" class="upgrade-list"></div></article>
            </div>
            <article class="panel completed-panel"><div class="panel-heading"><div><span class="eyebrow">ПОРТФОЛИО</span><h3>Выполненные заказы</h3></div></div><div id="profile-completed-list" class="completed-list"></div></article>
            <article class="panel reviews-panel"><div class="panel-heading"><div><span class="eyebrow">СЛОВА КЛИЕНТОВ</span><h3>Отзывы</h3></div></div><div class="reviews-list" id="profile-reviews-list"></div></article>
            <div class="profile-tools"><button class="btn btn-ghost" data-action="export-save">Скачать сохранение</button><button class="btn btn-danger-ghost" data-action="reset-save">Начать заново</button></div>
        </section>

        <footer class="app-footer"><span>DevQuest <span class="footer-dot">·</span> учебная игровая платформа</span><span>Прогресс хранится в этом браузере</span></footer>
    </main>
</div>

<template id="preview-template">
    <article class="preview-site">
        <header class="preview-site-header"><div class="preview-logo"><span class="preview-logo-mark">●</span> studio<span>web</span></div><nav><span>Главная</span><span>Услуги</span><span>Контакты</span></nav></header>
        <section class="preview-hero">
            <div class="preview-eyebrow">СОЗДАЁМ ЦИФРОВЫЕ ВПЕЧАТЛЕНИЯ</div>
            <h1 class="hero-title">Твой сайт —<br>твои правила.</h1>
            <p class="hero-copy">Помогаем небольшим брендам выглядеть уверенно в интернете. Просто, красиво и с заботой о деталях.</p>
            <button class="cta-button" type="button">Обсудить проект <span>↗</span></button>
        </section>
        <section class="preview-extra">
            <div class="preview-section-title">Почему выбирают нас</div>
            <div class="feature-list">
                <article class="feature-card"><b>01</b><strong>Понятно</strong><p>Объясняем каждый шаг проекта.</p></article>
                <article class="feature-card"><b>02</b><strong>Бережно</strong><p>Внимательны к деталям и срокам.</p></article>
                <article class="feature-card"><b>03</b><strong>Надёжно</strong><p>Остаёмся на связи после запуска.</p></article>
            </div>
            <div class="preview-section-title">Наши проекты</div>
            <div class="project-grid">
                <article class="project-card"><div class="preview-project-art art-one"></div><b>Кофейня</b><small>Сайт-визитка</small></article>
                <article class="project-card"><div class="preview-project-art art-two"></div><b>Студия йоги</b><small>Лендинг</small></article>
                <article class="project-card"><div class="preview-project-art art-three"></div><b>Мастерская</b><small>Каталог</small></article>
            </div>
            <div class="html-slot"></div>
            <section class="js-demo">
                <div class="preview-section-title">Интерактивный пример</div>
                <button class="demo-action" id="demo-action" type="button">Нажми меня</button>
                <p class="demo-status" id="demo-status">Пока ничего не произошло.</p>
                <form id="demo-form" class="demo-form">
                    <label for="demo-email">Твой email</label><input id="demo-email" type="email" placeholder="name@example.test">
                    <button type="submit">Подписаться</button>
                    <p class="demo-status" id="form-status">Форма ещё не отправлена.</p>
                </form>
            </section>
        </section>
        <div class="preview-bottom"><span>01 / 03</span><span>Дизайн начинается с идеи</span></div>
    </article>
</template>

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>window.GAME_DATA = <?= json_encode($gameData, $jsonFlags) ?>;</script>
<script src="assets/js/game.js" defer></script>
</body>
</html>

(() => {
    'use strict';

    const DATA = window.GAME_DATA;
    const CORE_ORDER_COUNT = DATA.orders.length;
    const STORAGE_KEY = 'freelance-from-zero-save-v1'; // сохраняем совместимость с первой версией
    const SAVE_VERSION = 2;
    const DAILY_RENT = 25;
    const DAILY_INTERNET_FEE = 8;
    const DAILY_HUNGER_LOSS = 18;
    const DAILY_REST = 45;
    let lessonScrambleTimer = null;
    const SCRAMBLE_CHARS = '▓▒░#%&@!?<>/\\\\+=*';

    const CAREER_LEVELS = [
        { level: 1, xp: 0, name: 'Стажёр', title: 'Начинающий верстальщик' },
        { level: 2, xp: 100, name: 'Ученик', title: 'Младший веб-разработчик' },
        { level: 3, xp: 390, name: 'Junior', title: 'Junior frontend-разработчик' },
        { level: 4, xp: 720, name: 'Фрилансер', title: 'Самостоятельный фрилансер' },
        { level: 5, xp: 950, name: 'Профи', title: 'Уверенный веб-разработчик' },
    ];

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    // Небольшие процедурные проекты: задания собираются из проверенных учебных шаблонов,
    // но получают отдельного клиента, бриф, сложность и растущую оплату.
    function generateSideContracts() {
        const specs = [
            { id:'generated-01', source:'order-5', number:'11', client:"Мария, мастерская «Линия»", title:"Собрать блок преимуществ", category:"CSS · Flexbox", brief:"Расположи карточки в ряд с одинаковым промежутком между ними.", description:"Небольшой бренд хочет показать преимущества услуги в аккуратном горизонтальном блоке.", requiredLevel:2, requiredReputation:24, kind:'flexBasic' },
            { id:'generated-02', source:'order-7', number:'12', client:"Роман, журнал «Север»", title:"Подготовить мобильное меню", category:"CSS · адаптивность", brief:"Добавь медиазапрос, который скрывает широкую навигацию на узком экране.", description:"Редакционный сайт должен оставаться удобным на небольших экранах.", requiredLevel:3, requiredReputation:48, kind:'mobileMenu' },
            { id:'generated-03', source:'order-8', number:'13', client:"Вера, сервис «Лекторий»", title:"Добавить действие кнопке", category:"JavaScript · события", brief:"Найди кнопку и добавь обработчик click, который меняет текст статуса.", description:"На странице регистрации нужна простая реакция на нажатие кнопки.", requiredLevel:4, requiredReputation:68, kind:'jsClickMessage' },
            { id:'generated-04', source:'order-1', number:'14', client:"Анна, кофейня «Молоко»", title:"Белая кнопка для светлого блока", category:"CSS · кнопки · светлая", brief:"Сделай кнопку белой (#ffffff), а текст тёмным (#171716).", description:"Светлая секция сайта требует спокойного CTA.", requiredLevel:1, requiredReputation:8, kind:'buttonWhite' },
            { id:'generated-05', source:'order-1', number:'15', client:"Илья, фотолаборатория «Кадр»", title:"Чёрная кнопка для контраста", category:"CSS · кнопки · тёмная", brief:"Задай кнопке фон #171716 и белый текст #ffffff.", description:"Клиент хочет строгую чёрную кнопку с белой надписью.", requiredLevel:1, requiredReputation:8, kind:'buttonBlack' },
            { id:'generated-06', source:'order-1', number:'16', client:"Денис, сервис «Ремонт+»", title:"Кнопка с компактными углами", category:"CSS · кнопки · форма", brief:"Установи border-radius от 2 до 5px.", description:"Кнопка должна выглядеть собранно, без сильного скругления.", requiredLevel:1, requiredReputation:16, kind:'buttonCompact' },
            { id:'generated-07', source:'order-1', number:'17', client:"Вера, пекарня «Тёплый хлеб»", title:"Тёмная кнопка с золотым текстом", category:"CSS · кнопки · палитра", brief:"Фон #202020, цвет текста #d6b66b.", description:"Нужно выделить действие сдержанным золотистым оттенком.", requiredLevel:2, requiredReputation:22, kind:'buttonGold' },
            { id:'generated-08', source:'order-1', number:'18', client:"Роман, журнал «Поле»", title:"Белая кнопка с тонкой рамкой", category:"CSS · кнопки · светлая", brief:"Фон #ffffff, текст #171716 и border: 1px solid #171716.", description:"Белая кнопка теряется на светлом фоне. Добавь тёмную рамку.", requiredLevel:2, requiredReputation:25, kind:'buttonWhiteBorder' },
            { id:'generated-09', source:'order-2', number:'19', client:"Мила, издательство «Строка»", title:"Увеличить заголовок до 48px", category:"CSS · типографика", brief:"Для .hero-title установи font-size не меньше 48px.", description:"Заголовок должен стать выразительнее на первом экране.", requiredLevel:1, requiredReputation:12, kind:'title48' },
            { id:'generated-10', source:'order-2', number:'20', client:"Пётр, архитектурное бюро", title:"Сделать заголовок компактнее", category:"CSS · типографика", brief:"Установи font-size для .hero-title не больше 30px.", description:"В макете заголовок занимает слишком много места.", requiredLevel:2, requiredReputation:24, kind:'titleCompact' },
            { id:'generated-11', source:'order-3', number:'21', client:"Нина, цветочная «Мята»", title:"Тёмно-зелёный текст описания", category:"CSS · цвет текста", brief:"Для .hero-copy установи color: #166534.", description:"Текст описания должен быть тёмно-зелёным.", requiredLevel:1, requiredReputation:15, kind:'copyGreen' },
            { id:'generated-12', source:'order-3', number:'22', client:"Глеб, студия «Север»", title:"Графитовый текст описания", category:"CSS · цвет текста", brief:"Для .hero-copy установи color: #333333.", description:"Клиент выбрал нейтральную графитовую палитру.", requiredLevel:1, requiredReputation:18, kind:'copyGraphite' },
            { id:'generated-13', source:'order-3', number:'23', client:"Лиза, бренд «Луна»", title:"Приглушённый серый текст", category:"CSS · цвет текста", brief:"Для .hero-copy установи color: #777777.", description:"Второстепенный текст должен быть менее контрастным.", requiredLevel:2, requiredReputation:27, kind:'copyGray' },
            { id:'generated-14', source:'order-5', number:'24', client:"Саша, сервис «Доставка рядом»", title:"Разнести карточки по краям", category:"CSS · Flexbox", brief:"Для .feature-list включи flex и justify-content: space-between.", description:"Карточки должны равномерно распределиться по ширине.", requiredLevel:2, requiredReputation:30, kind:'flexBetween' },
            { id:'generated-15', source:'order-5', number:'25', client:"Юля, школа танцев «Ритм»", title:"Выровнять карточки по центру", category:"CSS · Flexbox", brief:"Для .feature-list включи flex и justify-content: center.", description:"Блок должен располагать карточки по центру строки.", requiredLevel:2, requiredReputation:32, kind:'flexCenter' },
            { id:'generated-16', source:'order-5', number:'26', client:"Тимур, клиника «Пульс»", title:"Сделать вертикальный список", category:"CSS · Flexbox", brief:"Для .feature-list включи flex-direction: column.", description:"На узком блоке карточки должны идти колонкой.", requiredLevel:2, requiredReputation:34, kind:'flexColumn' },
            { id:'generated-17', source:'order-5', number:'27', client:"Ася, магазин «Керамика»", title:"Добавить промежуток 24px", category:"CSS · Flexbox · gap", brief:"Добавь gap не меньше 24px для .feature-list.", description:"Карточки слиплись друг с другом.", requiredLevel:2, requiredReputation:36, kind:'flexGap24' },
            { id:'generated-18', source:'order-6', number:'28', client:"Эдик, агентство «План»", title:"Сетка из трёх колонок", category:"CSS · Grid", brief:"Для .project-grid включи grid и repeat(3, 1fr).", description:"Каталог должен показывать три равные колонки.", requiredLevel:3, requiredReputation:42, kind:'gridThree' },
            { id:'generated-19', source:'order-6', number:'29', client:"Света, магазин «Камень»", title:"Сетка из двух колонок", category:"CSS · Grid", brief:"Для .project-grid включи grid и минимум две колонки.", description:"На странице каталога нужно ровно две колонки.", requiredLevel:2, requiredReputation:38, kind:'gridTwo' },
            { id:'generated-20', source:'order-6', number:'30', client:"Вадим, фотостудия «Объектив»", title:"Промежутки в сетке 20px", category:"CSS · Grid · gap", brief:"Для .project-grid установи gap не меньше 20px.", description:"Карточкам в сетке нужно больше воздуха.", requiredLevel:3, requiredReputation:45, kind:'gridGap20' },
            { id:'generated-21', source:'order-7', number:'31', client:"Катя, медиа «Город»", title:"Скрыть меню на телефоне", category:"CSS · адаптивность", brief:"Добавь @media max-width 600px и display:none для меню.", description:"На маленьком экране навигация должна исчезать.", requiredLevel:2, requiredReputation:40, kind:'mobileMenu' },
            { id:'generated-22', source:'order-7', number:'32', client:"Артур, сервис «Такси+»", title:"Перестроить сетку на одну колонку", category:"CSS · адаптивность", brief:"В медиазапросе до 600px задай .project-grid одну колонку.", description:"На телефоне карточки должны идти друг под другом.", requiredLevel:3, requiredReputation:48, kind:'mobileGrid' },
            { id:'generated-23', source:'order-7', number:'33', client:"Маша, журнал «Комната»", title:"Уменьшить заголовок на телефоне", category:"CSS · адаптивность", brief:"В медиазапросе установи .hero-title font-size: 28px или меньше.", description:"На мобильном заголовок не должен переполнять экран.", requiredLevel:3, requiredReputation:50, kind:'mobileTitle' },
            { id:'generated-24', source:'order-7', number:'34', client:"Олег, кафе «Порт»", title:"Добавить мобильные отступы", category:"CSS · адаптивность", brief:"В медиазапросе задай padding для .preview-site не меньше 12px.", description:"На телефоне контент слишком близко к краям.", requiredLevel:3, requiredReputation:52, kind:'mobilePadding' },
            { id:'generated-25', source:'order-4', number:'35', client:"Ирина, галерея «Белый зал»", title:"Добавить ссылку на каталог", category:"HTML · ссылки", brief:"Добавь ссылку class=\"contact-link\" с href=\"/catalog\".", description:"Нужна ссылка на каталог в контактном блоке.", requiredLevel:2, requiredReputation:30, kind:'htmlCatalog' },
            { id:'generated-26', source:'order-4', number:'36', client:"Стас, мастерская «Дерево»", title:"Добавить ссылку на телефон", category:"HTML · ссылки", brief:"Добавь ссылку с href=\"tel:+79990000000\".", description:"Посетитель должен звонить в мастерскую одним нажатием.", requiredLevel:2, requiredReputation:32, kind:'htmlPhone' },
            { id:'generated-27', source:'order-4', number:'37', client:"Алина, студия «Кадр»", title:"Добавить ссылку на соцсеть", category:"HTML · ссылки", brief:"Добавь ссылку с href=\"https://example.test/social\" и текстом «Мы в сети».", description:"Клиент хочет вести посетителей в социальную сеть.", requiredLevel:2, requiredReputation:34, kind:'htmlSocial' },
            { id:'generated-28', source:'order-4', number:'38', client:"Федя, мастерская «Маяк»", title:"Добавить кнопку-ссылку", category:"HTML · атрибуты", brief:"Добавь элемент a с классом contact-link и атрибутом target=\"_blank\".", description:"Ссылка на партнёра должна открываться в новой вкладке.", requiredLevel:3, requiredReputation:42, kind:'htmlTarget' },
            { id:'generated-29', source:'order-8', number:'39', client:"Вика, сервис «Запись»", title:"Показать подтверждение клика", category:"JavaScript · события", brief:"Добавь click для #demo-action и текст «Готово!».", description:"Кнопка записи должна подтверждать нажатие.", requiredLevel:3, requiredReputation:48, kind:'jsClickDone' },
            { id:'generated-30', source:'order-8', number:'40', client:"Егор, портал «Событие»", title:"Переключать текст кнопки", category:"JavaScript · события", brief:"При клике по #demo-action поменяй его textContent на «Выбрано».", description:"После нажатия кнопка должна показать новое состояние.", requiredLevel:3, requiredReputation:52, kind:'jsClickText' },
            { id:'generated-31', source:'order-8', number:'41', client:"Лена, сайт «Курсы»", title:"Скрывать уведомление по клику", category:"JavaScript · DOM", brief:"Найди #demo-status и скрой его после клика по кнопке.", description:"После нажатия ненужное уведомление должно исчезать.", requiredLevel:4, requiredReputation:62, kind:'jsHideStatus' },
            { id:'generated-32', source:'order-9', number:'42', client:"Илья, клуб «Читатель»", title:"Отменить перезагрузку формы", category:"JavaScript · формы", brief:"Для #demo-form добавь submit и preventDefault().", description:"Форма должна обрабатываться без перезагрузки страницы.", requiredLevel:3, requiredReputation:55, kind:'jsPrevent' },
            { id:'generated-33', source:'order-9', number:'43', client:"Марта, школа «Профи»", title:"Показать успешную отправку", category:"JavaScript · формы", brief:"При submit установи #form-status в «Заявка отправлена».", description:"После отправки формы нужно показать подтверждение.", requiredLevel:4, requiredReputation:64, kind:'jsFormSuccess' },
            { id:'generated-34', source:'order-9', number:'44', client:"Рита, рассылка «Письмо»", title:"Проверить пустое поле", category:"JavaScript · формы", brief:"Добавь проверку значения #demo-email и сообщение «Введите email».", description:"Необходимо предупредить пользователя о пустом email.", requiredLevel:4, requiredReputation:68, kind:'jsEmailCheck' },
            { id:'generated-35', source:'order-10', number:'45', client:"Сергей, сервис «Доступ»", title:"Контур фокуса 3px", category:"CSS · доступность", brief:"Добавь :focus-visible с outline шириной 3px.", description:"Фокус клавиатуры должен быть заметным.", requiredLevel:3, requiredReputation:58, kind:'focusThree' },
            { id:'generated-36', source:'order-10', number:'46', client:"Оля, портал «Город»", title:"Увеличить контраст фокуса", category:"CSS · доступность", brief:"Для :focus-visible задай outline: 4px solid #d97706.", description:"Контур фокуса должен быть хорошо различим.", requiredLevel:4, requiredReputation:70, kind:'focusAmber' },
            { id:'generated-37', source:'order-5', number:'47', client:"Никита, магазин «Лампа»", title:"Разрешить перенос карточек", category:"CSS · Flexbox", brief:"Для .feature-list включи flex-wrap: wrap и gap от 12px.", description:"Карточки должны переноситься на следующую строку.", requiredLevel:3, requiredReputation:56, kind:'flexWrap' },
            { id:'generated-38', source:'order-6', number:'48', client:"Даша, каталог «Предметы»", title:"Сделать адаптивные колонки Grid", category:"CSS · Grid", brief:"Используй repeat(auto-fit, minmax(160px, 1fr)).", description:"Число колонок должно подстраиваться под ширину блока.", requiredLevel:4, requiredReputation:72, kind:'gridAutoFit' },
            { id:'generated-39', source:'order-2', number:'49', client:"Павел, журнал «Фокус»", title:"Выделить заголовок курсивом", category:"CSS · типографика", brief:"Для .hero-title задай font-style: italic.", description:"Заголовок должен получить редакционный характер.", requiredLevel:2, requiredReputation:28, kind:'titleItalic' },
            { id:'generated-40', source:'order-3', number:'50', client:"Женя, бренд «Тихо»", title:"Сделать описание темнее", category:"CSS · цвет текста", brief:"Для .hero-copy установи color: #222222.", description:"Текст должен быть темнее для лучшей читаемости.", requiredLevel:2, requiredReputation:29, kind:'copyDark' }
        ];
        const checkSets = {
            buttonWhite: [['computedColor','.cta-button','background-color','#ffffff'],['computedColor','.cta-button','color','#171716']],
            buttonBlack: [['computedColor','.cta-button','background-color','#171716'],['computedColor','.cta-button','color','#ffffff']],
            buttonOutline: [['computedColor','.cta-button','background-color','rgba(0, 0, 0, 0)'],['computedColor','.cta-button','color','#252525'],['cssPattern',null,null,null,String.raw`border\s*:\s*2px\s+solid\s+#252525`]],
            buttonTerracotta: [['computedColor','.cta-button','background-color','#b45336'],['computedColor','.cta-button','color','#ffffff']],
            buttonPill: [['minPx','.cta-button','border-top-left-radius',28]],
            buttonCompact: [['cssPattern',null,null,null,String.raw`border-radius\s*:\s*[2-5]px`]],
            buttonGold: [['computedColor','.cta-button','background-color','#202020'],['computedColor','.cta-button','color','#d6b66b']],
            buttonWhiteBorder: [['computedColor','.cta-button','background-color','#ffffff'],['computedColor','.cta-button','color','#171716'],['cssPattern',null,null,null,String.raw`border\s*:\s*1px\s+solid\s+#171716`]],
            title48: [['minPx','.hero-title','font-size',48]], titleCompact: [['maxPx','.hero-title','font-size',30]],
            copyGreen: [['computedColor','.hero-copy','color','#166534']], copyGraphite: [['computedColor','.hero-copy','color','#333333']], copyGray: [['computedColor','.hero-copy','color','#777777']], copyDark: [['computedColor','.hero-copy','color','#222222']],
            flexBasic: [['computedEquals','.feature-list','display','flex'],['minPx','.feature-list','column-gap',12]],
            flexBetween: [['computedEquals','.feature-list','display','flex'],['computedEquals','.feature-list','justify-content','space-between']],
            flexCenter: [['computedEquals','.feature-list','display','flex'],['computedEquals','.feature-list','justify-content','center']],
            flexColumn: [['computedEquals','.feature-list','display','flex'],['computedEquals','.feature-list','flex-direction','column']],
            flexGap24: [['minPx','.feature-list','column-gap',24]], flexWrap: [['computedEquals','.feature-list','display','flex'],['computedEquals','.feature-list','flex-wrap','wrap'],['minPx','.feature-list','column-gap',12]],
            gridThree: [['computedEquals','.project-grid','display','grid'],['minColumns','.project-grid','grid-template-columns',3]],
            gridTwo: [['computedEquals','.project-grid','display','grid'],['minColumns','.project-grid','grid-template-columns',2]], gridGap20: [['minPx','.project-grid','column-gap',20]],
            mobileMenu: [['cssPattern',null,null,null,String.raw`@media\s*\(\s*max-width\s*:\s*600px\s*\)`],['cssPattern',null,null,null,String.raw`\.preview-site-header\s+nav\s*\{[^}]*display\s*:\s*none`]],
            mobileGrid: [['cssPattern',null,null,null,String.raw`@media[^{]*600px[\s\S]*?\.project-grid\s*\{[^}]*grid-template-columns\s*:\s*1fr`]],
            mobileTitle: [['cssPattern',null,null,null,String.raw`@media[^{]*600px[\s\S]*?\.hero-title\s*\{[^}]*font-size\s*:\s*(1[0-9]|2[0-8])px`]],
            mobilePadding: [['cssPattern',null,null,null,String.raw`@media[^{]*600px[\s\S]*?\.preview-site\s*\{[^}]*padding\s*:\s*(1[2-9]|[2-9][0-9])px`]],
            htmlCatalog: [['htmlSelector','.contact-card a.contact-link']], htmlPhone: [['htmlAttribute','a[href^="tel:+79990000000"]','href','tel:+79990000000']],
            htmlSocial: [['htmlAttribute','a[href^="https://example.test/social"]','href','https://example.test/social']], htmlTarget: [['htmlAttribute','a.contact-link[target="_blank"]','target','_blank']],
            jsClickMessage: [['jsPattern',null,null,null,String.raw`addEventListener[\s\S]*?click`],['jsPattern',null,null,null,'Сообщение отправлено!']],
            jsClickDone: [['jsPattern',null,null,null,String.raw`addEventListener[\s\S]*?click`],['jsPattern',null,null,null,'Готово!']],
            jsClickText: [['jsPattern',null,null,null,String.raw`addEventListener[\s\S]*?click`],['jsPattern',null,null,null,'Выбрано']],
            jsHideStatus: [['jsPattern',null,null,null,String.raw`querySelector[\s\S]*?#demo-status`],['jsPattern',null,null,null,String.raw`display\s*=\s*["']none`]],
            jsPrevent: [['jsPattern',null,null,null,String.raw`addEventListener[\s\S]*?submit`],['jsPattern',null,null,null,String.raw`preventDefault\s*\(`]],
            jsFormSuccess: [['jsPattern',null,null,null,String.raw`addEventListener[\s\S]*?submit`],['jsPattern',null,null,null,'Заявка отправлена']],
            jsEmailCheck: [['jsPattern',null,null,null,String.raw`querySelector[\s\S]*?#demo-email`],['jsPattern',null,null,null,'Введите email']],
            focusThree: [['cssPattern',null,null,null,String.raw`:focus-visible[\s\S]*?outline\s*:\s*3px`]],
            focusAmber: [['cssPattern',null,null,null,String.raw`:focus-visible[\s\S]*?outline\s*:\s*4px\s+solid\s+#d97706`]],
            gridAutoFit: [['cssPattern',null,null,null,String.raw`grid-template-columns\s*:\s*repeat\(\s*auto-fit\s*,\s*minmax\(\s*160px\s*,\s*1fr\s*\)\s*\)`]],
            titleItalic: [['computedEquals','.hero-title','font-style','italic']]
        };
        specs.forEach(spec => {
            const base = DATA.orders.find(order => order.id === spec.source);
            if (!base) return;
            const generated = JSON.parse(JSON.stringify(base));
            const checks = (checkSets[spec.kind] || []).map(item => {
                const [kind, selector, property, value, pattern] = item;
                if (kind === 'cssPattern' || kind === 'jsPattern') return { kind, pattern, label: spec.brief };
                if (kind === 'htmlSelector') return { kind, selector, label: spec.brief };
                if (kind === 'htmlAttribute') return { kind, selector, attribute: property, startsWith: value, label: spec.brief };
                return { kind, selector, property, value, label: spec.brief };
            });
            const n = Number(spec.number);
            Object.assign(generated, spec, {
                generated:true, learns:[], checks, reviewStars:4,
                reward: 115 + n * 17, xp: 48 + n * 5,
                reputationGain: n <= 8 ? 2 : 3,
                energyCost: 10 + Math.floor(n / 2),
                reviewText:'Клиент принял работу. Спасибо за точное попадание в бриф.'
            });
            delete generated.source; delete generated.kind;
            DATA.orders.push(generated);
        });
    }
    generateSideContracts();

    let state = loadState();
    let toastTimer = null;
    let currentScreen = 'dashboard';
    let orderFilter = 'all';
    let shadowRoot = null;

    const editor = $('#code-editor');
    const previewMount = $('#preview-mount');
    const feedback = $('#editor-feedback');
    const lineNumbers = $('#line-numbers');

    function deepClone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function defaultState() {
        return deepClone(DATA.initialState);
    }

    function getOrderFromData(id) {
        return DATA.orders.find(order => order.id === id) || null;
    }

    function loadState() {
        const initial = defaultState();
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return initial;
            const saved = JSON.parse(raw);
            if (!saved || typeof saved !== 'object' || ![1, SAVE_VERSION].includes(Number(saved.version || 1))) return initial;

            const completedOrders = Array.isArray(saved.completedOrders) ? saved.completedOrders : [];
            const legacyXp = completedOrders.reduce((sum, id) => sum + (getOrderFromData(id)?.xp || 0), 0);
            const legacyReputation = completedOrders.reduce((sum, id) => sum + (getOrderFromData(id)?.reputationGain || 0), 0);
            const migratedSkills = completedOrders.flatMap(id => getOrderFromData(id)?.learns || []);
            const migratedReviews = completedOrders.map(id => {
                const order = getOrderFromData(id);
                return order ? { orderId: order.id, title: order.title, client: order.client, stars: order.reviewStars || 5, text: order.reviewText || 'Спасибо за работу!', day: numberOr(saved.day, 1) } : null;
            }).filter(Boolean);

            return {
                ...initial,
                ...saved,
                version: SAVE_VERSION,
                character: ['anton','mira','kai','lena'].includes(saved.character) ? saved.character : 'anton',
                nickname: String(saved.nickname || 'Фрилансер').trim().slice(0, 20) || 'Фрилансер',
                avatarData: typeof saved.avatarData === 'string' && saved.avatarData.startsWith('data:image/') && saved.avatarData.length < 1400000 ? saved.avatarData : '',
                phoneRestDay: Math.max(1, numberOr(saved.phoneRestDay, numberOr(saved.day, 1))),
                phoneRestsUsed: clamp(numberOr(saved.phoneRestsUsed, 0), 0, 2),
                money: numberOr(saved.money, initial.money),
                totalEarned: numberOr(saved.totalEarned, 0),
                careerXp: numberOr(saved.careerXp, legacyXp),
                reputation: clamp(numberOr(saved.reputation, legacyReputation), 0, 100),
                day: Math.max(1, numberOr(saved.day, initial.day)),
                energy: numberOr(saved.energy, initial.energy),
                hunger: numberOr(saved.hunger, initial.hunger),
                completedOrders,
                unlockedOrders: Array.isArray(saved.unlockedOrders) ? saved.unlockedOrders : ['order-1'],
                drafts: saved.drafts && typeof saved.drafts === 'object' ? saved.drafts : {},
                purchases: saved.purchases && typeof saved.purchases === 'object' ? saved.purchases : {},
                upgrades: saved.upgrades && typeof saved.upgrades === 'object' ? saved.upgrades : {},
                learnedSkills: Array.isArray(saved.learnedSkills) ? saved.learnedSkills : migratedSkills,
                reviews: Array.isArray(saved.reviews) && saved.reviews.length ? saved.reviews : migratedReviews,
                messages: Array.isArray(saved.messages) ? saved.messages : initial.messages,
                storyFlags: saved.storyFlags && typeof saved.storyFlags === 'object' ? saved.storyFlags : {},
                nextMessageId: Math.max(2, numberOr(saved.nextMessageId, 2)),
                activity: Array.isArray(saved.activity) ? saved.activity.slice(0, 16) : initial.activity,
            };
        } catch (error) {
            console.warn('Не удалось прочитать сохранение. Начинаем новую игру.', error);
            return initial;
        }
    }

    function numberOr(value, fallback) {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : fallback;
    }

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function saveState() {
        try {
            state.version = SAVE_VERSION;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            const status = $('#save-status-text');
            if (status) status.textContent = 'Сохранено в браузере';
        } catch (error) {
            const status = $('#save-status-text');
            if (status) status.textContent = 'Не удалось сохранить';
            console.error('localStorage недоступен:', error);
            showToast('Браузер не разрешил сохранить игру. Проверь настройки хранилища.');
        }
    }

    function formatMoney(value) {
        return `${Math.round(value)} ₽`;
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[char]));
    }

    function getOrder(id) {
        return DATA.orders.find(order => order.id === id) || null;
    }

    function getCareer() {
        const xp = Math.max(0, Number(state.careerXp) || 0);
        let current = CAREER_LEVELS[0];
        let next = null;
        for (let index = 0; index < CAREER_LEVELS.length; index += 1) {
            if (xp >= CAREER_LEVELS[index].xp) current = CAREER_LEVELS[index];
            else {
                next = CAREER_LEVELS[index];
                break;
            }
        }
        const progress = next
            ? clamp((xp - current.xp) / Math.max(1, next.xp - current.xp) * 100, 0, 100)
            : 100;
        return { ...current, next, progress, xp };
    }

    function getMaxEnergy() {
        return 100
            + (state.upgrades.desk ? 10 : 0)
            + (state.upgrades.laptop ? 20 : 0);
    }

    function energyCostFor(order) {
        const reduction = state.upgrades.monitor ? 2 : 0;
        return Math.max(5, order.energyCost - reduction);
    }

    function rewardFor(order) {
        return order.reward + (state.upgrades['css-course'] ? 15 : 0);
    }

    function addActivity(text) {
        state.activity.unshift({ text, day: state.day });
        state.activity = state.activity.slice(0, 16);
    }

    function addMessage(client, text, options = {}) {
        const message = {
            id: `msg-${state.nextMessageId++}`,
            client,
            text,
            day: state.day,
            unread: true,
            resolved: !Array.isArray(options.choices) || options.choices.length === 0,
            choices: Array.isArray(options.choices) ? options.choices : [],
            resultText: '',
            type: options.type || 'client',
        };
        state.messages.unshift(message);
        state.messages = state.messages.slice(0, 30);
        return message;
    }

    function showToast(message) {
        const toast = $('#toast');
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function getActiveOrder() {
        const chosen = getOrder(state.activeOrderId);
        if (chosen && !state.completedOrders.includes(chosen.id) && state.unlockedOrders.includes(chosen.id)) return chosen;
        return DATA.orders.find(order => state.unlockedOrders.includes(order.id) && !state.completedOrders.includes(order.id)) || null;
    }

    function orderUnlockReason(order, index) {
        if (state.completedOrders.includes(order.id)) return 'Заказ уже выполнен';
        if (order.generated) {
            const career = getCareer();
            if (career.level < order.requiredLevel) return `Нужен уровень ${order.requiredLevel}`;
            if (state.reputation < order.requiredReputation) return `Нужна репутация ${order.requiredReputation}`;
            const missing = (order.requiredUpgrades || []).filter(id => !state.upgrades[id]);
            if (missing.length) return `Нужно улучшение: ${missing.join(', ')}`;
            return 'Дополнительный проект доступен';
        }
        const previous = DATA.orders[index - 1];
        if (previous && !state.completedOrders.includes(previous.id)) return `Сначала выполни заказ №${previous.number}`;
        const career = getCareer();
        if (career.level < order.requiredLevel) return `Нужен уровень ${order.requiredLevel}`;
        if (state.reputation < order.requiredReputation) return `Нужна репутация ${order.requiredReputation}`;
        const missing = (order.requiredUpgrades || []).filter(id => !state.upgrades[id]);
        if (missing.length) {
            const names = { monitor: 'второй монитор', internet: 'стабильный интернет', laptop: 'ноутбук' };
            return `Нужно улучшение: ${missing.map(id => names[id] || id).join(', ')}`;
        }
        return 'Откроется после предыдущего заказа';
    }

    function canUnlockOrder(order, index) {
        if (order.generated) return getCareer().level >= order.requiredLevel && state.reputation >= order.requiredReputation && (order.requiredUpgrades || []).every(id => Boolean(state.upgrades[id]));
        const previous = DATA.orders[index - 1];
        if (previous && !state.completedOrders.includes(previous.id)) return false;
        if (getCareer().level < order.requiredLevel) return false;
        if (state.reputation < order.requiredReputation) return false;
        return (order.requiredUpgrades || []).every(id => Boolean(state.upgrades[id]));
    }

    function refreshUnlocks() {
        let changed = false;
        DATA.orders.forEach((order, index) => {
            if (state.unlockedOrders.includes(order.id) || state.completedOrders.includes(order.id)) return;
            if (canUnlockOrder(order, index)) {
                state.unlockedOrders.push(order.id);
                changed = true;
                addActivity(`Открылся новый заказ: «${order.title}».`);
            }
        });
        if (!getOrder(state.activeOrderId) || state.completedOrders.includes(state.activeOrderId) || !state.unlockedOrders.includes(state.activeOrderId)) {
            const next = DATA.orders.find(order => state.unlockedOrders.includes(order.id) && !state.completedOrders.includes(order.id));
            state.activeOrderId = next ? next.id : null;
        }
        return changed;
    }

    function setScreen(name) {
        const titles = {
            dashboard: 'Главная',
            orders: 'Выбор заказа',
            work: 'Редактор кода',
            learning: 'Уроки',
            inbox: 'Сообщения',
            shop: 'Магазин',
            profile: 'Мой профиль',
        };
        if (!$(`#screen-${name}`)) name = 'dashboard';
        currentScreen = name;
        const selectedWindow = $(`[data-window=\"${name}\"]`);
        if (selectedWindow && $('#desktop-windows')?.dataset.ready) { selectedWindow.classList.remove('hidden-window'); topWindowZ = (topWindowZ || 30) + 1; selectedWindow.style.zIndex = String(topWindowZ); }
        $$('.screen').forEach(screen => screen.classList.toggle('active', screen.id === `screen-${name}`));
        $$('.desktop-window').forEach(win => win.classList.toggle('hidden-window', win.dataset.window !== name && win.classList.contains('screen-window-single')));
        $$('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.screen === name));
        $('#page-title').textContent = titles[name] || titles.dashboard;
        $('.topbar').classList.toggle('subpage', name !== 'dashboard');
        if (name === 'inbox') {
            state.messages.forEach(message => { message.unread = false; });
            saveState();
            renderInbox();
            renderStats();
        }
        if (name === 'work') renderWork();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderStats() {
        const maxEnergy = getMaxEnergy();
        const career = getCareer();
        const unread = state.messages.filter(message => message.unread).length;
        $('#top-money').textContent = formatMoney(state.money);
        $('#top-day').textContent = state.day;
        $('#top-level').textContent = career.level;
        $('#top-reputation').textContent = state.reputation;
        $('#dash-money').textContent = formatMoney(state.money);
        $('#dash-energy').textContent = `${Math.round(state.energy)} / ${maxEnergy}`;
        $('#dash-hunger').textContent = `${Math.round(state.hunger)} / 100`;
        $('#dash-day').textContent = `День ${state.day}`;
        $('#energy-meter').style.width = `${clamp(state.energy / maxEnergy * 100, 0, 100)}%`;
        $('#hunger-meter').style.width = `${clamp(state.hunger, 0, 100)}%`;
        $('#shop-money').textContent = formatMoney(state.money);
        $('#nav-order-count').textContent = DATA.orders.filter(order => state.unlockedOrders.includes(order.id) && !state.completedOrders.includes(order.id)).length;
        $('#nav-message-count').textContent = unread;
        $('#nav-message-count').classList.toggle('hidden-count', unread === 0);
        $('#dash-career-title').textContent = career.title;
        $('#dash-career-xp').textContent = `${career.xp} XP`;
        $('#career-meter').style.width = `${career.progress}%`;
        $('#dash-reputation').textContent = state.reputation;
        const roomMoney = $('#room-money'); if (roomMoney) roomMoney.textContent = Math.round(state.money);
        const roomEnergy = $('#room-energy'); if (roomEnergy) roomEnergy.textContent = `${Math.round(state.energy)}/${maxEnergy}`;
        const roomEnergyBar = $('#room-energy-bar'); if (roomEnergyBar) roomEnergyBar.style.width = `${clamp(state.energy / maxEnergy * 100,0,100)}%`;
        const roomRep = $('#room-rep'); if (roomRep) roomRep.textContent = state.reputation;
        const roomDay = $('#room-day-label'); if (roomDay) roomDay.textContent = `ДЕНЬ ${state.day} · 23:48`;
        const phoneEnergy = $('#phone-energy'); if (phoneEnergy) phoneEnergy.textContent = `${Math.round(state.energy)} / ${maxEnergy}`;
        const phoneBar = $('#phone-energy-bar'); if (phoneBar) phoneBar.style.width = `${clamp(state.energy / maxEnergy * 100,0,100)}%`;
        const restLimit = $('#phone-rest-limit'); if (restLimit) restLimit.textContent = `Осталось ${Math.max(0,2-state.phoneRestsUsed)} коротких перерыва сегодня`;
        const room = $('#room-scene'); if (room) { room.classList.toggle('has-monitor',!!state.upgrades.monitor); room.classList.toggle('has-laptop',!!state.upgrades.laptop); room.classList.toggle('has-chair',!!state.upgrades.chair); room.classList.toggle('has-desk',!!state.upgrades.desk); room.classList.toggle('has-internet',!!state.upgrades.internet); }
        const avatar = $('#room-character'); if (avatar) avatar.className = `room-character character-${state.character || 'anton'}`;
        $('#career-next-level').textContent = career.next
            ? `До уровня ${career.next.level}: ${Math.max(0, career.next.xp - career.xp)} XP`
            : 'Максимальный уровень карьеры';
    }

    function renderActivity() {
        const container = $('#activity-list');
        if (!state.activity.length) {
            container.innerHTML = '<div class="empty-state">Пока тихо. Выполни первый заказ — здесь появится история.</div>';
            return;
        }
        container.innerHTML = state.activity.slice(0, 5).map(item => `
            <div class="activity-item"><span class="activity-mark">/</span><div>${escapeHtml(item.text)}<small>День ${item.day}</small></div></div>
        `).join('');
    }

    function renderDashboard() {
        const order = getActiveOrder();
        const completed = state.completedOrders.filter(id => !id.startsWith('generated-')).length;
        const nextLockedIndex = DATA.orders.slice(0, CORE_ORDER_COUNT).findIndex(candidate => !state.completedOrders.includes(candidate.id) && !state.unlockedOrders.includes(candidate.id));
        $('#dash-order-status').textContent = order ? 'Доступен' : (completed >= CORE_ORDER_COUNT ? 'Карьера пройдена' : 'Нужно улучшение');
        $('#dash-order-status').className = `status ${order ? 'status-open' : 'status-locked'}`;
        if (!order) {
            if (completed >= CORE_ORDER_COUNT) {
                $('#dashboard-order-content').innerHTML = '<div class="empty-state">Ты прошёл всю карьерную цепочку! Заказы, навыки и репутация — отличный результат. Можешь продолжать обустраивать студию.</div>';
            } else if (nextLockedIndex >= 0) {
                const next = DATA.orders[nextLockedIndex];
                $('#dashboard-order-content').innerHTML = `
                    <div class="locked-next-order"><strong>${escapeHtml(next.title)}</strong><p>${escapeHtml(orderUnlockReason(next, nextLockedIndex))}</p><button class="btn btn-primary" data-screen="shop">Перейти в магазин →</button></div>`;
            } else {
                $('#dashboard-order-content').innerHTML = '<div class="empty-state">Пока нет доступных заказов.</div>';
            }
        } else {
            $('#dashboard-order-content').innerHTML = `
                <div class="dash-order-row">
                    <div class="order-illustration">✎</div>
                    <div class="dash-order-info"><strong>${escapeHtml(order.title)}</strong><small>${escapeHtml(order.client)} · ${escapeHtml(order.category)}</small></div>
                    <div class="dash-order-side"><strong>+${formatMoney(rewardFor(order))}</strong><button data-action="open-current-order">Открыть заказ →</button></div>
                </div>`;
        }
        $('#orders-done-count').textContent = `${state.completedOrders.length} / ${DATA.orders.length}`;
        renderActivity();
    }

    function renderOrders() {
        const container = $('#orders-list');
        const visibleOrders = DATA.orders.filter(order => {
            if (orderFilter === 'all') return true;
            if (orderFilter === 'available') return state.unlockedOrders.includes(order.id) && !state.completedOrders.includes(order.id);
            if (orderFilter === 'completed') return state.completedOrders.includes(order.id);
            if (orderFilter === 'locked') return !state.unlockedOrders.includes(order.id) && !state.completedOrders.includes(order.id);
            if (orderFilter === 'easy') return Number(order.requiredLevel) <= 2;
            if (orderFilter === 'medium') return Number(order.requiredLevel) === 3;
            if (orderFilter === 'hard') return Number(order.requiredLevel) >= 4;
            return true;
        });
        container.innerHTML = visibleOrders.map(order => {
            const index = DATA.orders.indexOf(order);
            const completed = state.completedOrders.includes(order.id);
            const unlocked = state.unlockedOrders.includes(order.id) || completed;
            const reason = orderUnlockReason(order, index);
            const difficulty = Number(order.requiredLevel) <= 2 ? 'Начальный' : Number(order.requiredLevel) === 3 ? 'Средний' : 'Продвинутый';
            const status = completed
                ? '<span class="status status-done">Выполнен</span>'
                : unlocked
                    ? '<span class="status status-open">Доступен</span>'
                    : '<span class="status status-locked">Закрыт</span>';
            const action = completed
                ? '<button class="btn btn-ghost" disabled>Готово ✓</button>'
                : unlocked
                    ? `<button class="btn btn-primary" data-action="take-order" data-order-id="${escapeHtml(order.id)}">Взять заказ →</button>`
                    : `<button class="btn btn-ghost" disabled>${escapeHtml(reason)}</button>`;
            const review = state.reviews.find(item => item.orderId === order.id);
            return `
                <article class="order-card ${unlocked ? '' : 'locked'} ${completed ? 'completed' : ''}">
                    <div class="order-number">${escapeHtml(order.number)}</div>
                    <div class="order-main">
                        <div class="order-client">${escapeHtml(order.client)} · ${escapeHtml(order.category)} · ${difficulty.toUpperCase()}${order.generated ? ' · ДОПОЛНИТЕЛЬНЫЙ БРИФ' : ''}</div>
                        <div class="order-main-top"><h3>${escapeHtml(order.title)}</h3>${status}</div>
                        <p>${escapeHtml(order.description)}</p>
                        ${!unlocked && !completed ? `<small class="order-lock-reason">LOCKED · ${escapeHtml(reason)}</small>` : ''}
                        ${review ? `<small class="order-review-stars">${'★'.repeat(review.stars)}${'☆'.repeat(5-review.stars)} Отзыв получен</small>` : ''}
                    </div>
                    <div class="order-side"><strong>+${formatMoney(rewardFor(order))}</strong><small class="order-xp">+${order.xp} XP</small>${action}</div>
                </article>`;
        }).join('');
    }

    function languageMeta(order) {
        const meta = {
            css: { file: 'style.css', label: 'CSS · редактирование', description: 'Файл стилей клиента', placeholder: 'Напиши CSS здесь...' },
            html: { file: 'contact.html', label: 'HTML · разметка', description: 'HTML-фрагмент клиента', placeholder: 'Добавь HTML-разметку здесь...' },
            js: { file: 'script.js', label: 'JavaScript · логика', description: 'Скрипт клиентской страницы', placeholder: 'Напиши JavaScript здесь...' },
        };
        return meta[order.language] || meta.css;
    }

    function renderWork() {
        const order = getActiveOrder();
        if (!order) {
            const completed = state.completedOrders.filter(id => !id.startsWith('generated-')).length;
            $('#brief-client-name').textContent = 'Сейчас нет активного заказа';
            $('#brief-title').textContent = completed >= CORE_ORDER_COUNT ? 'Ты прошёл карьерную цепочку!' : 'Пора подготовить рабочее место';
            $('#brief-description').textContent = completed >= CORE_ORDER_COUNT
                ? 'Все заказы этой версии выполнены. Можно изучить навыки, отзывы и покупки.'
                : 'Для следующего заказа может понадобиться уровень, репутация или оборудование.';
            $('#brief-requirement-text').textContent = 'Выбери заказ на странице «Заказы» или загляни в магазин.';
            $('#brief-reward').textContent = '—';
            $('#brief-energy').textContent = '—';
            $('#editor-file-name').textContent = 'нет активного файла';
            $('#editor-file-description').textContent = 'Сначала выбери заказ';
            $('#editor-tab-name').textContent = '—';
            $('#editor-mode-label').textContent = 'ожидание заказа';
            editor.value = '';
            editor.disabled = true;
            updatePreview('', null);
            updateEditorInfo();
            showFeedback('', '');
            $('#work-hint').textContent = 'Новые заказы открываются по мере роста уровня и репутации. Для некоторых задач понадобятся улучшения.';
            return;
        }

        const meta = languageMeta(order);
        $('#brief-client-name').textContent = order.client;
        $('#brief-title').textContent = order.title;
        $('#brief-description').textContent = order.description;
        $('#brief-requirement-text').textContent = order.brief;
        $('#brief-reward').textContent = formatMoney(rewardFor(order));
        $('#brief-energy').textContent = `${energyCostFor(order)} EN`;
        $('#editor-file-name').textContent = meta.file;
        $('#editor-file-description').textContent = meta.description;
        $('#editor-tab-name').textContent = meta.file;
        $('#editor-mode-label').textContent = meta.label;
        $('#work-intro-description').textContent = `Работа с ${order.language.toUpperCase()}: меняй код и сразу проверяй результат.`;
        editor.placeholder = meta.placeholder;
        editor.disabled = false;

        if (editor.dataset.orderId !== order.id) {
            editor.dataset.orderId = order.id;
            editor.value = typeof state.drafts[order.id] === 'string' ? state.drafts[order.id] : order.starterCode;
        }
        updatePreview(editor.value, order);
        updateEditorInfo();
        showFeedback('', '');
        $('#work-hint').textContent = order.hint;
    }

    function renderShop() {
        $('#shop-grid').innerHTML = DATA.shopItems.map(item => {
            const owned = !item.repeatable && Boolean(state.upgrades[item.id]);
            const affordable = state.money >= item.price;
            const disabled = owned || !affordable;
            const buttonText = owned ? 'Уже куплено ✓' : affordable ? item.button : 'Не хватает денег';
            const itemStatus = owned ? 'Приобретено' : item.repeatable ? 'Можно покупать несколько раз' : 'Постоянное улучшение';
            return `
                <article class="shop-card item-${escapeHtml(item.id)} ${owned ? 'owned' : ''}">
                    <div class="shop-card-top"><div class="shop-icon">${escapeHtml(item.icon)}</div><span class="shop-category">${escapeHtml(item.category)}</span></div>
                    <h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p>
                    <small class="shop-item-status">${itemStatus}</small>
                    <div class="shop-card-bottom"><strong class="shop-price">${formatMoney(item.price)}</strong>
                    <button class="btn ${owned ? 'btn-ghost' : 'btn-primary'}" data-action="buy-item" data-item-id="${escapeHtml(item.id)}" ${disabled ? 'disabled' : ''}>${buttonText}</button></div>
                </article>`;
        }).join('');
    }

    function renderLearning() {
        const mastered = state.learnedSkills.length;
        $('#lessons-mastered-count').textContent = mastered;
        $('#learning-track').innerHTML = DATA.lessons.map(lesson => {
            const unlocked = state.unlockedOrders.includes(lesson.availableWith)
                || state.completedOrders.includes(lesson.availableWith);
            const learned = state.learnedSkills.includes(lesson.id);
            const status = learned ? 'Освоено' : unlocked ? 'Открыто' : 'Пока закрыто';
            return `
                <article class="lesson-card ${unlocked ? 'unlocked' : 'locked'} ${learned ? 'mastered' : ''}">
                    <div class="lesson-card-top"><span class="lesson-icon">${escapeHtml(lesson.icon)}</span><span class="lesson-track">${escapeHtml(lesson.track)}</span><span class="lesson-state">${status}</span></div>
                    ${unlocked ? `<h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.description)}</p><pre><code>${escapeHtml(lesson.example)}</code></pre>` : `<h3 class="lesson-scramble" data-scramble aria-label="Название закрытого урока скрыто"></h3><p class="lesson-scramble lesson-scramble-description" data-scramble aria-label="Описание закрытого урока скрыто"></p>`}
                    <small>${learned ? 'Навык добавлен в твоё портфолио.' : unlocked ? 'Выполни заказ, чтобы закрепить этот навык.' : 'Станет доступен после открытия нужного заказа.'}</small>
                </article>`;
        }).join('');
        if (!lessonScrambleTimer) {
            lessonScrambleTimer = window.setInterval(() => {
                $$('[data-scramble]').forEach(node => {
                    const count = node.classList.contains('lesson-scramble-description') ? 42 : 16;
                    node.textContent = Array.from({ length: count }, () => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]).join('');
                });
            }, 95);
        }
    }

    function renderInbox() {
        const container = $('#inbox-list');
        const unread = state.messages.filter(message => message.unread).length;
        $('#inbox-unread-count').textContent = unread;
        if (!state.messages.length) {
            container.innerHTML = '<div class="empty-state">Пока нет сообщений. Первые клиенты скоро напишут тебе.</div>';
            return;
        }
        container.innerHTML = state.messages.map(message => {
            const choices = !message.resolved && message.choices.length
                ? `<div class="message-choices">${message.choices.map(choice => `<button class="btn ${choice.id === 'accept' ? 'btn-primary' : 'btn-ghost'}" data-action="message-choice" data-message-id="${escapeHtml(message.id)}" data-choice-id="${escapeHtml(choice.id)}">${escapeHtml(choice.label)}</button>`).join('')}</div>`
                : message.resultText ? `<div class="message-result">${escapeHtml(message.resultText)}</div>` : '';
            return `
                <article class="message-card ${message.unread ? 'unread' : ''}">
                    <div class="message-avatar">${escapeHtml((message.client || 'К').trim().slice(0, 1))}</div>
                    <div class="message-body"><div class="message-head"><strong>${escapeHtml(message.client)}</strong><span>День ${message.day}</span>${message.unread ? '<i class="unread-dot"></i>' : ''}</div>
                        <p>${escapeHtml(message.text)}</p>${choices}</div>
                </article>`;
        }).join('');
    }

    function renderProfile() {
        const career = getCareer();
        $('#profile-completed').textContent = state.completedOrders.length;
        $('#profile-nickname-label').textContent = state.nickname || 'Фрилансер';
        $('#profile-nickname-input').value = state.nickname || 'Фрилансер';
        const avatarBox = $('#profile-avatar-preview');
        if (state.avatarData) avatarBox.innerHTML = `<img src="${state.avatarData}" alt="Аватарка профиля">`;
        else if (!avatarBox.querySelector('svg')) avatarBox.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#292724"/><circle cx="60" cy="43" r="19" fill="#c9c1b2"/><path d="M23 104c4-24 18-36 37-36s33 12 37 36" fill="#8f897d"/><path d="M41 39c4-23 36-25 41 0-9-8-28-9-41 0" fill="#45413c"/></svg>';
        $('#profile-earned').textContent = formatMoney(Number(state.totalEarned) || 0);
        $('#profile-day').textContent = state.day;
        $('#profile-level-chip').textContent = `УРОВЕНЬ ${career.level} · ${career.xp} XP`;
        $('#profile-career-name').textContent = career.title;
        $('#profile-reputation').textContent = `${state.reputation} / 100`;
        $('#profile-reputation-meter').style.width = `${state.reputation}%`;

        const equipment = DATA.shopItems.filter(item => !item.repeatable);
        $('#profile-upgrades').innerHTML = equipment.map(item => `
            <div class="upgrade-row ${state.upgrades[item.id] ? 'owned' : ''}"><span class="upgrade-icon">${escapeHtml(item.icon)}</span><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.description)}</small></div><span class="upgrade-status ${state.upgrades[item.id] ? 'yes' : ''}">${state.upgrades[item.id] ? 'Куплено' : 'Нет'}</span></div>
        `).join('');

        const completed = DATA.orders.filter(order => state.completedOrders.includes(order.id));
        $('#profile-completed-list').innerHTML = completed.length ? completed.map(order => `
            <div class="completed-row"><div><strong>${escapeHtml(order.title)}</strong><small>${escapeHtml(order.client)} · ${escapeHtml(order.category)}</small></div><em>+${formatMoney(order.reward)}</em></div>
        `).join('') : '<div class="empty-state">Пока нет выполненных заказов. Твой первый отзыв и первая оплата ещё впереди.</div>';

        $('#profile-reviews-list').innerHTML = state.reviews.length ? state.reviews.map(review => `
            <div class="review-row"><div class="review-stars">${'★'.repeat(review.stars)}${'☆'.repeat(5-review.stars)}</div><strong>${escapeHtml(review.client)}</strong><p>${escapeHtml(review.text)}</p><small>Заказ: ${escapeHtml(review.title)} · День ${review.day}</small></div>
        `).join('') : '<div class="empty-state">Отзывы появятся после первых выполненных заказов.</div>';
    }

    function renderAll() {
        renderStats();
        renderDashboard();
        renderOrders();
        renderShop();
        renderLearning();
        renderInbox();
        renderProfile();
        if (currentScreen === 'work') renderWork();
    }

    function previewBaseCss() {
        return `
            :host { display:block; width:100%; }
            * { box-sizing:border-box; }
            body { margin:0; padding:0; font-family:Arial,sans-serif; color:#172033; background:#f5f6fa; }
            .preview-site { width:100%; max-width:570px; min-height:300px; margin:auto; background:#fff; border-radius:9px; box-shadow:0 8px 25px rgba(37,48,75,.08); padding:22px 25px 14px; color:#172033; font-family:Arial,sans-serif; }
            .preview-site-header { display:flex; justify-content:space-between; align-items:center; gap:10px; padding-bottom:18px; border-bottom:1px solid #f0f1f5; }
            .preview-logo { font-size:12px; font-weight:800; letter-spacing:-.6px; color:#263248; }
            .preview-logo > span:last-child { color:#7960db; }
            .preview-logo-mark { color:#7960db; font-size:9px; margin-right:3px; }
            .preview-site-header nav { display:flex; gap:13px; color:#929aaa; font-size:8px; }
            .preview-hero { padding:37px 9px 27px; }
            .preview-eyebrow { color:#8d79df; letter-spacing:1.5px; font-size:7px; font-weight:700; margin-bottom:12px; }
            :where(.preview-hero) .hero-title { color:#19253b; font-size:32px; line-height:1.08; font-weight:800; letter-spacing:-1.2px; margin:0 0 11px; }
            :where(.preview-hero) .hero-copy { max-width:340px; color:#64748b; font-size:10px; line-height:1.7; margin:0 0 17px; }
            :where(.preview-hero) .cta-button { border:0; color:#fff; background:#2563eb; border-radius:6px; padding:12px 20px; font-size:9px; font-weight:700; box-shadow:0 4px 10px rgba(37,99,235,.16); cursor:pointer; }
            :where(.preview-hero) .cta-button span { margin-left:12px; }
            .preview-extra { border-top:1px solid #f0f1f5; margin-top:4px; padding:18px 9px 14px; }
            .preview-section-title { color:#29354a; font-weight:800; font-size:11px; margin:3px 0 10px; }
            .feature-list { display:block; gap:0; }
            .feature-card { border:1px solid #edf0f5; border-radius:7px; padding:10px; margin-bottom:7px; }
            .feature-card b { color:#8d79df; font-size:8px; display:block; margin-bottom:5px; }
            .feature-card strong { display:block; font-size:10px; }
            .feature-card p { color:#8791a3; font-size:8px; margin:4px 0 0; }
            .project-grid { display:block; grid-template-columns:1fr; gap:0; }
            .project-card { display:inline-flex; vertical-align:top; flex-direction:column; gap:5px; width:31%; margin:0 1% 8px 0; padding:9px; border-radius:7px; background:#f8f7ff; }
            .project-card span { font-size:16px; }
            .project-card b { font-size:8px; }
            .project-card small { font-size:7px; color:#929aaa; }
            .html-slot { margin-top:10px; }
            .contact-card { border:1px solid #e8e4fa; background:#faf9ff; border-radius:8px; padding:13px; }
            .contact-card h2 { font-size:14px; margin:0 0 6px; }
            .contact-card p { color:#7b8494; font-size:9px; }
            .contact-link { display:inline-block; color:#654bd2; font-size:9px; font-weight:700; }
            .js-demo { margin-top:14px; padding:12px; border-radius:8px; background:#f8f9fc; }
            .demo-action, .demo-form button { border:0; border-radius:6px; padding:8px 12px; color:#fff; background:#7657e8; font-size:9px; cursor:pointer; }
            .demo-status { font-size:8px; color:#788196; }
            .demo-form { display:grid; gap:6px; max-width:240px; margin-top:10px; }
            .demo-form label { font-size:8px; color:#596276; }
            .demo-form input { padding:7px; border:1px solid #dfe3ed; border-radius:5px; font-size:9px; }
            .preview-bottom { border-top:1px solid #f0f1f5; padding:10px 9px 0; display:flex; justify-content:space-between; color:#a1a8b5; font-size:7px; letter-spacing:.5px; }
            @media (max-width:420px) { .preview-site { padding:16px 15px 12px; } .preview-site-header nav { gap:7px; } }
        `;
    }

    function ensurePreview() {
        if (!shadowRoot) shadowRoot = previewMount.attachShadow({ mode: 'open' });
        return shadowRoot;
    }

    function getPreviewBaseStyle(root) {
        let style = root.querySelector('style[data-preview-base]');
        if (!style) {
            style = document.createElement('style');
            style.dataset.previewBase = 'true';
            style.textContent = previewBaseCss();
        }
        return style;
    }

    function sanitizePreviewCss(css) {
        return String(css || '')
            .replace(/@import\s+[^;]+;?/gi, '/* @import отключён в учебном предпросмотре */')
            .replace(/url\s*\([^)]*\)/gi, 'none')
            .replace(/expression\s*\([^)]*\)/gi, '')
            .replace(/<\/style/gi, '<\\/style');
    }

    function sanitizeHtmlFragment(html) {
        const template = document.createElement('template');
        template.innerHTML = String(html || '');
        template.content.querySelectorAll('script, iframe, object, embed, link, meta, base, form').forEach(node => node.remove());
        template.content.querySelectorAll('*').forEach(element => {
            Array.from(element.attributes).forEach(attribute => {
                const name = attribute.name.toLowerCase();
                const value = attribute.value.trim().toLowerCase();
                if (name.startsWith('on') || name === 'srcdoc' || ((name === 'href' || name === 'src') && value.startsWith('javascript:'))) {
                    element.removeAttribute(attribute.name);
                }
            });
        });
        return template.content;
    }

    function updatePreview(code, suppliedOrder = null) {
        const root = ensurePreview();
        const order = suppliedOrder || getActiveOrder();
        const template = $('#preview-template');
        const baseStyle = getPreviewBaseStyle(root);
        root.replaceChildren(baseStyle);

        if (!order) {
            const placeholder = document.createElement('div');
            placeholder.className = 'preview-placeholder';
            placeholder.textContent = 'Открой заказ, чтобы увидеть сайт клиента.';
            root.appendChild(placeholder);
            return;
        }

        if (order.language === 'js') {
            const iframe = document.createElement('iframe');
            iframe.className = 'sandbox-preview-frame';
            iframe.setAttribute('sandbox', 'allow-scripts');
            iframe.setAttribute('title', 'Изолированный предпросмотр JavaScript');
            iframe.referrerPolicy = 'no-referrer';
            const markup = template.innerHTML;
            const css = previewBaseCss().replace(/<\/style/gi, '<\\/style');
            const js = String(code || '').replace(/<\/script/gi, '<\\/script');
            iframe.srcdoc = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${css}</style></head><body>${markup}<script>${js}<\/script></body></html>`;
            root.appendChild(iframe);
            return;
        }

        if (order.language === 'css') {
            const playerStyle = document.createElement('style');
            playerStyle.textContent = sanitizePreviewCss(code);
            root.appendChild(playerStyle);
        }

        const content = template.content.cloneNode(true);
        if (order.language === 'html') {
            const slot = content.querySelector('.html-slot');
            if (slot) slot.appendChild(sanitizeHtmlFragment(code));
        }
        root.appendChild(content);
    }

    function updateEditorInfo() {
        const value = editor.value || '';
        const lines = Math.max(1, value.split('\n').length);
        lineNumbers.innerHTML = Array.from({ length: lines }, (_, index) => index + 1).join('<br>');
        $('#editor-char-count').textContent = `${value.length} символов`;
    }

    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `editor-feedback${message ? ` show ${type}` : ''}`;
    }

    function normalizeColor(value) {
        const probe = document.createElement('span');
        probe.style.color = value;
        document.body.appendChild(probe);
        const normalized = getComputedStyle(probe).color;
        probe.remove();
        return normalized;
    }

    function colorToRgb(value) {
        const text = String(value || '').trim().toLowerCase();
        const hex = text.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
        if (hex) {
            const raw = hex[1].length === 3 ? hex[1].split('').map(ch => ch + ch).join('') : hex[1];
            return { r: parseInt(raw.slice(0,2),16), g: parseInt(raw.slice(2,4),16), b: parseInt(raw.slice(4,6),16) };
        }
        const rgb = text.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
        return rgb ? { r:Number(rgb[1]), g:Number(rgb[2]), b:Number(rgb[3]) } : null;
    }

    function validateOrder(order) {
        const failures = [];
        const code = editor.value || '';

        if (order.language === 'css') {
            const root = ensurePreview();
            for (const check of order.checks) {
                if (check.kind === 'cssPattern') {
                    let passed = false;
                    try { passed = new RegExp(check.pattern, 'i').test(code); } catch (error) { passed = false; }
                    if (!passed) failures.push(check);
                    continue;
                }
                const element = root.querySelector(check.selector);
                if (!element) {
                    failures.push(check);
                    continue;
                }
                const actual = getComputedStyle(element).getPropertyValue(check.property).trim();
                let passed = false;
                if (check.kind === 'computedColor') {
                    const actualRgb = colorToRgb(actual);
                    const targetRgb = colorToRgb(check.value);
                    const tolerance = Number(check.tolerance ?? 42);
                    passed = actualRgb && targetRgb
                        ? Math.hypot(actualRgb.r-targetRgb.r, actualRgb.g-targetRgb.g, actualRgb.b-targetRgb.b) <= tolerance
                        : normalizeColor(actual) === normalizeColor(check.value);
                } else if (check.kind === 'minPx') {
                    passed = Number.parseFloat(actual) >= Number(check.value);
                } else if (check.kind === 'maxPx') {
                    passed = Number.parseFloat(actual) <= Number(check.value);
                } else if (check.kind === 'computedEquals') {
                    passed = actual === String(check.value);
                } else if (check.kind === 'minColumns') {
                    const columns = actual.split(/\s+/).filter(Boolean);
                    passed = columns.length >= Number(check.value);
                }
                if (!passed) failures.push(check);
            }
        } else if (order.language === 'html') {
            const parser = new DOMParser();
            const parsed = parser.parseFromString(`<div id="root">${code}</div>`, 'text/html');
            const root = parsed.querySelector('#root');
            for (const check of order.checks) {
                if (check.kind === 'htmlSelector') {
                    if (!root.querySelector(check.selector)) failures.push(check);
                } else if (check.kind === 'htmlAttribute') {
                    const element = root.querySelector(check.selector);
                    const value = element ? element.getAttribute(check.attribute) || '' : '';
                    if (!value.startsWith(check.startsWith)) failures.push(check);
                }
            }
        } else if (order.language === 'js') {
            for (const check of order.checks) {
                let passed = false;
                try { passed = new RegExp(check.pattern, 'i').test(code); } catch (error) { passed = false; }
                if (!passed) failures.push(check);
            }
        }
        return failures;
    }

    function takeOrder(orderId) {
        const order = getOrder(orderId);
        if (!order || state.completedOrders.includes(orderId) || !state.unlockedOrders.includes(orderId)) return;
        state.activeOrderId = orderId;
        saveState();
        setScreen('work');
        renderWork();
    }

    function addReview(order) {
        state.reviews.unshift({
            orderId: order.id,
            title: order.title,
            client: order.client,
            stars: order.reviewStars || 5,
            text: order.reviewText || 'Спасибо за выполненную работу!',
            day: state.day,
        });
        state.reviews = state.reviews.slice(0, 30);
    }

    function createStoryAfterOrder(order) {
        if (order.id === 'order-1' && !state.storyFlags.annaThanks) {
            state.storyFlags.annaThanks = true;
            addMessage('Анна, кофейня «Точка»', 'Спасибо за кнопку! Я оставила тебе первый отзыв на пять звёзд. У меня есть знакомые предприниматели — буду рекомендовать тебя.');
        }
        if (order.id === 'order-2' && !state.storyFlags.urgentOffer) {
            state.storyFlags.urgentOffer = true;
            addMessage('Игорь, фотостудия «Кадр»', 'Есть небольшая срочная правка: могу доплатить 45 ₽, если возьмёшь её прямо сейчас. Но задача потребует немного дополнительных сил. Как поступим?', {
                choices: [
                    { id: 'accept', label: 'Согласиться: +45 ₽', money: 45, xp: 20, reputation: 2, energy: 8, response: 'Ты согласился на срочную правку, получил доплату и укрепил отношения с клиентом.' },
                    { id: 'decline', label: 'Вежливо отказаться', money: 0, xp: 0, reputation: 0, energy: 0, response: 'Ты вежливо отказался. Игорь понял, что у тебя уже есть план работ.' },
                ],
            });
        }
        if (order.id === 'order-3' && !state.storyFlags.referral) {
            state.storyFlags.referral = true;
            state.reputation = clamp(state.reputation + 3, 0, 100);
            addMessage('Анна, кофейня «Точка»', 'Я передала твой контакт Ольге из мастерской «Глина». Она ищет человека, который поможет с небольшими HTML-правками. Это рекомендация от меня!');
            addActivity('Анна порекомендовала тебя новому клиенту. Репутация +3.');
        }
        if (order.id === 'order-5' && !state.storyFlags.denReferral) {
            state.storyFlags.denReferral = true;
            addMessage('Денис, сервис «Починим»', 'Отличная работа с карточками. Наш партнёр готовит каталог услуг — у тебя уже достаточно навыков, чтобы взяться за более сложную вёрстку.');
        }
        if (order.id === 'order-7' && !state.storyFlags.urgentPremium) {
            state.storyFlags.urgentPremium = true;
            addMessage('Павел, клуб «Маршрут»', 'У нас изменились сроки запуска. Могу доплатить 60 ₽ за срочную проверку мобильной версии. Сможешь сегодня?', {
                choices: [
                    { id: 'accept', label: 'Взять срочную задачу: +60 ₽', money: 60, xp: 25, reputation: 2, energy: 10, response: 'Срочная проверка выполнена. Клиент оценил твою надёжность.' },
                    { id: 'decline', label: 'Отказаться и сохранить силы', money: 0, xp: 0, reputation: 0, energy: 0, response: 'Ты отказался от срочной задачи и сохранил время на текущие проекты.' },
                ],
            });
        }
        if (order.id === 'order-8' && !state.storyFlags.agencyInvite) {
            state.storyFlags.agencyInvite = true;
            addMessage('Кирилл, онлайн-школа «Навык»', 'Кнопка работает отлично. Мы небольшая команда и иногда ищем фрилансеров на JavaScript-задачи. После пары следующих проектов обсудим сотрудничество.');
        }
        if (order.id === 'order-10' && !state.storyFlags.agencyOffer) {
            state.storyFlags.agencyOffer = true;
            addMessage('Алексей, агентство «Север»', 'Поздравляю! У тебя уже есть портфолио, навыки и хорошие отзывы. Предлагаю периодически подключаться к нашим проектам. Это уже совсем другой уровень фриланса.');
        }
    }

    function checkCurrentOrder() {
        const order = getActiveOrder();
        if (!order) {
            showToast('Сейчас нет активного заказа. Загляни на доску заказов или в магазин.');
            return;
        }
        if (editor.value.length > 16000) {
            showFeedback('Для учебного проекта ограничим один файл 16 000 символами.', 'error');
            return;
        }

        updatePreview(editor.value, order);
        const failures = validateOrder(order);
        if (failures.length) {
            showFeedback(`Пока не готово. ${failures.map(item => item.label).join(' ')}`, 'error');
            return;
        }

        const energyCost = energyCostFor(order);
        if (state.energy < energyCost) {
            showFeedback(`Код подходит! Но сил маловато: нужно ${energyCost} EN. Купи кофе или закончи день, чтобы восстановиться.`, 'error');
            return;
        }

        const oldLevel = getCareer().level;
        const reward = rewardFor(order);
        state.energy = clamp(state.energy - energyCost, 0, getMaxEnergy());
        state.hunger = clamp(state.hunger - 4, 0, 100);
        state.money += reward;
        state.totalEarned = (Number(state.totalEarned) || 0) + reward;
        state.careerXp += order.xp;
        state.reputation = clamp(state.reputation + order.reputationGain, 0, 100);
        state.completedOrders.push(order.id);
        state.drafts[order.id] = editor.value;
        (order.learns || []).forEach(skill => {
            if (!state.learnedSkills.includes(skill)) state.learnedSkills.push(skill);
        });
        addReview(order);
        addActivity(`Заказ «${order.title}» выполнен. Получено ${formatMoney(reward)}, репутация +${order.reputationGain}, опыт +${order.xp} XP.`);
        createStoryAfterOrder(order);

        const newCareer = getCareer();
        if (newCareer.level > oldLevel) {
            addMessage('Система карьеры', `Поздравляем! Ты достиг ${newCareer.level}-го уровня: «${newCareer.title}». Открываются более сложные и дорогие проекты.`, { type: 'system' });
            addActivity(`Новый карьерный уровень: ${newCareer.level} — ${newCareer.title}.`);
        }

        refreshUnlocks();
        const next = getActiveOrder();
        state.activeOrderId = next ? next.id : null;
        saveState();
        renderAll();
        showFeedback(`Отлично! Клиент принял работу. На счёт поступило ${formatMoney(reward)}. Репутация +${order.reputationGain}, опыт +${order.xp} XP.`, 'success');
        showToast(`Проект закрыт: +${formatMoney(reward)} · +${order.xp} XP`);
    }

    function resetCode() {
        const order = getActiveOrder();
        if (!order) return;
        editor.value = order.starterCode;
        state.drafts[order.id] = editor.value;
        saveState();
        updatePreview(editor.value, order);
        updateEditorInfo();
        showFeedback('Код возвращён к исходному варианту.', 'success');
    }

    function buyItem(itemId) {
        const item = DATA.shopItems.find(product => product.id === itemId);
        if (!item) return;
        if (!item.repeatable && state.upgrades[item.id]) {
            showToast('Это улучшение уже куплено.');
            return;
        }
        if (state.money < item.price) {
            showToast('Пока не хватает денег. Выполни ещё один заказ.');
            return;
        }

        state.money -= item.price;
        if (item.effect.hunger) state.hunger = clamp(state.hunger + item.effect.hunger, 0, 100);
        if (item.effect.energy) state.energy = clamp(state.energy + item.effect.energy, 0, getMaxEnergy());
        if (!item.repeatable) state.upgrades[item.id] = true;
        state.purchases[item.id] = (state.purchases[item.id] || 0) + 1;

        if (item.effect.maxEnergy) state.energy = clamp(state.energy + 5, 0, getMaxEnergy());
        addActivity(`Покупка: «${item.name}» за ${formatMoney(item.price)}.`);
        if (item.id === 'monitor' || item.id === 'laptop' || item.id === 'internet') {
            addMessage('Система студии', `Рабочее место обновлено: «${item.name}». Новые возможности помогут брать более сложные заказы.`, { type: 'system' });
        }
        refreshUnlocks();
        saveState();
        renderAll();
        showToast(`Покупка: ${item.name}.`);
    }

    function handleMessageChoice(messageId, choiceId) {
        const message = state.messages.find(item => item.id === messageId);
        if (!message || message.resolved) return;
        const choice = message.choices.find(item => item.id === choiceId);
        if (!choice) return;
        const energyCost = Number(choice.energy) || 0;
        if (state.energy < energyCost) {
            showToast(`Для срочной задачи нужно ${energyCost} энергии. Отдохни или выпей кофе.`);
            return;
        }
        state.money += Number(choice.money) || 0;
        state.careerXp += Number(choice.xp) || 0;
        state.reputation = clamp(state.reputation + (Number(choice.reputation) || 0), 0, 100);
        state.energy = clamp(state.energy - energyCost, 0, getMaxEnergy());
        message.resolved = true;
        message.resultText = choice.response || 'Ответ отправлен клиенту.';
        addActivity(message.resultText);
        refreshUnlocks();
        saveState();
        renderAll();
        showToast('Ответ отправлен клиенту.');
    }

    function endDay() {
        const rent = DAILY_RENT;
        const internet = state.upgrades.internet ? DAILY_INTERNET_FEE : 0;
        const totalCosts = rent + internet;
        const before = state.money;
        state.money -= totalCosts;
        state.hunger = clamp(state.hunger - DAILY_HUNGER_LOSS, 0, 100);
        const restBonus = state.upgrades.chair ? 10 : 0;
        const rest = (state.hunger < 15 ? 25 : DAILY_REST) + restBonus;
        state.energy = clamp(state.energy + rest, 0, getMaxEnergy());
        state.day += 1;
        const rentMessage = before >= totalCosts ? 'Аренда и счета оплачены.' : 'После оплаты аренды и интернета баланс ушёл в минус.';
        addActivity(`Наступил день ${state.day}. ${rentMessage} Сон восстановил ${rest} энергии.`);
        saveState();
        renderAll();
        showToast(`Новый день! −${totalCosts} ₽ расходы, +${rest} EN отдыха.`);
    }

    function exportSave() {
        const payload = JSON.stringify({ ...state, version: SAVE_VERSION }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'devquest-save.json';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        showToast('Файл сохранения подготовлен.');
    }

    function resetGame() {
        const accepted = window.confirm('Начать заново? Текущий прогресс в этом браузере будет удалён.');
        if (!accepted) return;
        state = defaultState();
        try { localStorage.removeItem(STORAGE_KEY); } catch (error) { console.warn('Не удалось очистить localStorage:', error); }
        saveState();
        editor.dataset.orderId = '';
        renderAll();
        setScreen('dashboard');
        showToast('Новая карьера началась! Удачи.');
    }

    document.addEventListener('click', event => {
        const filterButton = event.target.closest('[data-order-filter]');
        if (filterButton) {
            orderFilter = filterButton.dataset.orderFilter;
            $$('[data-order-filter]').forEach(button => button.classList.toggle('active', button === filterButton));
            renderOrders();
            return;
        }
        const nav = event.target.closest('[data-screen]');
        if (nav) {
            setScreen(nav.dataset.screen);
            return;
        }
        const actionButton = event.target.closest('[data-action]');
        if (!actionButton || actionButton.disabled) return;
        const action = actionButton.dataset.action;
        if (action === 'open-current-order') {
            const order = getActiveOrder();
            if (order) takeOrder(order.id);
            else setScreen('orders');
        } else if (action === 'take-order') {
            takeOrder(actionButton.dataset.orderId);
        } else if (action === 'check-order') {
            checkCurrentOrder();
        } else if (action === 'reset-code') {
            resetCode();
        } else if (action === 'buy-item') {
            buyItem(actionButton.dataset.itemId);
        } else if (action === 'message-choice') {
            handleMessageChoice(actionButton.dataset.messageId, actionButton.dataset.choiceId);
        } else if (action === 'end-day') {
            endDay();
        } else if (action === 'export-save') {
            exportSave();
        } else if (action === 'reset-save') {
            resetGame();
        }
    });

    $('#profile-edit-form').addEventListener('submit', event => {
        event.preventDefault();
        const nickname = $('#profile-nickname-input').value.trim().replace(/\s+/g, ' ').slice(0, 20);
        if (!nickname) { showToast('Введи ник длиной от 1 до 20 символов.'); return; }
        state.nickname = nickname;
        const file = $('#profile-avatar-input').files?.[0];
        const apply = () => { saveState(); renderProfile(); showToast('Профиль сохранён.'); };
        if (!file) { apply(); return; }
        if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 1024 * 1024) {
            showToast('Выбери PNG, JPG, WEBP или GIF размером до 1 МБ.'); return;
        }
        const reader = new FileReader();
        reader.onload = () => { state.avatarData = String(reader.result || ''); apply(); };
        reader.onerror = () => showToast('Не удалось прочитать изображение. Попробуй другой файл.');
        reader.readAsDataURL(file);
    });

    editor.addEventListener('input', () => {
        const order = getActiveOrder();
        if (order) {
            state.drafts[order.id] = editor.value;
            saveState();
            updatePreview(editor.value, order);
        }
        updateEditorInfo();
        showFeedback('', '');
    });

    editor.addEventListener('scroll', () => {
        lineNumbers.scrollTop = editor.scrollTop;
    });

    editor.addEventListener('keydown', event => {
        if (event.key === 'Tab') {
            event.preventDefault();
            const start = editor.selectionStart;
            const end = editor.selectionEnd;
            editor.setRangeText('    ', start, end, 'end');
            editor.dispatchEvent(new Event('input', { bubbles: true }));
        }
        const activeOrder = getActiveOrder();
        if (event.key === '>' && activeOrder?.language === 'html') {
            const before = editor.value.slice(0, editor.selectionStart);
            const tag = before.match(/<([a-z][a-z0-9-]*)(?:\s[^<>]*)?$/i);
            if (tag && !/\/$/.test(before.trim())) {
                event.preventDefault(); const close = `</${tag[1]}>`; const pos = editor.selectionStart;
                editor.setRangeText(`>${close}`, pos, editor.selectionEnd, 'end'); editor.setSelectionRange(pos+1,pos+1); editor.dispatchEvent(new Event('input',{bubbles:true})); return;
            }
        }
        const pairs = {'(':')','[':']','{':'}','"':'"',"'":"'"};
        if (pairs[event.key] && editor.selectionStart === editor.selectionEnd && activeOrder?.language !== 'html') {
            event.preventDefault(); const pos=editor.selectionStart; editor.setRangeText(event.key+pairs[event.key],pos,pos,'end'); editor.setSelectionRange(pos+1,pos+1); editor.dispatchEvent(new Event('input',{bubbles:true}));
        }
    });

    // Миграция сохранений первой версии: новые поля дополняются значениями по умолчанию.
    let hasStoredSave = false;
    try { hasStoredSave = Boolean(localStorage.getItem(STORAGE_KEY)); } catch (error) { console.warn('Хранилище браузера недоступно:', error); }
    if (!hasStoredSave) saveState();
    refreshUnlocks();
    renderAll();
    const active = getActiveOrder();
    if (active) {
        editor.dataset.orderId = active.id;
        editor.value = typeof state.drafts[active.id] === 'string' ? state.drafts[active.id] : active.starterCode;
        updatePreview(editor.value, active);
    } else {
        updatePreview('', null);
    }
    saveState();
})();

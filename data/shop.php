<?php
/** Каталог магазина. effect применяется игровой логикой браузера. */

return [
    [
        'id' => 'bread', 'name' => 'Булочка и чай', 'category' => 'Еда',
        'description' => 'Быстрый перекус из магазина у дома.', 'price' => 15, 'icon' => 'FOOD',
        'effect' => ['hunger' => 25], 'repeatable' => true, 'button' => 'Перекусить',
    ],
    [
        'id' => 'lunch', 'name' => 'Нормальный обед', 'category' => 'Еда',
        'description' => 'Сытный обед. Помогает вернуться к работе.', 'price' => 32, 'icon' => 'MEAL',
        'effect' => ['hunger' => 55], 'repeatable' => true, 'button' => 'Купить обед',
    ],
    [
        'id' => 'coffee', 'name' => 'Большой кофе', 'category' => 'Энергия',
        'description' => 'Помогает взбодриться, но не заменяет сон.', 'price' => 18, 'icon' => 'CAFÉ',
        'effect' => ['energy' => 25], 'repeatable' => true, 'button' => 'Выпить кофе',
    ],
    [
        'id' => 'chair', 'name' => 'Эргономичное кресло', 'category' => 'Мебель',
        'description' => 'После сна восстанавливается на 10 энергии больше.', 'price' => 90, 'icon' => 'SEAT',
        'effect' => ['restBonus' => 10], 'repeatable' => false, 'button' => 'Купить кресло',
    ],
    [
        'id' => 'desk', 'name' => 'Рабочий стол', 'category' => 'Мебель',
        'description' => 'Увеличивает максимальный запас энергии на 10.', 'price' => 140, 'icon' => 'DESK',
        'effect' => ['maxEnergy' => 10], 'repeatable' => false, 'button' => 'Обустроить место',
    ],
    [
        'id' => 'laptop', 'name' => 'Ноутбук помощнее', 'category' => 'Техника',
        'description' => 'Увеличивает максимум энергии на 20 и открывает крупные JavaScript-заказы.', 'price' => 220, 'icon' => 'DEV',
        'effect' => ['maxEnergy' => 20], 'repeatable' => false, 'button' => 'Купить ноутбук',
    ],
    [
        'id' => 'monitor', 'name' => 'Второй монитор', 'category' => 'Техника',
        'description' => 'Удобнее работать с макетом и кодом. Снижает расход энергии за заказ на 2.', 'price' => 160, 'icon' => 'VIEW',
        'effect' => ['energyCostReduction' => 2], 'repeatable' => false, 'button' => 'Добавить монитор',
    ],
    [
        'id' => 'internet', 'name' => 'Стабильный интернет', 'category' => 'Связь',
        'description' => 'Открывает удалённые заказы. Дополнительно +8 ₽ расходов за каждый игровой день.', 'price' => 120, 'icon' => 'NET',
        'effect' => ['remoteJobs' => true], 'repeatable' => false, 'button' => 'Подключить интернет',
    ],
    [
        'id' => 'css-course', 'name' => 'Мини-курс по CSS', 'category' => 'Обучение',
        'description' => 'Практический курс: +15 ₽ к оплате каждого следующего заказа.', 'price' => 110, 'icon' => 'CSS',
        'effect' => ['rewardBonus' => 15], 'repeatable' => false, 'button' => 'Купить курс',
    ],
];

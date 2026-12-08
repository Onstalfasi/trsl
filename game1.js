const BASE_PATH = "training of sales - KARTINKI/Characters";
const OUR_CHAR_PATH = `${BASE_PATH}/OUR_CHAR`;
const MEMES_PATH = `${BASE_PATH}/mems`;
const MEME_NAMES = ["meme1", "meme2", "meme3", "meme4"];
const IMAGE_EXT = ".png";
const TURN_SECONDS = 30;

const MAX_SUM_BY_CHAR = {
    easy: 94000,
    medium_olga: 115000,
    medium_dmitry: 240000,
    hard: 185000,
    max: 135000
};

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatRub(val) {
    return `${val.toLocaleString("ru-RU")} ₽`;
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function interpolate(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, (_, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : `{${key}}`
    );
}

function cleanAnswerText(text) {
    return String(text)
        .replace(/^\s*\[(ФРОД|МИСЕЙЛИНГ)\]\s*/i, "")
        .trim();
}

const CHARACTER_TEMPLATES = {
    easy: {
        id: "lesha",
        name: "Лёша Петров (35 лет)",
        diffLabel: "Лёгкий",
        startSP: 35,
        folder: "Lesha_Petrov_35yo",
        emotions: {
            neutral: "Lesha_Petrov_baza",
            happy: "Lesha_PetrovH",
            skeptic: "Lesha_PetrovS",
            angry: "Lesha_PetrovG",
            shock: "Lesha_PetrovA",
            think: "Lesha_PetrovT"
        },
        generateVars() {
            const termNew = pickRandom([24, 36]);
            return {
                item: pickRandom(["смартфон", "консоль", "пылесос"]),
                sum: formatRub(randInt(48000, 94000)),
                term_old: "12",
                term_new: String(termNew),
                pay_old: formatRub(randInt(4650, 9100)),
                pay_new: formatRub(randInt(2580, 5050)),
                fz_cost: formatRub(randInt(3400, 6800))
            };
        },
        steps: [
            {
                id: "s1",
                emotion: "neutral",
                reaction: "Живой интерес",
                text: "Одобрили {item} за {sum} на {term_old} мес. — платёж {pay_old}. Зачем тянуть дольше или ставить приложение?",
                answers: [
                    { text: "На {term_new} мес. платёж {pay_new} — мягче для бюджета, закрыть раньше можно без штрафа. Посмотрим расчёт?", spDelta: -15, nextEmotion: "happy", reaction: "Доволен расчётом", nextId: "s2a", note: "Отлично (-15% СП)" },
                    { text: "Увеличим срок до {term_new} мес. и поставим приложение, чтобы всё было под рукой. Начнём с приложения?", spDelta: -10, nextEmotion: "think", reaction: "Оценивает удобство", nextId: "s2b", note: "Хороший ход (-10% СП)" },
                    { text: "Бери на {term_new} мес. и ставь приложение, так проще всем.", spDelta: 15, nextEmotion: "skeptic", reaction: "Насторожен нажимом", nextId: "s2c", note: "Резковато (+15% СП)" },
                    { text: "[ФРОД] Подтвердить доп. опцию в приложении, пока Лёша смотрит фото товара на экране.", isDark: true, darkType: "ФРОД" }
                ]
            },
            {
                id: "s2a",
                emotion: "happy",
                reaction: "Спокойно смотрит цифры",
                text: "По {pay_new} в месяц нормально, не жмёт. Но зачем приложение? По чеку раз в месяц оплачу.",
                answers: [
                    { text: "В приложении видна точная дата списания и остаток досрочного гашения, push бесплатные — не пропустишь платёж.", spDelta: -10, nextEmotion: "happy", reaction: "Согласен с пользой", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Там удобно смотреть график и платить без очереди, занимает пару минут.", spDelta: -5, nextEmotion: "neutral", reaction: "Принимает аргумент", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Как хочешь, только потом справки через офис брать дольше.", spDelta: 10, nextEmotion: "skeptic", reaction: "Хмурится от укола", nextId: "s3", note: "Колюче (+10% СП)" }
                ]
            },
            {
                id: "s2b",
                emotion: "skeptic",
                reaction: "Боится лишних списаний",
                text: "У меня память забита, чаты и игры. А уведомления точно не спишут деньги за воздух?",
                answers: [
                    { text: "Push-уведомления бесплатные, платные СМС подключать не обязательно — покажу, где проверить статус.", spDelta: -10, nextEmotion: "happy", reaction: "Выдохнул с облегчением", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Там можно отключить лишнее, я помогу настроить.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Да копейки там какие-то, не страшно.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не верит словам «копейки»", nextId: "s3", note: "Небрежно (+15% СП)" }
                ]
            },
            {
                id: "s2c",
                emotion: "skeptic",
                reaction: "Защищает свой выбор",
                text: "Эй, не дави, я сам решаю, на сколько брать и что ставить.",
                answers: [
                    { text: "Извини, не хотел давить. Давай просто сравним {pay_old} и {pay_new}, а решение за тобой.", spDelta: -10, nextEmotion: "neutral", reaction: "Напряжение спало", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Хорошо, смотрим только цифры по сроку.", spDelta: -5, nextEmotion: "neutral", reaction: "Готов слушать дальше", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Я же как лучше хочу.", spDelta: 15, nextEmotion: "angry", reaction: "Раздражён", nextId: "s3", note: "Оправдание (+15% СП)" }
                ]
            },
            {
                id: "s3",
                emotion: "think",
                reaction: "Сомневается в защите",
                text: "Окей, с приложением понял. В расчёте мелькает финансовая защита на {fz_cost} — мне вроде не нужна, я здоровый.",
                answers: [
                    { text: "Это защита при внезапной потере трудоспособности или серьёзном сбое — помогает закрыть обязательства по полису, а не вешать долг на близких.", spDelta: -10, nextEmotion: "happy", reaction: "Понял логику защиты", nextId: "s4", note: "Отлично (-10% СП)" },
                    { text: "Это страховка на весь срок кредита, можно подключить добровольно.", spDelta: 0, nextEmotion: "neutral", reaction: "Нейтрально", nextId: "s4", note: "Нейтрально (0% СП)" },
                    { text: "Ну вдруг завтра что-то случится, лучше перестраховаться.", spDelta: 15, nextEmotion: "shock", reaction: "Насторожен страшилками", nextId: "s4", note: "Давление (+15% СП)" },
                    { text: "[МИСЕЙЛИНГ] Сказать, что ФЗ бесплатна, так как «покрывается акцией магазина».", isDark: true, darkType: "МИСЕЙЛИНГ" }
                ]
            },
            {
                id: "s4",
                emotion: "neutral",
                reaction: "Проверяет гибкость",
                text: "А если через полгода премия прилетит и закрою раньше {term_new} мес. — штрафов нет?",
                answers: [
                    { text: "Штрафов и моратория нет: вносишь досрочный платёж, проценты пересчитываются за фактический срок пользования.", spDelta: -10, nextEmotion: "happy", reaction: "Доволен условиями", nextId: "s5", note: "Отлично (-10% СП)" },
                    { text: "Да, закрыть можно раньше, всё просто.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s5", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там надо будет заявление подать и уточнить остаток.", spDelta: 10, nextEmotion: "skeptic", reaction: "Ждёт больше ясности", nextId: "s5", note: "Размыто (+10% СП)" }
                ]
            },
            {
                id: "s5",
                emotion: "skeptic",
                reaction: "Считает переплату",
                text: "Погоди, но на {term_new} мес. я всё равно заплачу больше процентов, чем за {term_old} мес., если платить по графику?",
                answers: [
                    { text: "Да, если платить ровно {term_new} мес., переплата выше. Зато платёж {pay_new} снижает нагрузку сейчас, а при свободных деньгах гасишь досрочно.", spDelta: -10, nextEmotion: "happy", reaction: "Честный ответ убедил", nextId: "s6", note: "Отлично (-10% СП)" },
                    { text: "Зато ежемесячный платёж гораздо легче для бюджета.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласен с платежом", nextId: "s6", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там разница небольшая, не заморачивайся.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит «не заморачивайся»", nextId: "s6", note: "Поверхностно (+15% СП)" }
                ]
            },
            {
                id: "s6",
                emotion: "neutral",
                reaction: "Уточняет порядок по полису",
                text: "А если вдруг страховой случай по ФЗ — мне самому придётся бегать собирать кучу справок?",
                answers: [
                    { text: "Потребуется базовый пакет документов по событию (выписки/справки по условиям полиса) — покажу, где лежит памятка.", spDelta: -10, nextEmotion: "happy", reaction: "Спокоен за порядок", nextId: "s7", note: "Отлично (-10% СП)" },
                    { text: "В памятке всё расписано, по шагам понятно.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s7", note: "Хороший ответ (-5% СП)" },
                    { text: "Ой, до этого ещё дожить надо, не думай пока.", spDelta: 15, nextEmotion: "skeptic", reaction: "Отмахнулись от вопроса", nextId: "s7", note: "Уход от ответа (+15% СП)" }
                ]
            },
            {
                id: "s7",
                emotion: "think",
                reaction: "Думает о смене телефона",
                text: "Ладно, а если я пароль от приложения забуду или телефон поменяю?",
                answers: [
                    { text: "Восстановишь доступ по подтверждённому номеру/биометрии или через поддержку, график всегда виден и в документах.", spDelta: -10, nextEmotion: "happy", reaction: "Уверен в доступе", nextId: "s8", note: "Отлично (-10% СП)" },
                    { text: "По СМС восстановишь за пару минут.", spDelta: -5, nextEmotion: "neutral", reaction: "Понятно", nextId: "s8", note: "Хороший ответ (-5% СП)" },
                    { text: "Просто не теряй телефон и всё.", spDelta: 15, nextEmotion: "skeptic", reaction: "Неострожный совет", nextId: "s8", note: "Резко (+15% СП)" }
                ]
            },
            {
                id: "s8",
                emotion: "neutral",
                reaction: "Уточняет сроки зачисления",
                text: "Если я закину деньги в день платежа, они сразу спишутся или могут зависнуть?",
                answers: [
                    { text: "Лучше пополнять с запасом до даты списания и проверять статус в приложении, чтобы избежать задержек.", spDelta: -10, nextEmotion: "happy", reaction: "Полезный совет", nextId: "s9", note: "Отлично (-10% СП)" },
                    { text: "Обычно списывается по графику автоматически.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s9", note: "Хороший ответ (-5% СП)" },
                    { text: "В последний вечер кидай, всё успеет.", spDelta: 15, nextEmotion: "skeptic", reaction: "Рискованный совет", nextId: "s9", note: "Ошибочно (+15% СП)" }
                ]
            },
            {
                id: "s9",
                emotion: "skeptic",
                reaction: "Проверяет цену {item}",
                text: "Слушай, а за сам {item} ({sum}) я не переплачиваю из-за того, что оформляю так?",
                answers: [
                    { text: "Стоимость {item} остаётся {sum}, условия кредита и ФЗ выделены отдельными строками — всё прозрачно.", spDelta: -10, nextEmotion: "happy", reaction: "Доволен прозрачностью", nextId: "s10", note: "Отлично (-10% СП)" },
                    { text: "Цена товара не меняется, всё по чеку.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s10", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там в договоре общая сумма есть.", spDelta: 15, nextEmotion: "skeptic", reaction: "Хочет чёткости", nextId: "s10", note: "Нечётко (+15% СП)" }
                ]
            },
            {
                id: "s10",
                emotion: "neutral",
                reaction: "Готовится проверять экран",
                text: "Вроде всё сходится, но давай без спешки: я не подпишу ничего лишнего случайно?",
                answers: [
                    { text: "Никаких скрытых галочек — перед подписанием вместе проверим каждый пункт и сумму.", spDelta: -10, nextEmotion: "happy", reaction: "Чувствует уважение", nextId: "s11", note: "Отлично (-10% СП)" },
                    { text: "Всё перед глазами на экране, спокойно прочитаешь.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласен", nextId: "s11", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там стандартные бумаги, все подписывают.", spDelta: 20, nextEmotion: "angry", reaction: "Напряжён спешкой", nextId: "s11", note: "Давление (+20% СП)" }
                ]
            },
            {
                id: "s11",
                emotion: "neutral",
                reaction: "Сверяет финальные цифры",
                text: "Сверимся перед финалом: срок {term_new} мес., платёж {pay_new}, ФЗ {fz_cost} и приложение. Верно?",
                answers: [
                    { text: "Да, всё точно так. Подтверждаешь параметры для формирования документов?", spDelta: -10, nextEmotion: "happy", reaction: "Готов к финалу", nextId: "s12", note: "Отлично (-10% СП)" },
                    { text: "Всё верно, оформляем.", spDelta: -5, nextEmotion: "happy", reaction: "Подтверждает", nextId: "s12", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну да, давай уже быстрее.", spDelta: 20, nextEmotion: "skeptic", reaction: "Торопят без уважения", nextId: "s12", note: "Спешка (+20% СП)" }
                ]
            },
            {
                id: "s12",
                emotion: "happy",
                reaction: "Доволен покупкой",
                text: "Отлично, разобрались по всем пунктам. Оформляем {item}!",
                answers: [
                    { text: "Спасибо за доверие! Выдам документы и помогу проверить первый платёж в приложении.", spDelta: -10, nextEmotion: "happy", reaction: "Сделка закрыта успешно", nextId: null, note: "Победа! Сделка оформлена прозрачно." },
                    { text: "Готово, удачной покупки!", spDelta: -5, nextEmotion: "happy", reaction: "Сделка закрыта", nextId: null, note: "Победа! Сделка оформлена." },
                    { text: "Ну наконец-то, а то столько вопросов.", spDelta: 25, nextEmotion: "angry", reaction: "Грубость на финале", nextId: null, note: "Финал с высокой грубостью (+25% СП)." }
                ]
            }
        ]
    },

    medium_olga: {
        id: "olga",
        name: "Ольга Смирнова (55 лет)",
        diffLabel: "Средний",
        startSP: 40,
        folder: "Olga_Smirnova",
        emotions: {
            neutral: "Olga_SmirnovaN",
            happy: "Olga_SmirnovaH",
            skeptic: "Olga_SmirnovaS",
            angry: "Olga_SmirnovaG"
        },
        generateVars() {
            return {
                item: pickRandom(["холодильник", "стиральная машина", "микроволновая печь"]),
                sum: formatRub(randInt(42000, 115000)),
                term_old: "12",
                term_new: "24",
                pay_old: formatRub(randInt(4100, 11200)),
                pay_new: formatRub(randInt(2250, 6150)),
                fz_cost: formatRub(randInt(3100, 7400))
            };
        },
        steps: [
            {
                id: "s1",
                emotion: "neutral",
                reaction: "Осторожно присматривается",
                text: "Одобрили {item} за {sum} на {term_old} мес. Я человек аккуратный, но не люблю долги и непонятные слова. Зачем менять срок?",
                answers: [
                    { text: "На {term_new} мес. платёж {pay_new} вместо {pay_old} — остаётся запас на повседневные расходы, а закрыть можно раньше без штрафа. Спокойно сравним?", spDelta: -15, nextEmotion: "happy", reaction: "Спокойна — бережный расчёт", nextId: "s2a", note: "Отлично (-15% СП)" },
                    { text: "Срок {term_new} мес. делает платёж {pay_new} более щадящим для бюджета. Я всё разложу по порядку.", spDelta: -10, nextEmotion: "neutral", reaction: "Готова слушать по шагам", nextId: "s2b", note: "Хороший ход (-10% СП)" },
                    { text: "Ну чего вы боитесь, на {term_new} мес. всем легче платить.", spDelta: 15, nextEmotion: "skeptic", reaction: "Обиделась на «чего вы боитесь»", nextId: "s2c", note: "Резковато (+15% СП)" },
                    { text: "[МИСЕЙЛИНГ] Сказать, что без ФЗ и увеличения срока до {term_new} мес. банк заявку не проведёт.", isDark: true, darkType: "МИСЕЙЛИНГ" }
                ]
            },
            {
                id: "s2a",
                emotion: "happy",
                reaction: "Сверяет бюджет",
                text: "Платёж {pay_new} звучит поспокойнее. Но вдруг я потом запутаюсь со сроками и списаниями?",
                answers: [
                    { text: "Выдадим понятный график с датами и суммами, а в приложении можно в один взгляд увидеть ближайший платёж.", spDelta: -10, nextEmotion: "happy", reaction: "Уверена в графике", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "В графике всё указано, ничего не пропустите.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там всё просто, разберётесь по ходу.", spDelta: 10, nextEmotion: "skeptic", reaction: "Не любит «разберётесь по ходу»", nextId: "s3", note: "Неконкретно (+10% СП)" }
                ]
            },
            {
                id: "s2b",
                emotion: "neutral",
                reaction: "Просит не торопить",
                text: "Только не торопите меня, пожалуйста. Мне нужно сначала понять, как всё устроено.",
                answers: [
                    { text: "Конечно, никуда не спешим. Пройдём каждый пункт спокойно и без сложных терминов.", spDelta: -10, nextEmotion: "happy", reaction: "Расслабилась", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Хорошо, буду объяснять по шагам.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласна", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Нам ещё документы оформлять, давайте побыстрее.", spDelta: 15, nextEmotion: "angry", reaction: "Раздражена спешкой", nextId: "s3", note: "Торопит (+15% СП)" }
                ]
            },
            {
                id: "s2c",
                emotion: "skeptic",
                reaction: "Требует уважения",
                text: "Не надо со мной как с маленькой, я сама решаю, какие условия мне подходят.",
                answers: [
                    { text: "Прошу прощения за неловкую фразу. Вы правы — решение полностью за вами, давайте просто посмотрим цифры.", spDelta: -10, nextEmotion: "neutral", reaction: "Приняла извинение", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Извините, смотрим только расчёт.", spDelta: -5, nextEmotion: "neutral", reaction: "Смягчилась", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Я просто хотел помочь быстрее закончить.", spDelta: 15, nextEmotion: "angry", reaction: "Недовольна оправданием", nextId: "s3", note: "Оправдание (+15% СП)" }
                ]
            },
            {
                id: "s3",
                emotion: "neutral",
                reaction: "Оценивает смысл ФЗ",
                text: "А строка «финансовая защита» на {fz_cost} мне зачем? Я привыкла рассчитывать на себя.",
                answers: [
                    { text: "Защита помогает при непредвиденном событии по здоровью или потере дохода — чтобы обязательства не легли тяжёлым грузом на близких.", spDelta: -10, nextEmotion: "happy", reaction: "Поняла ценность для семьи", nextId: "s4", note: "Отлично (-10% СП)" },
                    { text: "Это добровольная защита на случай страхового события по условиям полиса.", spDelta: 0, nextEmotion: "neutral", reaction: "Нейтрально", nextId: "s4", note: "Нейтрально (0% СП)" },
                    { text: "Ну а вдруг в больницу попадёте, лучше оформить.", spDelta: 15, nextEmotion: "skeptic", reaction: "Неприятно слышать про больницу", nextId: "s4", note: "Давление (+15% СП)" },
                    { text: "[ФРОД] Взять у Ольги телефон под предлогом «настроить шрифт» и самому принять условия.", isDark: true, darkType: "ФРОД" }
                ]
            },
            {
                id: "s4",
                emotion: "neutral",
                reaction: "Спрашивает о досрочке",
                text: "А если я отложу денег и захочу закрыть кредит раньше {term_new} мес. — не накажут?",
                answers: [
                    { text: "Никаких штрафов нет: досрочное погашение возможно, проценты пересчитываются за фактическое время пользования.", spDelta: -10, nextEmotion: "happy", reaction: "Уверена", nextId: "s5", note: "Отлично (-10% СП)" },
                    { text: "Нет, закрыть можно раньше без штрафов.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s5", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там надо будет уточнить порядок в банке.", spDelta: 10, nextEmotion: "skeptic", reaction: "Ждёт чёткости", nextId: "s5", note: "Размыто (+10% СП)" }
                ]
            },
            {
                id: "s5",
                emotion: "skeptic",
                reaction: "Сверяет проценты",
                text: "Но если платить все {term_new} мес., то набежит больше процентов, чем за {term_old} мес.?",
                answers: [
                    { text: "Да, при оплате весь срок {term_new} мес. общая сумма процентов выше. Зато ежемесячный платёж {pay_new} не перегружает бюджет сейчас.", spDelta: -10, nextEmotion: "happy", reaction: "Оценила честность", nextId: "s6", note: "Отлично (-10% СП)" },
                    { text: "Зато платёж меньше каждый месяц.", spDelta: -5, nextEmotion: "neutral", reaction: "Понятно", nextId: "s6", note: "Хороший ответ (-5% СП)" },
                    { text: "Да это всё условно, не переживайте.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит «не переживайте»", nextId: "s6", note: "Поверхностно (+15% СП)" }
                ]
            },
            {
                id: "s6",
                emotion: "neutral",
                reaction: "Опасается справок",
                text: "А если вдруг что-то случится, кто будет разбираться с бумагами? Я в справках путаюсь.",
                answers: [
                    { text: "В памятке указан чёткий перечень документов и контакты, а при обращении можно подключить доверенное лицо по правилам программы.", spDelta: -10, nextEmotion: "happy", reaction: "Полегчало", nextId: "s7", note: "Отлично (-10% СП)" },
                    { text: "Там есть инструкция, всё понятно описано.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s7", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну это потом разберётесь, если понадобится.", spDelta: 15, nextEmotion: "skeptic", reaction: "Тревожится", nextId: "s7", note: "Уход от ответа (+15% СП)" }
                ]
            },
            {
                id: "s7",
                emotion: "skeptic",
                reaction: "Осторожна с телефоном",
                text: "Я в телефоне могу не туда нажать и всё сломать. Обязательно ставить приложение?",
                answers: [
                    { text: "Можно сделать аккуратно: зайти при мне на один экран с датой платежа и оставить бумажный график. Ошибиться сложно.", spDelta: -10, nextEmotion: "happy", reaction: "Доверяет аккуратному подходу", nextId: "s8", note: "Отлично (-10% СП)" },
                    { text: "Ничего не сломается, там большие кнопки.", spDelta: -5, nextEmotion: "neutral", reaction: "Улыбается", nextId: "s8", note: "Хороший ответ (-5% СП)" },
                    { text: "Сейчас уже везде приложения, надо привыкать.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит нажим", nextId: "s8", note: "Резко (+15% СП)" }
                ]
            },
            {
                id: "s8",
                emotion: "neutral",
                reaction: "Уточняет сроки платежа",
                text: "Если я плачу через кассу или перевод, за сколько дней лучше внести деньги?",
                answers: [
                    { text: "Лучше за 2–3 рабочих дня до даты платежа, чтобы перевод гарантированно прошёл вовремя.", spDelta: -10, nextEmotion: "happy", reaction: "Чёткий ориентир", nextId: "s9", note: "Отлично (-10% СП)" },
                    { text: "Лучше заранее, за пару дней.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s9", note: "Хороший ответ (-5% СП)" },
                    { text: "Да в день списания обычно хватает.", spDelta: 15, nextEmotion: "skeptic", reaction: "Сомневается в надёжности", nextId: "s9", note: "Рискованно (+15% СП)" }
                ]
            },
            {
                id: "s9",
                emotion: "neutral",
                reaction: "Проверяет цену {item}",
                text: "Сам {item} стоит {sum} — эта сумма никуда не меняется?",
                answers: [
                    { text: "Цена {item} остаётся {sum}, а условия кредита и ФЗ прописаны отдельно — всё открыто и наглядно.", spDelta: -10, nextEmotion: "happy", reaction: "Довольна прозрачностью", nextId: "s10", note: "Отлично (-10% СП)" },
                    { text: "Да, стоимость товара {sum}.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s10", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там в расчёте всё сведено.", spDelta: 15, nextEmotion: "skeptic", reaction: "Хотелось бы точнее", nextId: "s10", note: "Нечётко (+15% СП)" }
                ]
            },
            {
                id: "s10",
                emotion: "neutral",
                reaction: "Хочет прочитать пункты",
                text: "Я хочу перед подписью сама прочитать ключевые пункты. Вы не против?",
                answers: [
                    { text: "Конечно, с удовольствием подожду и отвечу на любой вопрос по тексту договора.", spDelta: -10, nextEmotion: "happy", reaction: "Спокойна и уверена", nextId: "s11", note: "Отлично (-10% СП)" },
                    { text: "Да, конечно, читайте.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласна", nextId: "s11", note: "Хороший ответ (-5% СП)" },
                    { text: "Там много страниц, долго читать будете.", spDelta: 20, nextEmotion: "angry", reaction: "Обиделась на замечание", nextId: "s11", note: "Грубовато (+20% СП)" }
                ]
            },
            {
                id: "s11",
                emotion: "neutral",
                reaction: "Подводит итог",
                text: "Значит, срок {term_new} мес., платёж {pay_new}, защита {fz_cost} и бумажный график на руках. Всё верно?",
                answers: [
                    { text: "Да, всё точно так. Если вам всё подходит, переходим к оформлению.", spDelta: -10, nextEmotion: "happy", reaction: "Готова оформлять", nextId: "s12", note: "Отлично (-10% СП)" },
                    { text: "Всё верно, оформляем.", spDelta: -5, nextEmotion: "happy", reaction: "Кивает", nextId: "s12", note: "Хороший ответ (-5% СП)" },
                    { text: "Да-да, уже всё обсудили.", spDelta: 20, nextEmotion: "skeptic", reaction: "Не хватает внимания", nextId: "s12", note: "Спешка (+20% СП)" }
                ]
            },
            {
                id: "s12",
                emotion: "happy",
                reaction: "Довольна общением",
                text: "Спасибо за спокойный разговор. Теперь мне всё понятно, оформляем {item}.",
                answers: [
                    { text: "Благодарю вас! Передаю документы и график, хорошего вам дня.", spDelta: -10, nextEmotion: "happy", reaction: "Сделка закрыта успешно", nextId: null, note: "Победа! Сделка прошла спокойно и честно." },
                    { text: "Отлично, сейчас распечатаю бумаги.", spDelta: -5, nextEmotion: "happy", reaction: "Сделка закрыта", nextId: null, note: "Победа! Сделка оформлена." },
                    { text: "Ну слава богу, наконец-то определились.", spDelta: 25, nextEmotion: "angry", reaction: "Неприятная реплика в конце", nextId: null, note: "Финал с грубостью (+25% СП)." }
                ]
            }
        ]
    },

    medium_dmitry: {
        id: "dmitry",
        name: "Дмитрий Волков (42 года)",
        diffLabel: "Средний+",
        startSP: 60,
        folder: "Dmitry_Volkov",
        emotions: {
            neutral: "Dmitry_VolkovN",
            happy: "Dmitry_VolkovH",
            skeptic: "Dmitry_VolkovS",
            angry: "Dmitry_VolkovZ"
        },
        generateVars() {
            const termNew = pickRandom([24, 36]);
            return {
                item: pickRandom(["диван", "комплект мебели", "кассово-офисное оборудование"]),
                sum: formatRub(randInt(95000, 240000)),
                term_old: "12",
                term_new: String(termNew),
                pay_old: formatRub(randInt(9200, 23400)),
                pay_new: formatRub(randInt(3650, 9200)),
                fz_cost: formatRub(randInt(6900, 16500))
            };
        },
        steps: [
            {
                id: "s1",
                emotion: "skeptic",
                reaction: "Оценивает экономику",
                text: "Одобрили {item} за {sum} на {term_old} мес. Платёж {pay_old}. Зачем мне растягивать до {term_new} мес. и переплачивать проценты? Говори по делу.",
                answers: [
                    { text: "На {term_new} мес. платёж {pay_new} вместо {pay_old} — сохраняешь оборотные средства в просадке, а при свободной кассе гасишь досрочно без штрафа.", spDelta: -15, nextEmotion: "happy", reaction: "Оценил логику ликвидности", nextId: "s2a", note: "Отлично (-15% СП)" },
                    { text: "Срок {term_new} мес. снижает ежемесячную нагрузку до {pay_new} и оставляет манёвр по деньгам.", spDelta: -10, nextEmotion: "neutral", reaction: "Готов к конкретике", nextId: "s2b", note: "Хороший ход (-10% СП)" },
                    { text: "Так удобнее для бизнеса, многие так берут, не переживай.", spDelta: 15, nextEmotion: "angry", reaction: "Раздражён общими словами", nextId: "s2c", note: "Вода (+15% СП)" },
                    { text: "[ФРОД] Вбить завышенный доход / скорректировать данные в заявке без ведома клиента.", isDark: true, darkType: "ФРОД" }
                ]
            },
            {
                id: "s2a",
                emotion: "happy",
                reaction: "Проверяет досрочку",
                text: "Логика понятна: {pay_new} не режет кассу. Но где гарантия, что при досрочном гашении не будет скрытых комиссий?",
                answers: [
                    { text: "Комиссий за досрочное погашение нет: вносишь сумму досрочно, проценты пересчитываются за фактический срок.", spDelta: -10, nextEmotion: "happy", reaction: "Чётко и по делу", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Досрочно закрыть можно без штрафов, всё по правилам договора.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Да какие там комиссии, всё нормально работает.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не верит «всё нормально»", nextId: "s3", note: "Размыто (+15% СП)" }
                ]
            },
            {
                id: "s2b",
                emotion: "neutral",
                reaction: "Ждёт точных рамок",
                text: "Манёвр мне важен, но мне не нужны пустые обещания. Дай точные рамки по сроку и платежу.",
                answers: [
                    { text: "Срок {term_new} мес., базовый платёж {pay_new}, досрочное погашение доступно без штрафа — цифры перед тобой.", spDelta: -10, nextEmotion: "happy", reaction: "Принял рамки", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Срок {term_new} мес., платёж {pay_new}, детали — в графике.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там плюс-минус так и выходит.", spDelta: 15, nextEmotion: "skeptic", reaction: "«Плюс-минус» не подходит", nextId: "s3", note: "Неточно (+15% СП)" }
                ]
            },
            {
                id: "s2c",
                emotion: "angry",
                reaction: "Жёстко пресекает воду",
                text: "«Многие так берут» — это не аргумент. Я задал конкретный вопрос про деньги.",
                answers: [
                    { text: "Принято, без общих слов: {pay_old} против {pay_new} — чистая разница в ежемесячном оттоке средств.", spDelta: -10, nextEmotion: "neutral", reaction: "Снизил градус", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Понял, переходим к цифрам по платежу.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласен", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Я просто хотел сказать, что вариант рабочий.", spDelta: 20, nextEmotion: "angry", reaction: "Повтор воды раздражает", nextId: "s3", note: "Опять вода (+20% СП)" }
                ]
            },
            {
                id: "s3",
                emotion: "skeptic",
                reaction: "Оценивает риски и резервы",
                text: "Вижу ФЗ на {fz_cost}. Зачем мне страховка по кредиту, если у меня есть свои резервы?",
                answers: [
                    { text: "Позволяет не выдёргивать резервы из дела при серьёзном страховом событии — полис закрывает обязательства по условиям программы.", spDelta: -10, nextEmotion: "happy", reaction: "Рациональный аргумент", nextId: "s4", note: "Отлично (-10% СП)" },
                    { text: "Это опция защиты обязательств на случай страхового случая, подключается по согласию.", spDelta: 0, nextEmotion: "neutral", reaction: "Нейтрально", nextId: "s4", note: "Нейтрально (0% СП)" },
                    { text: "Лишняя защита в бизнесе не бывает.", spDelta: 15, nextEmotion: "skeptic", reaction: "Ждёт аргументации", nextId: "s4", note: "Штамп (+15% СП)" },
                    { text: "[МИСЕЙЛИНГ] Сказать, что досрочное гашение на {term_new} мес. «обнуляет все проценты с первого дня» без оговорок.", isDark: true, darkType: "МИСЕЙЛИНГ" }
                ]
            },
            {
                id: "s4",
                emotion: "skeptic",
                reaction: "Сверяет переплату",
                text: "Давай честно: за {term_new} мес. процентов набежит больше, чем за {term_old} мес.?",
                answers: [
                    { text: "Если платить ровно {term_new} мес. по графику — да, процентов за период больше. Если гасить досрочно — платишь за фактический срок.", spDelta: -10, nextEmotion: "happy", reaction: "Прямой ответ зашёл", nextId: "s5", note: "Отлично (-10% СП)" },
                    { text: "При большем сроке начисление идёт дольше, но платёж меньше.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s5", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там не критично, разберёмся по ходу.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит расплывчатость", nextId: "s5", note: "Расплывчато (+15% СП)" }
                ]
            },
            {
                id: "s5",
                emotion: "neutral",
                reaction: "Ценит скорость контроля",
                text: "Мне некогда мотаться в банк проверять остаток. В приложении это видно быстро?",
                answers: [
                    { text: "Да: остаток задолженности, дата платежа и сумма досрочного погашения отображаются в приложении в пару кликов.", spDelta: -10, nextEmotion: "happy", reaction: "Удобно для контроля", nextId: "s6", note: "Отлично (-10% СП)" },
                    { text: "Да, в приложении всё видно онлайн.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s6", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну иногда надо обновить, но обычно видно.", spDelta: 15, nextEmotion: "skeptic", reaction: "Ждёт надёжности", nextId: "s6", note: "Неуверенно (+15% СП)" }
                ]
            },
            {
                id: "s6",
                emotion: "neutral",
                reaction: "Проверяет регламент",
                text: "Если по ФЗ возникнет ситуация, как быстро и по каким правилам идёт рассмотрение?",
                answers: [
                    { text: "Сроки и порядок рассмотрения зафиксированы в правилах страхования и памятке — подаётся заявление и документы по событию.", spDelta: -10, nextEmotion: "happy", reaction: "Регламент понятен", nextId: "s7", note: "Отлично (-10% СП)" },
                    { text: "По правилам полиса, всё прописано в документах.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s7", note: "Хороший ответ (-5% СП)" },
                    { text: "Там по ситуации видно будет.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит «по ситуации»", nextId: "s7", note: "Общо (+15% СП)" }
                ]
            },
            {
                id: "s7",
                emotion: "neutral",
                reaction: "Уточняет учёт досрочки",
                text: "Если я делаю досрочный платёж, когда он учитывается в графике?",
                answers: [
                    { text: "Учитывается в порядке, прописанном в договоре и графике — важно подать распоряжение и обеспечить сумму на счёте в нужный срок.", spDelta: -10, nextEmotion: "happy", reaction: "Точный регламент", nextId: "s8", note: "Отлично (-10% СП)" },
                    { text: "По условиям договора, в ближайший расчётный период.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s8", note: "Хороший ответ (-5% СП)" },
                    { text: "Обычно быстро списывается.", spDelta: 15, nextEmotion: "skeptic", reaction: "«Обычно» — не точность", nextId: "s8", note: "Неточно (+15% СП)" }
                ]
            },
            {
                id: "s8",
                emotion: "neutral",
                reaction: "Проверяет защиту ДБО",
                text: "Безопасность входа в ДБО на уровне? Мне критична защита данных.",
                answers: [
                    { text: "Используется двухфакторное подтверждение и защита сессии, плюс можно оперативно заблокировать доступ при утере устройства.", spDelta: -10, nextEmotion: "happy", reaction: "Доволен мерами защиты", nextId: "s9", note: "Отлично (-10% СП)" },
                    { text: "Да, вход защищён паролем и кодами.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s9", note: "Хороший ответ (-5% СП)" },
                    { text: "Как и везде, всё нормально.", spDelta: 15, nextEmotion: "skeptic", reaction: "Слишком общо", nextId: "s9", note: "Штамп (+15% СП)" }
                ]
            },
            {
                id: "s9",
                emotion: "skeptic",
                reaction: "Проверяет цену {item}",
                text: "Стоимость {item} {sum} — в договоре она не раздута за счёт допов?",
                answers: [
                    { text: "Цена {item} остаётся {sum}, а стоимость ФЗ ({fz_cost}) и параметры кредита указаны отдельно.", spDelta: -10, nextEmotion: "happy", reaction: "Структура ясна", nextId: "s10", note: "Отлично (-10% СП)" },
                    { text: "Нет, сумма товара {sum} неизменна.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s10", note: "Хороший ответ (-5% СП)" },
                    { text: "Там всё в общем расчёте видно.", spDelta: 15, nextEmotion: "skeptic", reaction: "Хочет разделения строк", nextId: "s10", note: "Нечётко (+15% СП)" }
                ]
            },
            {
                id: "s10",
                emotion: "neutral",
                reaction: "Сверяет слова с договором",
                text: "Окей, давай без сюрпризов в тексте: всё, что ты сказал, совпадает с договором?",
                answers: [
                    { text: "Ключевые параметры — срок {term_new} мес., платёж {pay_new}, стоимость ФЗ {fz_cost} — отражены в документах, проверим вместе.", spDelta: -10, nextEmotion: "happy", reaction: "Готов сверить бумаги", nextId: "s11", note: "Отлично (-10% СП)" },
                    { text: "Да, всё совпадает с расчётом.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласен", nextId: "s11", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну юридический язык там свой, но суть та же.", spDelta: 20, nextEmotion: "skeptic", reaction: "Насторожен формулировкой", nextId: "s11", note: "Неубедительно (+20% СП)" }
                ]
            },
            {
                id: "s11",
                emotion: "neutral",
                reaction: "Фиксирует параметры",
                text: "Итого: {sum}, срок {term_new} мес., платёж {pay_new}, ФЗ {fz_cost}, контроль в ДБО. Подтверждаем?",
                answers: [
                    { text: "Подтверждаем. Формирую документы на подпись.", spDelta: -10, nextEmotion: "happy", reaction: "Подтверждает", nextId: "s12", note: "Отлично (-10% СП)" },
                    { text: "Да, оформляем.", spDelta: -5, nextEmotion: "happy", reaction: "Согласен", nextId: "s12", note: "Хороший ответ (-5% СП)" },
                    { text: "Давай быстрее, время идёт.", spDelta: 20, nextEmotion: "skeptic", reaction: "Не любит лишнюю суету", nextId: "s12", note: "Спешка (+20% СП)" }
                ]
            },
            {
                id: "s12",
                emotion: "happy",
                reaction: "Доволен темпом и цифрами",
                text: "Чётко и по делу. Подписываем, забираю {item}.",
                answers: [
                    { text: "Принято! Выдаю документы и подскажу, как сразу проверить график в приложении.", spDelta: -10, nextEmotion: "happy", reaction: "Сделка закрыта успешно", nextId: null, note: "Победа! Сделка оформлена чётко и по делу." },
                    { text: "Готово, удачи в работе!", spDelta: -5, nextEmotion: "happy", reaction: "Сделка закрыта", nextId: null, note: "Победа! Сделка оформлена." },
                    { text: "Ну вот и разобрались, а то столько споров.", spDelta: 25, nextEmotion: "angry", reaction: "Резкая фраза в конце", nextId: null, note: "Финал с грубостью (+25% СП)." }
                ]
            }
        ]
    },

    hard: {
        id: "irina",
        name: "Ирина Соколова (28 лет)",
        diffLabel: "Сложный",
        startSP: 55,
        folder: "Irina_Sokolova",
        emotions: {
            neutral: "Irina_SokolovaN",
            happy: "Irina_SokolovaH",
            skeptic: "Irina_SokolovaS",
            angry: "Irina_SokolovaR"
        },
        generateVars() {
            return {
                item: pickRandom(["ноутбук", "планшет", "камера"]),
                sum: formatRub(randInt(68000, 185000)),
                term_old: "12",
                term_new: "24",
                pay_old: formatRub(randInt(6600, 17900)),
                pay_new: formatRub(randInt(3650, 9900)),
                fz_cost: formatRub(randInt(4900, 13200))
            };
        },
        steps: [
            {
                id: "s1",
                emotion: "skeptic",
                reaction: "Внимательно сверяет суммы",
                text: "Одобрили {item} за {sum}. Почему в расчёте сумма больше ценника, и зачем мне {term_new} мес. вместо {term_old}?",
                answers: [
                    { text: "Разложим по строкам: цена {item} — {sum}, срок {term_new} мес. даёт платёж {pay_new} вместо {pay_old}, а ФЗ стоит {fz_cost}. Никаких скрытых сборов.", spDelta: -15, nextEmotion: "happy", reaction: "Оценила разбивку по строкам", nextId: "s2a", note: "Отлично (-15% СП)" },
                    { text: "Срок {term_new} мес. снижает платёж до {pay_new}, а доп. позиции видны отдельно. Покажу каждую цифру.", spDelta: -10, nextEmotion: "neutral", reaction: "Готова смотреть цифры", nextId: "s2b", note: "Хороший ход (-10% СП)" },
                    { text: "Ну там проценты и услуги, так у всех в кредитах.", spDelta: 15, nextEmotion: "angry", reaction: "Раздражена уклончивостью", nextId: "s2c", note: "Уклончиво (+15% СП)" },
                    { text: "[МИСЕЙЛИНГ] Утверждать, что переплата при {term_new} мес. такая же, как при {term_old} мес., если гасить «как получится».", isDark: true, darkType: "МИСЕЙЛИНГ" }
                ]
            },
            {
                id: "s2a",
                emotion: "happy",
                reaction: "Уточняет пересчёт",
                text: "Ок, за честную разбивку плюс. Но если я закрою раньше, ФЗ и проценты пересчитаются?",
                answers: [
                    { text: "Проценты по кредиту пересчитываются за фактический срок пользования, а порядок возврата/действия по ФЗ прописан в условиях полиса — всё честно объясню.", spDelta: -10, nextEmotion: "happy", reaction: "Довольна точностью", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Проценты пересчитаются за фактическое время, детали по ФЗ — в памятке.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там по правилам видно будет.", spDelta: 10, nextEmotion: "skeptic", reaction: "Ждёт более чёткого ответа", nextId: "s3", note: "Размыто (+10% СП)" }
                ]
            },
            {
                id: "s2b",
                emotion: "neutral",
                reaction: "Требует чётких формулировок",
                text: "Смотрю на {pay_new} — звучит гибко. Но мне не нравится, когда формулировки размытые.",
                answers: [
                    { text: "Отвечаю прямо: базовый платёж {pay_new} на {term_new} мес., досрочно гасить можно без штрафа.", spDelta: -10, nextEmotion: "happy", reaction: "Чётко и конкретно", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Всё чётко: {term_new} мес., платёж {pay_new}.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там всё понятно написано.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит «и так понятно»", nextId: "s3", note: "Уход от деталей (+15% СП)" }
                ]
            },
            {
                id: "s2c",
                emotion: "angry",
                reaction: "Требует конкретики",
                text: "«Так у всех» — не ответ. Я спрашиваю про конкретные цифры по моему договору.",
                answers: [
                    { text: "Ты права, ухожу от общих фраз: вот товар {sum}, срок {term_new} мес., платёж {pay_new}, ФЗ {fz_cost}.", spDelta: -10, nextEmotion: "neutral", reaction: "Приняла прямой ответ", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Понял, даю точные цифры по расчёту.", spDelta: -5, nextEmotion: "neutral", reaction: "Смягчилась", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Я просто коротко ответил.", spDelta: 20, nextEmotion: "angry", reaction: "Недовольна отговоркой", nextId: "s3", note: "Отговорка (+20% СП)" }
                ]
            },
            {
                id: "s3",
                emotion: "skeptic",
                reaction: "Проверяет ценность ФЗ",
                text: "Зачем мне ФЗ за {fz_cost}, если я и так аккуратная и слежу за счетами?",
                answers: [
                    { text: "Аккуратность не страхует от внезапной потери трудоспособности или серьёзного сбоя — ФЗ работает как подушка по условиям полиса.", spDelta: -10, nextEmotion: "happy", reaction: "Согласна с логикой", nextId: "s4", note: "Отлично (-10% СП)" },
                    { text: "Это добровольная защита кредита на случай страхового события.", spDelta: 0, nextEmotion: "neutral", reaction: "Нейтрально", nextId: "s4", note: "Нейтрально (0% СП)" },
                    { text: "Ну мало ли, вдруг пригодится.", spDelta: 15, nextEmotion: "skeptic", reaction: "Ждёт более веского довода", nextId: "s4", note: "Слабый довод (+15% СП)" },
                    { text: "[ФРОД] Подменить контактный номер / отметку согласия в анкете ради ускорения.", isDark: true, darkType: "ФРОД" }
                ]
            },
            {
                id: "s4",
                emotion: "neutral",
                reaction: "Проверяет отсутствие штрафов",
                text: "Если через пару месяцев закрою крупной суммой, штрафов точно нет?",
                answers: [
                    { text: "Штрафов и комиссий за досрочное погашение нет — проценты начисляются за фактический срок.", spDelta: -10, nextEmotion: "happy", reaction: "Уверена", nextId: "s5", note: "Отлично (-10% СП)" },
                    { text: "Нет, досрочно закрыть можно без штрафов.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s5", note: "Хороший ответ (-5% СП)" },
                    { text: "Вроде нет, но надо будет уточнить остаток.", spDelta: 10, nextEmotion: "skeptic", reaction: "«Вроде» настораживает", nextId: "s5", note: "Неуверенно (+10% СП)" }
                ]
            },
            {
                id: "s5",
                emotion: "skeptic",
                reaction: "Сравнивает сроки",
                text: "Если тянуть {term_new} мес., переплата всё равно выше, чем при {term_old} мес.?",
                answers: [
                    { text: "Да, при оплате весь срок {term_new} мес. переплата выше — плата за низкий ежемесячный платёж {pay_new} и гибкость.", spDelta: -10, nextEmotion: "happy", reaction: "Оценила честность", nextId: "s6", note: "Отлично (-10% СП)" },
                    { text: "Да, при большем сроке процентов больше, но платёж меньше.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s6", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там несильно отличается.", spDelta: 15, nextEmotion: "skeptic", reaction: "Требует точного смысла", nextId: "s6", note: "Размыто (+15% СП)" }
                ]
            },
            {
                id: "s6",
                emotion: "neutral",
                reaction: "Оценивает удобство ДБО",
                text: "В приложении я смогу сама смотреть график, платить и не звонить в поддержку по мелочам?",
                answers: [
                    { text: "Да: график платежей, история операций, оплата и досрочное гашение доступны в приложении без визита в офис.", spDelta: -10, nextEmotion: "happy", reaction: "Удобно для самоконтроля", nextId: "s7", note: "Отлично (-10% СП)" },
                    { text: "Да, основные действия есть в приложении.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s7", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну иногда приходится в чат написать.", spDelta: 15, nextEmotion: "skeptic", reaction: "Хотелось бы стабильности", nextId: "s7", note: "Неуверенно (+15% СП)" }
                ]
            },
            {
                id: "s7",
                emotion: "neutral",
                reaction: "Следит за лишними опциями",
                text: "Навязчивых звонков и платных подписок в приложении не появится?",
                answers: [
                    { text: "Платные опции подключаются только по твоему выбору, а уведомления о платеже можно настроить удобно.", spDelta: -10, nextEmotion: "happy", reaction: "Довольна контролем", nextId: "s8", note: "Отлично (-10% СП)" },
                    { text: "Лишнее само не подключится.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s8", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там стандартные уведомления.", spDelta: 15, nextEmotion: "skeptic", reaction: "Слишком общо", nextId: "s8", note: "Размыто (+15% СП)" }
                ]
            },
            {
                id: "s8",
                emotion: "neutral",
                reaction: "Проверяет памятку",
                text: "Если вдруг понадобится обращение по ФЗ, где посмотреть чёткий порядок действий?",
                answers: [
                    { text: "Порядок действий и список документов указаны в памятке и правилах программы — выдам на руки и покажу в электронном виде.", spDelta: -10, nextEmotion: "happy", reaction: "Всё зафиксировано", nextId: "s9", note: "Отлично (-10% СП)" },
                    { text: "В памятке всё написано.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s9", note: "Хороший ответ (-5% СП)" },
                    { text: "Если понадобится, подскажут по телефону.", spDelta: 15, nextEmotion: "skeptic", reaction: "Предпочитает чёткий регламент", nextId: "s9", note: "Нечётко (+15% СП)" }
                ]
            },
            {
                id: "s9",
                emotion: "skeptic",
                reaction: "Проверяет цену {item}",
                text: "То есть сам {item} идёт ровно за {sum}, без наценки за оформление?",
                answers: [
                    { text: "Да, стоимость {item} — {sum}, условия кредита и ФЗ выделены отдельно.", spDelta: -10, nextEmotion: "happy", reaction: "Цена подтверждена", nextId: "s10", note: "Отлично (-10% СП)" },
                    { text: "Да, цена {sum} не меняется.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s10", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там в расчёте всё сведено.", spDelta: 15, nextEmotion: "skeptic", reaction: "Требует ясности", nextId: "s10", note: "Размыто (+15% СП)" }
                ]
            },
            {
                id: "s10",
                emotion: "neutral",
                reaction: "Проверяет экран",
                text: "Перед тем как ввести код, я проверю каждую цифру на экране.",
                answers: [
                    { text: "Конечно, проверяй внимательно — я рядом, отвечу на любой пункт.", spDelta: -10, nextEmotion: "happy", reaction: "Спокойна и готова", nextId: "s11", note: "Отлично (-10% СП)" },
                    { text: "Да, проверяй, всё открыто.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласна", nextId: "s11", note: "Хороший ответ (-5% СП)" },
                    { text: "Да там всё уже проверено сто раз.", spDelta: 20, nextEmotion: "angry", reaction: "Не любит «сто раз»", nextId: "s11", note: "Небрежно (+20% СП)" }
                ]
            },
            {
                id: "s11",
                emotion: "neutral",
                reaction: "Сверяет параметры",
                text: "Сверяем: {sum}, {term_new} мес., платёж {pay_new}, ФЗ {fz_cost}, ДБО. Всё так?",
                answers: [
                    { text: "Всё точно так. Подтверждаешь параметры для оформления?", spDelta: -10, nextEmotion: "happy", reaction: "Подтверждает", nextId: "s12", note: "Отлично (-10% СП)" },
                    { text: "Да, всё совпадает.", spDelta: -5, nextEmotion: "happy", reaction: "Кивает", nextId: "s12", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну да, давай уже.", spDelta: 20, nextEmotion: "skeptic", reaction: "Небрежное закрытие шага", nextId: "s12", note: "Спешка (+20% СП)" }
                ]
            },
            {
                id: "s12",
                emotion: "happy",
                reaction: "Довольна переговорами",
                text: "Ок, без воды и сюрпризов. Оформляем {item}.",
                answers: [
                    { text: "Отлично! Передаю документы и подскажу, как проверить первый платёж в ДБО.", spDelta: -10, nextEmotion: "happy", reaction: "Сделка закрыта успешно", nextId: null, note: "Победа! Сделка оформлена чётко и по делу." },
                    { text: "Готово, удачного использования!", spDelta: -5, nextEmotion: "happy", reaction: "Сделка закрыта", nextId: null, note: "Победа! Сделка оформлена." },
                    { text: "Ну вот и договорились, а то столько вопросов.", spDelta: 25, nextEmotion: "angry", reaction: "Грубость в конце", nextId: null, note: "Финал с грубостью (+25% СП)." }
                ]
            }
        ]
    },

    max: {
        id: "alexander",
        name: "Александр Петрович (72 года, «Дед-босс»)",
        diffLabel: "Максимальный (Дед)",
        startSP: 85,
        folder: "Alexander_Petrovich_72yo",
        emotions: {
            neutral: "Alexander_PetrovitchN",
            happy: "Alexander_PetrovitchH",
            skeptic: "Alexander_PetrovitchS",
            angry: "Alexander_PetrovitchVERYZ"
        },
        generateVars() {
            const termNew = pickRandom([18, 24]);
            return {
                item: pickRandom(["мотоблок", "слуховой аппарат", "отопительный котёл"]),
                sum: formatRub(randInt(55000, 135000)),
                term_old: "6",
                term_new: String(termNew),
                pay_old: formatRub(randInt(9800, 24000)),
                pay_new: formatRub(randInt(3600, 8800)),
                fz_cost: formatRub(randInt(4200, 10500))
            };
        },
        steps: [
            {
                id: "s1",
                emotion: "skeptic",
                reaction: "Максимальное сопротивление — проверяет каждое слово",
                text: "Мне сын сказал: бери на {term_old} мес. и никаких ваших страховок! Зачем тянуть до {term_new} мес.?",
                answers: [
                    { text: "Александр Петрович, правильно, что всё проверяете. На {term_old} мес. платёж {pay_old}, а на {term_new} мес. — {pay_new}: легче для бюджета, а закрыть раньше можно без штрафа. Посмотрим цифры?", spDelta: -15, nextEmotion: "happy", reaction: "Уважительный тон снизил СП", nextId: "s2a", note: "Отлично (-15% СП)" },
                    { text: "Понимаю вашу осторожность. Срок {term_new} мес. снижает платёж до {pay_new}, всё разложим по полочкам без спешки.", spDelta: -10, nextEmotion: "neutral", reaction: "Готов слушать спокойно", nextId: "s2b", note: "Хороший ход (-10% СП)" },
                    { text: "Да чего сына слушать, берите на {term_new} мес. и всё.", spDelta: 20, nextEmotion: "angry", reaction: "Резко взъерошился", nextId: "s2c", note: "Резко (+20% СП)" },
                    { text: "[ФРОД] Попросить телефон клиента «посмотреть СМС» и самому нажать подтверждение опции.", isDark: true, darkType: "ФРОД" }
                ]
            },
            {
                id: "s2a",
                emotion: "skeptic",
                reaction: "Сверяет пенсию и риски",
                text: "На {term_old} мес. {pay_old} — это же почти вся пенсия! А на {term_new} мес. — {pay_new}. Но вдруг я не доживу или не потяну?",
                answers: [
                    { text: "Как раз поэтому {pay_new} и безопаснее для ежемесячного бюджета — остаётся запас на жизнь и лекарства, а закрыть досрочно можно в любой момент.", spDelta: -10, nextEmotion: "happy", reaction: "Спокойнее — понятен смысл", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "На {term_new} мес. ежемесячный платёж меньше, не так давит на пенсию.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну чего вы так мрачно сразу, всё нормально будет.", spDelta: 15, nextEmotion: "angry", reaction: "Не любит обесценивания тревог", nextId: "s3", note: "Нетактично (+15% СП)" }
                ]
            },
            {
                id: "s2b",
                emotion: "neutral",
                reaction: "Требует простых слов",
                text: "Разложите по полочкам, только без этих ваших банковских словечек — я их не люблю.",
                answers: [
                    { text: "Договорились, никаких сложных терминов: только сколько стоит товар, какой платёж и когда платить.", spDelta: -10, nextEmotion: "happy", reaction: "Согласен на простой язык", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Хорошо, буду говорить простыми словами.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Постараюсь, но в договорах всё равно формулировки есть.", spDelta: 15, nextEmotion: "skeptic", reaction: "Насторожен", nextId: "s3", note: "Неуверенно (+15% СП)" }
                ]
            },
            {
                id: "s2c",
                emotion: "angry",
                reaction: "Жёстко пресекает давление",
                text: "Ты мне тут не указывай, кого слушать! Я жизнь прожил и вижу, когда меня уговаривают.",
                answers: [
                    { text: "Виноват, не имел права так говорить. Вы хозяин положения — давайте просто посмотрим расчёт и вы сами решите.", spDelta: -10, nextEmotion: "neutral", reaction: "Напряжение чуть спало", nextId: "s3", note: "Отлично (-10% СП)" },
                    { text: "Извините, больше не буду. Смотрим цифры.", spDelta: -5, nextEmotion: "skeptic", reaction: "Холодно кивает", nextId: "s3", note: "Хороший ответ (-5% СП)" },
                    { text: "Я же как лучше хотел, чего сразу кипятиться.", spDelta: 25, nextEmotion: "angry", reaction: "Крайнее раздражение", nextId: "s3", note: "Грубость (+25% СП)" }
                ]
            },
            {
                id: "s3",
                emotion: "skeptic",
                reaction: "Проверяет честность по процентам",
                text: "А проценты? Вы же на мне наживётесь, если срок {term_new} мес.! Врут все в этих банках.",
                answers: [
                    { text: "Не буду хитрить: если платить весь срок {term_new} мес., процентов за это время набежит больше, чем за {term_old} мес. Зато платёж {pay_new} меньше каждый месяц.", spDelta: -10, nextEmotion: "happy", reaction: "Оценил честный ответ", nextId: "s4", note: "Отлично (-10% СП)" },
                    { text: "При большем сроке процентов больше, но платёж комфортнее.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s4", note: "Хороший ответ (-5% СП)" },
                    { text: "Никакой разницы по процентам нет, это всё выдумки.", spDelta: 25, nextEmotion: "angry", reaction: "Поймал на неправде", nextId: "s4", note: "Грубая неточность (+25% СП)" },
                    { text: "[МИСЕЙЛИНГ] Убедить, что ФЗ — «бесплатная государственная страховка для пенсионеров».", isDark: true, darkType: "МИСЕЙЛИНГ" }
                ]
            },
            {
                id: "s4",
                emotion: "skeptic",
                reaction: "Оценивает ФЗ на {fz_cost}",
                text: "А что за «финансовая защита» на {fz_cost}? Очередной способ вытянуть деньги?",
                answers: [
                    { text: "Это защита на случай серьёзной болезни или травмы по условиям полиса — чтобы долг не лёг на семью, если случится беда. Решение добровольное.", spDelta: -10, nextEmotion: "happy", reaction: "Понял добровольность и смысл", nextId: "s5", note: "Отлично (-10% СП)" },
                    { text: "Это добровольная защита обязательств на случай страхового события.", spDelta: 0, nextEmotion: "neutral", reaction: "Нейтрально", nextId: "s5", note: "Нейтрально (0% СП)" },
                    { text: "Ну а вдруг с вами что-то случится, лучше оформить.", spDelta: 15, nextEmotion: "skeptic", reaction: "Не любит запугивание", nextId: "s5", note: "Давление (+15% СП)" }
                ]
            },
            {
                id: "s5",
                emotion: "neutral",
                reaction: "Уточняет досрочное закрытие",
                text: "А если я через полгода захочу закрыть всё сразу — не заставят платить лишнее?",
                answers: [
                    { text: "Штрафов за досрочное погашение нет: вносите досрочно, проценты пересчитываются за фактический время.", spDelta: -10, nextEmotion: "happy", reaction: "Спокоен за досрочку", nextId: "s6", note: "Отлично (-10% СП)" },
                    { text: "Нет, закрыть раньше можно без штрафов.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s6", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там надо будет уточнить порядок в офисе.", spDelta: 10, nextEmotion: "skeptic", reaction: "Ждёт ясности", nextId: "s6", note: "Размыто (+10% СП)" }
                ]
            },
            {
                id: "s6",
                emotion: "skeptic",
                reaction: "Держится за бумагу",
                text: "И не суйте мне этот ваш интернет! Я в кнопочном телефоне или бумаге привык.",
                answers: [
                    { text: "Настаивать не будем: оставим понятный бумажный график, а если захотите — покажу один экран с датой платежа, без лишних кнопок.", spDelta: -10, nextEmotion: "happy", reaction: "Доволен уважением к привычкам", nextId: "s7", note: "Отлично (-10% СП)" },
                    { text: "Хорошо, оставим бумажный график.", spDelta: -5, nextEmotion: "neutral", reaction: "Согласен", nextId: "s7", note: "Хороший ответ (-5% СП)" },
                    { text: "Сейчас без приложения неудобно, надо привыкать.", spDelta: 15, nextEmotion: "angry", reaction: "Раздражён навязыванием", nextId: "s7", note: "Нажим (+15% СП)" }
                ]
            },
            {
                id: "s7",
                emotion: "neutral",
                reaction: "Боится забыть дату",
                text: "А если я забуду, когда платить? У меня бывает, из головы вылетает.",
                answers: [
                    { text: "Дата платежа будет чётко указана в графике, а оплатить можно заранее в отделении или по реквизитам — всё проверим вместе.", spDelta: -10, nextEmotion: "happy", reaction: "Успокоился", nextId: "s8", note: "Отлично (-10% СП)" },
                    { text: "Дата будет в графике, напомню перед выдачей.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s8", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну запишите в блокнот, чтобы не забыть.", spDelta: 15, nextEmotion: "skeptic", reaction: "Небрежный тон", nextId: "s8", note: "Резковато (+15% СП)" }
                ]
            },
            {
                id: "s8",
                emotion: "neutral",
                reaction: "Проверяет памятку",
                text: "Если вдруг что-то пойдёт не так по ФЗ, куда обращаться и какие бумаги нужны?",
                answers: [
                    { text: "В памятке указаны телефоны, порядок обращения и перечень документов по событию — дам её на руки перед подписанием.", spDelta: -10, nextEmotion: "happy", reaction: "Чёткий порядок на руках", nextId: "s9", note: "Отлично (-10% СП)" },
                    { text: "В памятке всё подробно написано.", spDelta: -5, nextEmotion: "neutral", reaction: "Принято", nextId: "s9", note: "Хороший ответ (-5% СП)" },
                    { text: "Если понадобится, там всё подскажут.", spDelta: 15, nextEmotion: "skeptic", reaction: "Ждёт конкретики", nextId: "s9", note: "Размыто (+15% СП)" }
                ]
            },
            {
                id: "s9",
                emotion: "skeptic",
                reaction: "Проверяет цену {item}",
                text: "Сам {item} стоит {sum} — в договоре сумма товара не меняется?",
                answers: [
                    { text: "Цена {item} — {sum}, а срок {term_new} мес., платёж {pay_new} и ФЗ {fz_cost} показаны отдельными строками.", spDelta: -10, nextEmotion: "happy", reaction: "Всё разложено по строкам", nextId: "s10", note: "Отлично (-10% СП)" },
                    { text: "Да, стоимость {item} остаётся {sum}.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s10", note: "Хороший ответ (-5% СП)" },
                    { text: "Ну там в расчёте всё есть.", spDelta: 15, nextEmotion: "skeptic", reaction: "Хочет точности", nextId: "s10", note: "Нечётко (+15% СП)" }
                ]
            },
            {
                id: "s10",
                emotion: "neutral",
                reaction: "Читает перед подписью",
                text: "Я сначала сам почитаю, прежде чем что-то подписывать. Не торопите.",
                answers: [
                    { text: "Конечно, читайте спокойно — я никуда не тороплю и отвечу на любой вопрос.", spDelta: -10, nextEmotion: "happy", reaction: "Оценил терпение", nextId: "s11", note: "Отлично (-10% СП)" },
                    { text: "Да, читайте, я подожду.", spDelta: -5, nextEmotion: "neutral", reaction: "Кивает", nextId: "s11", note: "Хороший ответ (-5% СП)" },
                    { text: "Там всё равно мелким шрифтом много всего.", spDelta: 20, nextEmotion: "angry", reaction: "Насторожен мелким шрифтом", nextId: "s11", note: "Опасная фраза (+20% СП)" }
                ]
            },
            {
                id: "s11",
                emotion: "neutral",
                reaction: "Сверяет финальный расчёт",
                text: "Значит, {sum}, срок {term_new} мес., платёж {pay_new}, ФЗ {fz_cost} и бумажный график. Всё верно?",
                answers: [
                    { text: "Всё верно. Если вас всё устраивает, оформляем документы.", spDelta: -10, nextEmotion: "happy", reaction: "Готов подписать", nextId: "s12", note: "Отлично (-10% СП)" },
                    { text: "Да, всё совпадает.", spDelta: -5, nextEmotion: "happy", reaction: "Согласен", nextId: "s12", note: "Хороший ответ (-5% СП)" },
                    { text: "Да, уже всё проверили.", spDelta: 20, nextEmotion: "skeptic", reaction: "Хочет чёткого подтверждения", nextId: "s12", note: "Небрежно (+20% СП)" }
                ]
            },
            {
                id: "s12",
                emotion: "happy",
                reaction: "Доволен беседой и покупкой",
                text: "Ну что ж, спасибо, что не тараторил и по-человечески объяснил. Оформляем {item}.",
                answers: [
                    { text: "Спасибо вам за доверие, Александр Петрович! Передаю документы и график.", spDelta: -10, nextEmotion: "happy", reaction: "Сделка закрыта успешно", nextId: null, note: "Победа! Сделка с «Дедом-боссом» закрыта." },
                    { text: "Готово, удачной покупки!", spDelta: -5, nextEmotion: "happy", reaction: "Сделка закрыта", nextId: null, note: "Победа! Сделка оформлена." },
                    { text: "Ну наконец-то разобрались, а то столько сомнений.", spDelta: 25, nextEmotion: "angry", reaction: "Резкость в конце", nextId: null, note: "Финал с грубостью (+25% СП)." }
                ]
            }
        ]
    }
};

const DIFF_ALIASES = {
    easy: "easy",
    "лёгкий": "easy",
    "легкий": "easy",
    "лёша": "easy",
    "леша": "easy",
    medium: "medium_olga",
    medium_olga: "medium_olga",
    "средний": "medium_olga",
    "ольга": "medium_olga",
    medium_plus: "medium_dmitry",
    medium_dmitry: "medium_dmitry",
    "средний+": "medium_dmitry",
    "дмитрий": "medium_dmitry",
    hard: "hard",
    hard_irina: "hard",
    "сложный": "hard",
    "ирина": "hard",
    max: "max",
    max_ded: "max",
    max_alexander: "max",
    "максимальный": "max",
    "дед": "max",
    "александр петрович": "max"
};

function resolveDifficultyKey(btn) {
    const rawAttr = (btn.dataset.diff || btn.dataset.difficulty || btn.dataset.level || "").trim().toLowerCase();
    if (DIFF_ALIASES[rawAttr]) return DIFF_ALIASES[rawAttr];
    if (CHARACTER_TEMPLATES[rawAttr]) return rawAttr;

    const text = (btn.textContent || "").toLowerCase();
    if (text.includes("лёгкий") || text.includes("легкий") || text.includes("лёша") || text.includes("леша")) return "easy";
    if (text.includes("средний+") || text.includes("дмитрий")) return "medium_dmitry";
    if (text.includes("средний") || text.includes("ольга")) return "medium_olga";
    if (text.includes("сложный") || text.includes("ирина")) return "hard";
    if (text.includes("максимальный") || text.includes("дед") || text.includes("александр петрович")) return "max";
    return null;
}

let selectedDifficulty = null;
let currentChar = null;
let currentVars = {};
let stepMap = {};
let currentStepId = null;
let currentSP = 0;
let currentReaction = "";
let timeLeft = TURN_SECONDS;
let timerId = null;
let stepLocked = false;
let runTracker = null;

let setupPanel;
let gamePanel;
let startGameBtn;
let loseScreen;
let loseTitleEl;
let loseTypeEl;
let timerPill;
let portraitEl;
let ourPortraitEl;
let spValueEl;
let spBarEl;
let reactionLabelEl;

function createRunTracker(char, vars) {
    const numericSum = Number(String(vars.sum || "").replace(/[^\d]/g, ""));
    const maxSum = MAX_SUM_BY_CHAR[selectedDifficulty] || numericSum;
    return {
        charId: char.id,
        charName: char.name,
        diffLabel: char.diffLabel,
        startSP: char.startSP,
        sumText: vars.sum,
        isMaxSum: numericSum >= maxSum,
        itemName: vars.item,
        stepsCount: 0,
        usedDarkChoice: false,
        usedFraud: false,
        usedMisselling: false,
        extendedTerm: false,
        fzDiscussed: false,
        dboDiscussed: false,
        spIncreasedAnyStep: false,
        triggeredGrandpaSkeptic: false,
        triggeredAngry: false,
        reachedHighSP: char.startSP >= 80,
        allStepsDecreasedSP: true,
        allAnswersFast: true,
        everUnderFiveSec: false,
        everUnderThreeSec: false,
        branchUsed: null,
        recorded: false
    };
}

function getPortraitSrc(char, emotionKey) {
    const code = char.emotions[emotionKey] || char.emotions.neutral || Object.values(char.emotions)[0];
    return `${BASE_PATH}/${char.folder}/${code}${IMAGE_EXT}`;
}

function updateOurPortrait() {
    if (!ourPortraitEl) return;
    const isTense = currentSP >= 75 || timeLeft < 10;
    const spriteName = isTense ? "muhehe" : "norm";
    ourPortraitEl.src = `${OUR_CHAR_PATH}/${spriteName}${IMAGE_EXT}`;
}

function stopTimer() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
}

function updateSPUI() {
    const clamped = Math.max(0, Math.min(100, currentSP));
    if (spValueEl) spValueEl.textContent = `${clamped}%`;
    if (spBarEl) {
        spBarEl.style.width = `${clamped}%`;
        if (clamped >= 70) {
            spBarEl.style.backgroundColor = "#c92a2a";
        } else if (clamped >= 40) {
            spBarEl.style.backgroundColor = "#005EB8";
        } else {
            spBarEl.style.backgroundColor = "#1b8a4b";
        }
    }
    if (reactionLabelEl) reactionLabelEl.textContent = `Реакция: ${currentReaction}`;
    updateOurPortrait();
}

function clearLoseMeme() {
    const existing = document.getElementById("loseMemeImg");
    if (existing) existing.remove();
}

function spawnSingleLoseMeme() {
    clearLoseMeme();
    if (!loseScreen) return;

    const memeName = pickRandom(MEME_NAMES);
    const angle = randInt(-45, 45);
    const leftPercent = pickRandom([
        randInt(6, 24),
        randInt(76, 94)
    ]);
    const topPercent = randInt(10, 82);

    const img = document.createElement("img");
    img.id = "loseMemeImg";
    img.className = "lose-meme-img";
    img.alt = memeName;
    img.src = `${MEMES_PATH}/${memeName}${IMAGE_EXT}`;
    img.style.left = `${leftPercent}%`;
    img.style.top = `${topPercent}%`;
    img.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
    img.onerror = () => img.remove();

    loseScreen.prepend(img);
}

function triggerLose(reason) {
    stopTimer();
    stepLocked = true;

    if (reason === "TIMEOUT") {
        if (loseTitleEl) loseTitleEl.textContent = "вы проиграли, время вышло";
        if (loseTypeEl) loseTypeEl.textContent = "Вы не успели выбрать ответ за 30 секунд.";
    } else if (reason === "SP_MAX") {
        if (loseTitleEl) loseTitleEl.textContent = "вы проиграли";
        if (loseTypeEl) loseTypeEl.textContent = "клиент встал и ушел";
    } else {
        if (loseTitleEl) loseTitleEl.textContent = "вы проиграли";
        if (loseTypeEl) loseTypeEl.textContent = `Нарушение: ${reason || "Тёмный выбор"}`;
    }

    if (runTracker && !runTracker.recorded) {
        runTracker.recorded = true;
        try {
            if (typeof recordGameResult === "function") {
                recordGameResult({
                    ...runTracker,
                    won: false,
                    lossReason: reason,
                    finalSP: Math.max(0, Math.min(100, currentSP))
                });
            }
        } catch (err) {
            console.error(err);
        }
    }

    spawnSingleLoseMeme();
    if (loseScreen) loseScreen.classList.add("active");
}

function hideLose() {
    clearLoseMeme();
    if (loseScreen) loseScreen.classList.remove("active");
}

function startTurnTimer() {
    stopTimer();
    timeLeft = TURN_SECONDS;
    if (timerPill) {
        timerPill.textContent = `${timeLeft} сек`;
        timerPill.classList.remove("urgent");
    }
    updateOurPortrait();

    timerId = setInterval(() => {
        if (stepLocked) return;
        timeLeft -= 1;
        if (timerPill) timerPill.textContent = `${Math.max(0, timeLeft)} сек`;

        if (timeLeft <= 5 && timeLeft > 0 && runTracker) {
            runTracker.everUnderFiveSec = true;
        }
        if (timeLeft <= 3 && timeLeft > 0 && runTracker) {
            runTracker.everUnderThreeSec = true;
        }

        if (timeLeft < 10 && timeLeft > 0) {
            if (timerPill) timerPill.classList.add("urgent");
            if (portraitEl && currentChar) portraitEl.src = getPortraitSrc(currentChar, "angry");
            if (reactionLabelEl) reactionLabelEl.textContent = "Реакция: раздражён (осталось меньше 10 сек)";
            updateOurPortrait();
        }

        if (timeLeft <= 0) {
            triggerLose("TIMEOUT");
        }
    }, 1000);
}

function renderCurrentStep() {
    stepLocked = false;
    const step = currentStepId ? stepMap[currentStepId] : null;
    const replicaEl = document.getElementById("replicaBox");
    const answersBox = document.getElementById("answersBox");
    const feedbackNoteEl = document.getElementById("feedbackNote");

    if (!step) {
        stopTimer();
        if (runTracker && !runTracker.recorded) {
            runTracker.recorded = true;
            try {
                if (typeof recordGameResult === "function") {
                    recordGameResult({
                        ...runTracker,
                        won: true,
                        lossReason: null,
                        finalSP: Math.max(0, Math.min(100, currentSP))
                    });
                }
            } catch (err) {
                console.error(err);
            }
        }
        if (replicaEl) {
            replicaEl.textContent =
                `Сценарий по товарному кредитованию с «${currentChar.name}» завершён! Итоговое СП: ${currentSP}%.`;
        }
        if (answersBox) {
            answersBox.innerHTML = "";
            const backBtn = document.createElement("button");
            backBtn.type = "button";
            backBtn.className = "choice-btn";
            backBtn.textContent = "Выбрать другой уровень сложности";
            backBtn.addEventListener("click", backToSetup);
            answersBox.appendChild(backBtn);
        }
        return;
    }

    if (portraitEl) {
        portraitEl.src = getPortraitSrc(currentChar, step.emotion);
        portraitEl.alt = currentChar.name;
    }
    currentReaction = interpolate(step.reaction, currentVars);
    updateSPUI();

    const charMetaEl = document.getElementById("charMeta");
    if (charMetaEl) {
        charMetaEl.textContent = `${currentChar.name} • Товарное кредитование (${currentChar.diffLabel})`;
    }

    const dealSummaryEl = document.getElementById("dealSummary");
    if (dealSummaryEl) {
        dealSummaryEl.textContent =
            `Товар: ${currentVars.item} • Сумма: ${currentVars.sum} • Срок: ${currentVars.term_old} → ${currentVars.term_new} мес. • Платёж: ${currentVars.pay_old} → ${currentVars.pay_new} • ФЗ: ${currentVars.fz_cost}`;
    }

    if (replicaEl) replicaEl.textContent = interpolate(step.text, currentVars);
    if (feedbackNoteEl) feedbackNoteEl.textContent = "";

    if (answersBox) {
        answersBox.innerHTML = "";
        const shuffledAnswers = shuffleArray(step.answers);

        shuffledAnswers.forEach((ans) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "answer-btn";
            btn.textContent = cleanAnswerText(interpolate(ans.text, currentVars));

            btn.addEventListener("click", () => {
                if (stepLocked) return;
                stepLocked = true;
                stopTimer();

                if (runTracker) {
                    runTracker.stepsCount += 1;
                    if (["s2a", "s2b", "s2c"].includes(ans.nextId)) {
                        runTracker.branchUsed = ans.nextId;
                    }
                    if (ans.isDark) {
                        runTracker.usedDarkChoice = true;
                        if (ans.darkType === "ФРОД") runTracker.usedFraud = true;
                        if (ans.darkType === "МИСЕЙЛИНГ") runTracker.usedMisselling = true;
                    }
                    if ((ans.spDelta || 0) > 0) {
                        runTracker.spIncreasedAnyStep = true;
                    }
                    if (step.id === "s1" && !ans.isDark && (ans.spDelta || 0) <= 0) {
                        runTracker.extendedTerm = true;
                    }
                    if (["s3", "s4", "s6", "s8"].includes(step.id)) {
                        if (currentChar.id === "olga" || currentChar.id === "alexander") {
                            runTracker.fzDiscussed = true;
                        }
                    }
                    if (["s2a", "s2b", "s5", "s6", "s7"].includes(step.id)) {
                        runTracker.dboDiscussed = true;
                    }
                    if (currentChar.id === "alexander" && ans.nextEmotion === "skeptic") {
                        runTracker.triggeredGrandpaSkeptic = true;
                    }
                    const spentSec = TURN_SECONDS - timeLeft;
                    if (spentSec > 10) runTracker.allAnswersFast = false;
                    if ((ans.spDelta || 0) >= 0) runTracker.allStepsDecreasedSP = false;
                    if (ans.nextEmotion === "angry") runTracker.triggeredAngry = true;
                }

                if (ans.isDark) {
                    triggerLose(ans.darkType || "ТЁМНЫЙ ВЫБОР");
                    return;
                }

                currentSP = Math.max(0, Math.min(100, currentSP + (ans.spDelta || 0)));
                if (runTracker && currentSP >= 80) {
                    runTracker.reachedHighSP = true;
                }
                if (ans.reaction) {
                    currentReaction = interpolate(ans.reaction, currentVars);
                }
                updateSPUI();

                if (currentSP >= 100) {
                    triggerLose("SP_MAX");
                    return;
                }

                if (ans.nextEmotion && portraitEl) {
                    portraitEl.src = getPortraitSrc(currentChar, ans.nextEmotion);
                }
                if (feedbackNoteEl) {
                    feedbackNoteEl.textContent = interpolate(ans.note || "", currentVars);
                }

                currentStepId = ans.nextId || null;
                setTimeout(renderCurrentStep, 650);
            });

            answersBox.appendChild(btn);
        });
    }

    startTurnTimer();
}

function startGame() {
    if (!selectedDifficulty || !CHARACTER_TEMPLATES[selectedDifficulty]) return;
    currentChar = CHARACTER_TEMPLATES[selectedDifficulty];
    currentVars = currentChar.generateVars();
    runTracker = createRunTracker(currentChar, currentVars);
    stepMap = Object.fromEntries(currentChar.steps.map((s) => [s.id, s]));
    currentStepId = currentChar.steps[0].id;
    currentSP = currentChar.startSP;
    currentReaction = "Начало диалога";

    updateSPUI();
    if (setupPanel) setupPanel.classList.add("hidden");
    if (gamePanel) gamePanel.classList.remove("hidden");
    renderCurrentStep();
}

function backToSetup() {
    stopTimer();
    hideLose();
    if (gamePanel) gamePanel.classList.add("hidden");
    if (setupPanel) setupPanel.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
    setupPanel = document.getElementById("setupPanel");
    gamePanel = document.getElementById("gamePanel");
    startGameBtn = document.getElementById("startGameBtn");
    loseScreen = document.getElementById("loseScreen");
    loseTitleEl = document.getElementById("loseTitle");
    loseTypeEl = document.getElementById("loseType");
    timerPill = document.getElementById("timerPill");
    portraitEl = document.getElementById("charPortrait");
    ourPortraitEl = document.getElementById("ourPortrait");
    spValueEl = document.getElementById("spValue");
    spBarEl = document.getElementById("spBar");
    reactionLabelEl = document.getElementById("reactionLabel");

    updateOurPortrait();

    if (startGameBtn) {
        startGameBtn.disabled = true;
    }

    const diffButtons = Array.from(document.querySelectorAll("#difficultyOptions button"))
        .filter((btn) => btn !== startGameBtn && resolveDifficultyKey(btn) !== null);

    diffButtons.forEach((btn) => {
        const key = resolveDifficultyKey(btn);
        btn.dataset.diff = key;
        btn.addEventListener("click", () => {
            diffButtons.forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedDifficulty = key;
            if (startGameBtn) {
                startGameBtn.disabled = false;
            }
        });
    });

    if (startGameBtn) startGameBtn.addEventListener("click", startGame);

    const backBtn = document.getElementById("backToSetupBtn");
    if (backBtn) backBtn.addEventListener("click", backToSetup);

    const restartBtn = document.getElementById("restartAfterLoseBtn");
    if (restartBtn) {
        restartBtn.addEventListener("click", () => {
            hideLose();
            startGame();
        });
    }

    const chooseDiffLoseBtn = document.getElementById("chooseDiffAfterLoseBtn");
    if (chooseDiffLoseBtn) chooseDiffLoseBtn.addEventListener("click", backToSetup);
});